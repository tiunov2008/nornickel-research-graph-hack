import Graph from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2";
import type {
  ApiGraphNode,
  GraphData,
  GraphEdge,
  GraphNode,
  GraphNodeType,
} from "@/lib/graphTypes";

export type GraphDisplayMode = "cluster" | "forceAtlas2";

const DEFAULT_GRAPH_DISPLAY_MODE: GraphDisplayMode = "forceAtlas2";

const CLUSTERS: Record<GraphNodeType, { x: number; y: number; size: number }> = {
  Material: { x: -3.2, y: -0.4, size: 9 },
  Process: { x: 2.8, y: -1.3, size: 8 },
  Equipment: { x: -0.7, y: -3.0, size: 8 },
  Property: { x: 2.8, y: 1.4, size: 8 },
  Experiment: { x: 0, y: 0, size: 13 },
  Publication: { x: 3.7, y: 2.9, size: 7 },
  Expert: { x: -3.5, y: 2.7, size: 7 },
  Facility: { x: -0.8, y: 3.1, size: 8 },
};

function getClusterDistanceScale(totalNodes: number, largestClusterSize: number) {
  const totalScale = Math.sqrt(Math.max(totalNodes, 1)) * 0.08;
  const clusterScale = Math.sqrt(Math.max(largestClusterSize, 1)) * 0.07;

  return 1.2 + totalScale + clusterScale;
}

function getClusterOrbitCount(total: number) {
  if (total <= 14) {
    return 1;
  }

  return Math.ceil(Math.sqrt(total) / 1.5);
}

function getClusterOrbit(index: number, total: number) {
  const orbitCount = getClusterOrbitCount(total);

  if (orbitCount === 1) {
    return {
      indexInOrbit: index,
      nodesInOrbit: total,
      orbitCount,
      orbitIndex: 0,
    };
  }

  const orbitWeightTotal = (orbitCount * (orbitCount + 1)) / 2;
  let orbitStart = 0;

  for (let orbitIndex = 0; orbitIndex < orbitCount; orbitIndex += 1) {
    const remainingOrbits = orbitCount - orbitIndex;
    const remainingNodes = total - orbitStart;
    const weightedNodes =
      orbitIndex === orbitCount - 1
        ? remainingNodes
        : Math.round((total * (orbitIndex + 1)) / orbitWeightTotal);
    const nodesInOrbit = Math.max(
      1,
      Math.min(weightedNodes, remainingNodes - remainingOrbits + 1),
    );

    if (index < orbitStart + nodesInOrbit || orbitIndex === orbitCount - 1) {
      return {
        indexInOrbit: index - orbitStart,
        nodesInOrbit,
        orbitCount,
        orbitIndex,
      };
    }

    orbitStart += nodesInOrbit;
  }

  return {
    indexInOrbit: index,
    nodesInOrbit: total,
    orbitCount: 1,
    orbitIndex: 0,
  };
}

function getClusterSlotCapacity(total: number) {
  return Math.ceil(total * 1.45 + Math.sqrt(total) * 3);
}

function clusterPosition(
  index: number,
  total: number,
  type: GraphNodeType,
  distanceScale: number,
) {
  const cluster = CLUSTERS[type];
  const clusterX = cluster.x * distanceScale;
  const clusterY = cluster.y * distanceScale;
  const slotCapacity = getClusterSlotCapacity(total);
  const { nodesInOrbit, orbitCount, orbitIndex } = getClusterOrbit(
    index,
    slotCapacity,
  );
  const maxRadius =
    total <= 14 ? 0.95 + total * 0.04 : 1.2 + Math.sqrt(total) * 0.24;
  const minRadius = total === 1 ? 0 : 0.55;
  const sparseIndex = Math.floor(index * 1.45 + (index % 4));
  const sparseIndexInOrbit = sparseIndex % nodesInOrbit;
  const radius =
    orbitCount === 1
      ? maxRadius
      : minRadius + ((maxRadius - minRadius) * orbitIndex) / (orbitCount - 1);
  const orbitAngleOffset = orbitIndex * 0.37 + total * 0.011;
  const angle =
    (Math.PI * 2 * sparseIndexInOrbit) / Math.max(nodesInOrbit, 1) +
    orbitAngleOffset;

  return {
    x: clusterX + Math.cos(angle) * radius,
    y: clusterY + Math.sin(angle) * radius,
    size: cluster.size,
  };
}

function applyClusterLayout(nodes: ApiGraphNode[]): GraphNode[] {
  const totals = nodes.reduce(
    (acc, node) => {
      acc[node.type] += 1;
      return acc;
    },
    {
      Material: 0,
      Process: 0,
      Equipment: 0,
      Property: 0,
      Experiment: 0,
      Publication: 0,
      Expert: 0,
      Facility: 0,
    } satisfies Record<GraphNodeType, number>,
  );

  const indexes = {
    Material: 0,
    Process: 0,
    Equipment: 0,
    Property: 0,
    Experiment: 0,
    Publication: 0,
    Expert: 0,
    Facility: 0,
  } satisfies Record<GraphNodeType, number>;
  const totalNodes = nodes.length;
  const largestClusterSize = Math.max(...Object.values(totals));
  const distanceScale = getClusterDistanceScale(totalNodes, largestClusterSize);

  return nodes.map((node) => {
    const index = indexes[node.type];
    indexes[node.type] += 1;

    return {
      ...node,
      ...clusterPosition(index, totals[node.type], node.type, distanceScale),
    };
  });
}

function applyForceAtlas2Layout(data: GraphData): GraphData {
  if (data.nodes.length === 0) {
    return data;
  }

  const layoutGraph = new Graph();

  for (const node of data.nodes) {
    layoutGraph.addNode(node.id, {
      x: node.x,
      y: node.y,
      size: node.size,
    });
  }

  for (const edge of data.edges) {
    if (!layoutGraph.hasNode(edge.source) || !layoutGraph.hasNode(edge.target)) {
      continue;
    }

    layoutGraph.addEdgeWithKey(edge.id, edge.source, edge.target, {
      weight: 1,
    });
  }

  forceAtlas2.assign(layoutGraph, {
    iterations: 120,
    settings: {
      ...forceAtlas2.inferSettings(layoutGraph),
      barnesHutOptimize: layoutGraph.order > 100,
      gravity: 0.8,
      scalingRatio: 4,
      slowDown: 8,
    },
  });

  return {
    nodes: data.nodes.map((node) => {
      const attributes = layoutGraph.getNodeAttributes(node.id) as {
        x: number;
        y: number;
      };

      return {
        ...node,
        x: attributes.x,
        y: attributes.y,
      };
    }),
    edges: data.edges,
  };
}

export function applyGraphDisplayMode(
  nodes: ApiGraphNode[],
  edges: GraphEdge[],
  mode = DEFAULT_GRAPH_DISPLAY_MODE,
): GraphData {
  const clusteredGraph: GraphData = {
    nodes: applyClusterLayout(nodes),
    edges,
  };

  if (mode === "cluster") {
    return clusteredGraph;
  }

  return applyForceAtlas2Layout(clusteredGraph);
}
