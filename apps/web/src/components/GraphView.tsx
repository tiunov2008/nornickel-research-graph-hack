"use client";

import { useEffect, useRef } from "react";
import Graph from "graphology";
import Sigma from "sigma";
import type { GraphData, GraphEdge, GraphNode } from "@/lib/graphTypes";

type GraphViewProps = {
  graph: GraphData;
  highlightedEdgeIds?: string[];
  highlightedNodeIds?: string[];
  selectedNodeId?: string | null;
  onNodeSelect?: (node: GraphNode) => void;
  onGraphReset?: () => void;
};

const NODE_COLORS: Record<GraphNode["type"], string> = {
  Material: "#38bdf8",
  Process: "#f59e0b",
  Equipment: "#f472b6",
  Property: "#22c55e",
  Experiment: "#f8fafc",
  Publication: "#60a5fa",
  Expert: "#fb7185",
  Facility: "#a78bfa",
};

const EDGE_COLORS = {
  uses_material: "#2f7ea3",
  operates_at_condition: "#806324",
  produces_output: "#287b4a",
  described_in: "#3b82f6",
  validated_by: "#be123c",
  contradicts: "#dc2626",
};

export function GraphView({
  graph,
  highlightedEdgeIds = [],
  highlightedNodeIds = [],
  selectedNodeId,
  onNodeSelect,
  onGraphReset,
}: GraphViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sigmaRef = useRef<Sigma | null>(null);
  const graphologyRef = useRef<Graph | null>(null);

  function resetGraph() {
    const sigma = sigmaRef.current;

    if (!sigma) {
      return;
    }

    onGraphReset?.();

    sigma.getCamera().animatedReset({
      duration: 500,
    });
  }

  function moveCameraToNode(nodeId: string) {
    const sigma = sigmaRef.current;
    if (!sigma) return;

    const nodePosition = sigma.getNodeDisplayData(nodeId);
    if (!nodePosition) return;

    sigma.getCamera().animate(
      {
        x: nodePosition.x,
        y: nodePosition.y,
        ratio: 0.3,
      },
      {
        duration: 500,
      },
    );
  }

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const graphology = new Graph();

    for (const node of graph.nodes) {
      graphology.addNode(node.id, {
        ...node,
        type: "circle",
        entityType: node.type,
        color: NODE_COLORS[node.type],
        label: node.label,
        baseSize: node.type === "Experiment" ? node.size + 1 : node.size,
        size: node.type === "Experiment" ? node.size + 1 : node.size,
        zIndex: node.type === "Experiment" ? 2 : 1,
      });
    }

    for (const edge of graph.edges) {
      graphology.addEdgeWithKey(edge.id, edge.source, edge.target, {
        relationType: edge.type,
        type: "line",
        color: EDGE_COLORS[edge.type],
        size: 1,
      });
    }

    const renderer = new Sigma(graphology, container, {
      allowInvalidContainer: true,
      defaultEdgeType: "line",
      defaultNodeColor: "#94a3b8",
      defaultEdgeColor: "#334155",
      enableEdgeEvents: false,
      labelColor: { color: "#cbd5e1" },
      labelDensity: 0.08,
      labelGridCellSize: 80,
      labelRenderedSizeThreshold: 10,
      renderEdgeLabels: false,
      zIndex: true,
    });


    renderer.on("clickNode", ({ node }) => {
      const selected = graph.nodes.find((item) => item.id === node);

      if (selected) {
        onNodeSelect?.(selected);
      }
    });

    graphologyRef.current = graphology;
    sigmaRef.current = renderer;

    return () => {
      renderer.kill();
      sigmaRef.current = null;
      graphologyRef.current = null;
    };
  }, [graph, onNodeSelect]);

  useEffect(() => {
    const graphology = graphologyRef.current;
    const renderer = sigmaRef.current;

    if (!graphology || !renderer) {
      return;
    }

    const highlightedNodes = new Set(highlightedNodeIds);
    const highlightedEdges = new Set(highlightedEdgeIds);

    graphology.forEachNode((node, attributes) => {
      const isSelected = node === selectedNodeId;
      const isHighlighted = highlightedNodes.has(node);
      const nodeType = attributes.entityType as GraphNode["type"];
      const baseSize = attributes.baseSize as number;

      graphology.mergeNodeAttributes(node, {
        color: isSelected || isHighlighted ? "#facc15" : NODE_COLORS[nodeType],
        size: isSelected || isHighlighted ? baseSize + 3 : baseSize,
      });
    });

    graphology.forEachEdge((edge, attributes) => {
      const relationType = attributes.relationType as GraphEdge["type"];
      const isHighlighted = highlightedEdges.has(edge);

      graphology.mergeEdgeAttributes(edge, {
        color: isHighlighted ? "#facc15" : EDGE_COLORS[relationType],
        size: isHighlighted ? 3 : 1,
      });
    });

    if (selectedNodeId) {
      moveCameraToNode(selectedNodeId);
    }
    renderer.refresh();
  }, [highlightedEdgeIds, highlightedNodeIds, selectedNodeId]);
  return (
    <div className="relative h-full min-h-[520px] w-full overflow-hidden bg-[#070a12]">
      <div
        ref={containerRef}
        aria-label="Research knowledge graph"
        className="absolute inset-0"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_42%),linear-gradient(180deg,rgba(15,23,42,0.08),rgba(2,6,23,0.64))]" />
      <button
        type="button"
        className="absolute right-4 top-4 z-10 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm text-white backdrop-blur transition hover:bg-white/20"
        onClick={resetGraph}
      >
        Сброс
      </button>
    </div>
  );
}
