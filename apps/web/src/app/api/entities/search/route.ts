import { apiOk, badRequest, internalError } from "@/lib/api";
import { executeGraphQL } from "@/lib/graphqlRequest";
import type { LegacyGraphNodeType } from "@/lib/graphTypes";

type SearchResult = {
  id: string;
  type: LegacyGraphNodeType;
  label: string;
  description?: string | null;
  conclusion?: string | null;
};

type GraphQLSearchResult = {
  id: string;
  type: string;
  label: string;
  description: string | null;
};

type SearchEntitiesData = {
  searchEntities: GraphQLSearchResult[];
};

const SEARCH_LIMIT = 30;
const LEGACY_ENTITY_TYPES = [
  "material",
  "experiment",
  "regime",
  "property",
  "lab",
  "equipment",
] as const satisfies readonly LegacyGraphNodeType[];
const LEGACY_ENTITY_TYPE_SET = new Set<string>(LEGACY_ENTITY_TYPES);

const SEARCH_ENTITIES_QUERY = /* GraphQL */ `
  query RestSearchEntities($query: String!, $types: [String!], $limit: Int) {
    searchEntities(query: $query, types: $types, limit: $limit) {
      id
      type
      label
      description
    }
  }
`;

const REST_TO_GRAPHQL_TYPE = {
  material: "MATERIAL",
  experiment: "EXPERIMENT",
  regime: "PROCESS",
  property: "PROPERTY",
  lab: "FACILITY",
  equipment: "EQUIPMENT",
} as const satisfies Record<LegacyGraphNodeType, string>;

const GRAPHQL_TO_REST_TYPE = Object.fromEntries(
  Object.entries(REST_TO_GRAPHQL_TYPE).map(([restType, graphQLType]) => [
    graphQLType,
    restType,
  ]),
) as Record<string, LegacyGraphNodeType>;

function isLegacyEntityType(type: string): type is LegacyGraphNodeType {
  return LEGACY_ENTITY_TYPE_SET.has(type);
}

function parseTypes(value: string | null) {
  if (!value) {
    return [...LEGACY_ENTITY_TYPES];
  }

  const types = value
    .split(",")
    .map((type) => type.trim())
    .filter(Boolean);

  const invalidTypes = types.filter((type) => !isLegacyEntityType(type));

  if (invalidTypes.length > 0) {
    return { invalidTypes };
  }

  return [...new Set(types)] as LegacyGraphNodeType[];
}

function toSearchResult(result: GraphQLSearchResult): SearchResult {
  const type = GRAPHQL_TO_REST_TYPE[result.type] ?? "experiment";

  return {
    id: result.id,
    type,
    label: result.label,
    description: result.description,
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();
    const parsedTypes = parseTypes(searchParams.get("types"));

    if (!Array.isArray(parsedTypes)) {
      return badRequest("Unsupported entity type in types parameter", {
        invalidTypes: parsedTypes.invalidTypes,
        allowedTypes: LEGACY_ENTITY_TYPES,
      });
    }

    if (!query) {
      return apiOk({
        query: "",
        types: parsedTypes,
        results: [] satisfies SearchResult[],
      });
    }

    // TODO(B10): remove this REST compatibility wrapper after clients call searchEntities directly.
    const data = await executeGraphQL<SearchEntitiesData>(SEARCH_ENTITIES_QUERY, {
      query,
      types: parsedTypes.map((type) => REST_TO_GRAPHQL_TYPE[type]),
      limit: SEARCH_LIMIT,
    });

    return apiOk({
      query,
      types: parsedTypes,
      results: data.searchEntities.map(toSearchResult),
    });
  } catch {
    return internalError();
  }
}
