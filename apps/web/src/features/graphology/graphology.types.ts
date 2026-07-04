import type { ApiGraphData, ApiGraphNode, GraphEdgeType, GraphNodeType } from "@/lib/graphTypes";

export type GraphologyNodePayload = {
  key: string;
  attributes: {
    id: string;
    type: string;
    label: string;
    description?: string | null;
    highlighted?: boolean | null;
  };
};

export type GraphologyEdgePayload = {
  key: string;
  source: string;
  target: string;
  attributes: {
    id: string;
    type: string;
    label?: string | null;
    confidence?: number | null;
    highlighted?: boolean | null;
  };
};

export type GraphologyPayload = {
  nodes: GraphologyNodePayload[];
  edges: GraphologyEdgePayload[];
};

export type GraphologySearchResult = {
  id: string;
  type: GraphNodeType;
  label: string;
  description?: string | null;
  score?: number | null;
  graphNodeId: string;
};

export type GraphologyMappedNode = ApiGraphNode;

export type GraphologyMappedEdge = {
  id: string;
  source: string;
  target: string;
  type: GraphEdgeType;
  label?: string;
  confidence?: number | null;
};

export type GraphologyMappedPayload = ApiGraphData;
