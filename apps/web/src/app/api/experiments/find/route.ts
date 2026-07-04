import { apiOk, badRequest, internalError } from "@/lib/api";
import { executeGraphQL } from "@/lib/graphqlRequest";

const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 100;

type GraphQLExperiment = {
  id: string;
  label: string;
  title: string | null;
  result: string | null;
  conclusion: string | null;
  valueBefore: number | null;
  valueAfter: number | null;
  unit: string | null;
  effectValue: number | null;
  effectDescription: string | null;
  year: number | null;
};

type SourceReference = {
  id: string | null;
  label: string | null;
  url: string | null;
  sourceLocator: string | null;
  sourceText: string | null;
};

type FindExperimentsData = {
  findExperiments: {
    experiments: GraphQLExperiment[];
    sources: SourceReference[];
  } | null;
};

const FIND_EXPERIMENTS_QUERY = /* GraphQL */ `
  query RestFindExperiments(
    $q: String
    $material: String
    $materialId: ID
    $process: String
    $processId: ID
    $equipment: String
    $equipmentId: ID
    $property: String
    $propertyId: ID
    $facility: String
    $facilityId: ID
    $effectMin: Float
    $effectMax: Float
    $yearFrom: Int
    $yearTo: Int
    $confidenceMin: Float
    $limit: Int
  ) {
    findExperiments(
      q: $q
      material: $material
      materialId: $materialId
      process: $process
      processId: $processId
      equipment: $equipment
      equipmentId: $equipmentId
      property: $property
      propertyId: $propertyId
      facility: $facility
      facilityId: $facilityId
      effectMin: $effectMin
      effectMax: $effectMax
      yearFrom: $yearFrom
      yearTo: $yearTo
      confidenceMin: $confidenceMin
      limit: $limit
    ) {
      experiments {
        id
        label
        title
        result
        conclusion
        valueBefore
        valueAfter
        unit
        effectValue
        effectDescription
        year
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

function parseLimit(value: string | null) {
  if (!value) {
    return DEFAULT_LIMIT;
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed < 1) {
    return null;
  }

  return Math.min(parsed, MAX_LIMIT);
}

function parseNumber(value: string | null) {
  if (!value) {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : null;
}

function parseInteger(value: string | null) {
  const parsed = parseNumber(value);

  if (parsed === null) {
    return null;
  }

  return Number.isInteger(parsed) ? parsed : null;
}

function emptyToNull(value: string | null) {
  return value?.trim() || null;
}

function toLegacyExperiment(experiment: GraphQLExperiment) {
  return {
    id: experiment.id,
    type: "experiment" as const,
    label: experiment.title ?? experiment.label,
    title: experiment.title ?? experiment.label,
    result: experiment.result,
    conclusion: experiment.conclusion,
    valueBefore: experiment.valueBefore,
    valueAfter: experiment.valueAfter,
    unit: experiment.unit,
    effectValue: experiment.effectValue,
    effectDescription: experiment.effectDescription,
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseLimit(searchParams.get("limit"));

    if (!limit) {
      return badRequest("Invalid limit parameter", {
        min: 1,
        max: MAX_LIMIT,
      });
    }

    const q = emptyToNull(searchParams.get("q"));
    const material = emptyToNull(searchParams.get("material"));
    const regime = emptyToNull(searchParams.get("regime"));
    const property = emptyToNull(searchParams.get("property"));
    const lab = emptyToNull(searchParams.get("lab"));
    const equipment = emptyToNull(searchParams.get("equipment"));
    const materialId = emptyToNull(searchParams.get("materialId"));
    const regimeId = emptyToNull(searchParams.get("regimeId"));
    const propertyId = emptyToNull(searchParams.get("propertyId"));
    const labId = emptyToNull(searchParams.get("labId"));
    const equipmentId = emptyToNull(searchParams.get("equipmentId"));
    const effectMin = parseNumber(searchParams.get("effectMin"));
    const effectMax = parseNumber(searchParams.get("effectMax"));
    const yearFrom = parseInteger(searchParams.get("yearFrom"));
    const yearTo = parseInteger(searchParams.get("yearTo"));
    const confidenceMin = parseNumber(searchParams.get("confidenceMin"));

    if (
      !q &&
      !material &&
      !regime &&
      !property &&
      !lab &&
      !equipment &&
      !materialId &&
      !regimeId &&
      !propertyId &&
      !labId &&
      !equipmentId &&
      effectMin === null &&
      effectMax === null &&
      yearFrom === null &&
      yearTo === null &&
      confidenceMin === null
    ) {
      return badRequest("At least one search parameter is required", {
        supportedParameters: [
          "q",
          "material",
          "materialId",
          "regime",
          "regimeId",
          "property",
          "propertyId",
          "lab",
          "labId",
          "equipment",
          "equipmentId",
          "effectMin",
          "effectMax",
          "yearFrom",
          "yearTo",
          "confidenceMin",
          "limit",
        ],
      });
    }

    // TODO(B10): remove this REST compatibility wrapper after clients call findExperiments directly.
    const data = await executeGraphQL<FindExperimentsData>(FIND_EXPERIMENTS_QUERY, {
      q,
      material,
      materialId,
      process: regime,
      processId: regimeId,
      property,
      propertyId,
      facility: lab,
      facilityId: labId,
      equipment,
      equipmentId,
      effectMin,
      effectMax,
      yearFrom,
      yearTo,
      confidenceMin,
      limit,
    });

    return apiOk({
      filters: {
        q,
        material,
        materialId,
        regime,
        regimeId,
        property,
        propertyId,
        lab,
        labId,
        equipment,
        equipmentId,
      },
      experiments:
        data.findExperiments?.experiments.map(toLegacyExperiment) ?? [],
      sources: data.findExperiments?.sources ?? [],
    });
  } catch {
    return internalError();
  }
}
