import type {
  GraphologyEdgePayload,
  GraphologyMappedPayload,
  GraphologyNodePayload,
  GraphologySearchResult,
} from "@/features/graphology/graphology.types";
import type { GraphEdgeType, GraphNodeType } from "@/lib/graphTypes";

const ENTITY_TYPES: Record<string, GraphNodeType> = {
  MATERIAL: "Material",
  Material: "Material",
  material: "Material",
  PROCESS: "Process",
  Process: "Process",
  process: "Process",
  EQUIPMENT: "Equipment",
  Equipment: "Equipment",
  equipment: "Equipment",
  PROPERTY: "Property",
  Property: "Property",
  property: "Property",
  EXPERIMENT: "Experiment",
  Experiment: "Experiment",
  experiment: "Experiment",
  PUBLICATION: "Publication",
  Publication: "Publication",
  publication: "Publication",
  EXPERT: "Expert",
  Expert: "Expert",
  expert: "Expert",
  FACILITY: "Facility",
  Facility: "Facility",
  facility: "Facility",
};

const RELATIONSHIP_TYPES: Record<string, GraphEdgeType> = {
  USES_MATERIAL: "uses_material",
  uses_material: "uses_material",
  OPERATES_AT_CONDITION: "operates_at_condition",
  operates_at_condition: "operates_at_condition",
  PRODUCES_OUTPUT: "produces_output",
  produces_output: "produces_output",
  DESCRIBED_IN: "described_in",
  described_in: "described_in",
  VALIDATED_BY: "validated_by",
  validated_by: "validated_by",
  CONTRADICTS: "contradicts",
  contradicts: "contradicts",
};

export function normalizeGraphNodeType(value: string): GraphNodeType {
  const type = ENTITY_TYPES[value];

  if (!type) {
    throw new Error(`Unsupported graph node type: ${value}`);
  }

  return type;
}

export function normalizeGraphEdgeType(value: string): GraphEdgeType {
  const type = RELATIONSHIP_TYPES[value];

  if (!type) {
    throw new Error(`Unsupported graph edge type: ${value}`);
  }

  return type;
}

export function graphNodeKey(type: string, id: string) {
  return `${normalizeGraphNodeType(type).toLowerCase()}:${id}`;
}

export function normalizeGraphNodeKey(value: string) {
  const [rawType, ...rest] = value.split(":");
  const id = rest.join(":");

  if (!rawType || !id) {
    return value;
  }

  try {
    return graphNodeKey(rawType, id);
  } catch {
    return value;
  }
}

export function toGraphQLNodeType(value: GraphNodeType) {
  return value.toUpperCase();
}

export function mapGraphologyNode(node: GraphologyNodePayload) {
  const type = normalizeGraphNodeType(node.attributes.type);

  return {
    id: normalizeGraphNodeKey(node.key),
    entityId: node.attributes.id,
    label: node.attributes.label,
    type,
  };
}

export function mapGraphologyEdge(edge: GraphologyEdgePayload) {
  return {
    id: edge.key,
    source: normalizeGraphNodeKey(edge.source),
    target: normalizeGraphNodeKey(edge.target),
    type: normalizeGraphEdgeType(edge.attributes.type),
    label: edge.attributes.label ?? undefined,
    confidence: edge.attributes.confidence,
  };
}

export function mapGraphologyPayload(payload: {
  nodes: GraphologyNodePayload[];
  edges: GraphologyEdgePayload[];
}): GraphologyMappedPayload {
  const nodes = payload.nodes.map(mapGraphologyNode);
  const nodeIds = new Set(nodes.map((node) => node.id));
  const edges = payload.edges
    .map(mapGraphologyEdge)
    .filter((edge) => nodeIds.has(edge.source) && nodeIds.has(edge.target));

  return { nodes, edges };
}

export function mapSearchResult(result: {
  id: string;
  type: string;
  label: string;
  description?: string | null;
  score?: number | null;
}): GraphologySearchResult {
  const type = normalizeGraphNodeType(result.type);

  return {
    id: result.id,
    type,
    label: result.label,
    description: result.description,
    score: result.score,
    graphNodeId: graphNodeKey(type, result.id),
  };
}
