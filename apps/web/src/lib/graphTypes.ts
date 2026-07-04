export type GraphNodeType =
  | "Material"
  | "Process"
  | "Equipment"
  | "Property"
  | "Experiment"
  | "Publication"
  | "Expert"
  | "Facility";

export type LegacyGraphNodeType =
  | "material"
  | "experiment"
  | "regime"
  | "property"
  | "lab"
  | "equipment";

export type GraphEdgeType =
  | "uses_material"
  | "operates_at_condition"
  | "produces_output"
  | "described_in"
  | "validated_by"
  | "contradicts";

export type GraphNode = {
  id: string;
  entityId?: string;
  label: string;
  type: GraphNodeType;
  x: number;
  y: number;
  size: number;
};

export type GraphEdge = {
  id: string;
  source: string;
  target: string;
  type: GraphEdgeType;
  label?: string;
  confidence?: number | null;
};

export type GraphData = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

export type ApiGraphNode = Omit<GraphNode, "x" | "y" | "size">;

export type ApiGraphData = {
  nodes: ApiGraphNode[];
  edges: GraphEdge[];
};
