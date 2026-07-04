import { apiOk, badRequest, internalError, notFound } from "@/lib/api";
import { isLegacyEntityType } from "@/lib/entities";
import { executeGraphQL } from "@/lib/graphqlRequest";
import type { LegacyGraphNodeType } from "@/lib/graphTypes";

type RouteContext = {
  params: Promise<{
    type: string;
    id: string;
  }>;
};

type GraphologyNode = {
  key: string;
  attributes: {
    id: string;
    type: string;
    label: string;
    description: string | null;
    highlighted: boolean | null;
  };
};

type GraphologyEdge = {
  key: string;
  source: string;
  target: string;
  attributes: {
    id: string;
    type: string;
    label: string;
    confidence: number | null;
    highlighted: boolean | null;
  };
};

type SourceReference = {
  id: string | null;
  label: string | null;
  url: string | null;
  sourceLocator: string | null;
  sourceText: string | null;
};

type EntityGraphData = {
  getEntityGraph: {
    entity: string | null;
    nodes: GraphologyNode[];
    edges: GraphologyEdge[];
    highlightedNodeIds: string[];
    highlightedEdgeIds: string[];
    sources: SourceReference[];
  } | null;
};

const GET_ENTITY_GRAPH_QUERY = /* GraphQL */ `
  query RestGetEntityGraph($type: String!, $id: ID!, $depth: Int) {
    getEntityGraph(type: $type, id: $id, depth: $depth) {
      entity
      highlightedNodeIds
      highlightedEdgeIds
      nodes {
        key
        attributes {
          id
          type
          label
          description
          highlighted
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
          highlighted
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

const REST_TO_GRAPHQL_TYPE = {
  material: "MATERIAL",
  experiment: "EXPERIMENT",
  regime: "PROCESS",
  property: "PROPERTY",
  lab: "FACILITY",
  equipment: "EQUIPMENT",
} as const satisfies Record<LegacyGraphNodeType, string>;

const GRAPHQL_TO_REST_TYPE: Record<string, string> = {
  MATERIAL: "material",
  EXPERIMENT: "experiment",
  PROCESS: "regime",
  PROPERTY: "property",
  FACILITY: "lab",
  EQUIPMENT: "equipment",
  PUBLICATION: "publication",
  EXPERT: "expert",
};

function legacyNodeId(type: string, id: string) {
  return `${type}:${id}`;
}

function toLegacyNode(node: GraphologyNode) {
  const type = GRAPHQL_TO_REST_TYPE[node.attributes.type] ?? "experiment";

  return {
    id: legacyNodeId(type, node.attributes.id),
    entityId: node.attributes.id,
    type,
    label: node.attributes.label,
    description: node.attributes.description,
    highlighted: Boolean(node.attributes.highlighted),
  };
}

function toLegacyRelation(edge: GraphologyEdge, nodesByKey: Map<string, GraphologyNode>) {
  const sourceNode = nodesByKey.get(edge.source);
  const targetNode = nodesByKey.get(edge.target);
  const sourceType = sourceNode
    ? (GRAPHQL_TO_REST_TYPE[sourceNode.attributes.type] ?? "experiment")
    : "experiment";
  const targetType = targetNode
    ? (GRAPHQL_TO_REST_TYPE[targetNode.attributes.type] ?? "experiment")
    : "experiment";

  return {
    id: edge.attributes.id,
    sourceId: sourceNode?.attributes.id ?? edge.source,
    sourceType,
    targetId: targetNode?.attributes.id ?? edge.target,
    targetType,
    type: edge.attributes.type,
    label: edge.attributes.label,
    confidence: edge.attributes.confidence,
    highlighted: Boolean(edge.attributes.highlighted),
  };
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { type, id } = await context.params;

    if (!isLegacyEntityType(type)) {
      return badRequest(`Unsupported entity type: ${type}`);
    }

    // TODO(B10): remove this REST compatibility wrapper after clients call getEntityGraph directly.
    const data = await executeGraphQL<EntityGraphData>(GET_ENTITY_GRAPH_QUERY, {
      type: REST_TO_GRAPHQL_TYPE[type],
      id,
      depth: 1,
    });
    const graph = data.getEntityGraph;

    if (!graph?.entity) {
      return notFound(`${type} not found`);
    }

    const nodesByKey = new Map(graph.nodes.map((node) => [node.key, node]));
    const centerNode = graph.nodes.find(
      (node) => node.attributes.id === id && REST_TO_GRAPHQL_TYPE[type] === node.attributes.type,
    );
    const related = graph.nodes
      .filter((node) => node !== centerNode)
      .map((node) => {
        const legacyNode = toLegacyNode(node);

        return {
          id: legacyNode.entityId,
          type: legacyNode.type,
          graphNodeId: legacyNode.id,
          label: legacyNode.label,
        };
      });
    const entity = centerNode
      ? {
          id,
          type,
          label: centerNode.attributes.label,
          description: centerNode.attributes.description,
        }
      : null;

    return apiOk({
      type,
      id,
      graphNodeId: legacyNodeId(type, id),
      label: centerNode?.attributes.label ?? id,
      entity,
      relations: graph.edges.map((edge) => toLegacyRelation(edge, nodesByKey)),
      related,
      nodes: graph.nodes.map(toLegacyNode),
      edges: graph.edges,
      highlightedNodeIds: graph.highlightedNodeIds,
      highlightedEdgeIds: graph.highlightedEdgeIds,
      sources: graph.sources,
    });
  } catch {
    return internalError();
  }
}
