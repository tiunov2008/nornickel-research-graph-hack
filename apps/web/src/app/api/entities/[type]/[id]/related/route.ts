import { badRequest, notFound } from "@/lib/api";
import { toGraphQLNodeType } from "@/features/graphology/graphology.mappers";
import { isLegacyEntityType } from "@/lib/entities";
import type { LegacyGraphNodeType } from "@/lib/graphTypes";

const RELATED_GRAPH_QUERY = /* GraphQL */ `
  query LegacyRelatedGraph($type: String!, $id: ID!, $depth: Int) {
    getEntityGraph(type: $type, id: $id, depth: $depth) {
      nodes {
        key
        attributes {
          id
          type
          label
        }
      }
      edges {
        key
        source
        target
        attributes {
          id
          type
          label
          confidence
        }
      }
      sources {
        id
        label
        url
        sourceLocator
        sourceText
      }
    }
  }
`;

type RelatedResponse = {
  getEntityGraph?: {
    nodes?: Array<{
      key: string;
      attributes: { id: string; type: string; label: string };
    }>;
    edges?: Array<{
      key: string;
      source: string;
      target: string;
      attributes: { id: string; type: string; label: string; confidence: number | null };
    }>;
    sources?: Array<{
      id: string;
      label: string | null;
      url: string | null;
      sourceLocator: string | null;
      sourceText: string | null;
    }>;
  } | null;
};

async function fetchFromApiGraphQL<TData>(
  query: string,
  variables: Record<string, unknown>,
): Promise<TData> {
  const response = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) {
    throw new Error("GraphQL request failed");
  }
  const payload = (await response.json()) as {
    data?: TData;
    errors?: Array<{ message?: string }>;
  };
  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message ?? "GraphQL error");
  }
  if (!payload.data) {
    throw new Error("GraphQL returned no data");
  }
  return payload.data;
}

function legacyToCanonical(type: LegacyGraphNodeType): string {
  const map: Record<LegacyGraphNodeType, string> = {
    material: "Material",
    experiment: "Experiment",
    regime: "Process",
    property: "Property",
    lab: "Facility",
    equipment: "Equipment",
  };
  return map[type];
}

type RouteContext = {
  params: Promise<{ type: string; id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { type, id } = await context.params;
  if (!isLegacyEntityType(type)) {
    return badRequest(`Unsupported entity type: ${type}`);
  }
  const canonical = legacyToCanonical(type);
  const data = await fetchFromApiGraphQL<RelatedResponse>(RELATED_GRAPH_QUERY, {
    type: toGraphQLNodeType(canonical as Parameters<typeof toGraphQLNodeType>[0]),
    id,
    depth: 1,
  });
  if (!data.getEntityGraph) {
    return notFound(`${type} not found`);
  }

  const centerKey = `${canonical.toLowerCase()}:${id}`;
  const nodes = data.getEntityGraph.nodes ?? [];
  const edges = data.getEntityGraph.edges ?? [];
  const directEdges = edges.filter(
    (edge) => edge.source === centerKey || edge.target === centerKey,
  );
  const related = nodes
    .filter((node) => node.key !== centerKey)
    .map((node) => ({
      id: node.attributes.id,
      type: node.attributes.type.toLowerCase(),
      label: node.attributes.label,
    }));

  return Response.json({
    data: {
      type,
      id,
      related,
      relations: directEdges.map((edge) => ({
        id: edge.attributes.id,
        type: edge.attributes.type,
        source: edge.source,
        target: edge.target,
      })),
      sources: data.getEntityGraph.sources ?? [],
    },
  });
}
