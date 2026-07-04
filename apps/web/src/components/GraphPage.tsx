"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  AiAssistantChatbot,
  type AssistantResult,
} from "@/components/AiAssistantChatbot";
import { EntityDrawer } from "@/components/EntityDrawer";
import { IngestUploadForm } from "@/components/IngestUploadForm";
import { SearchBar } from "@/components/SearchBar";
import { normalizeGraphNodeKey } from "@/features/graphology/graphology.mappers";
import type { GraphologySearchResult } from "@/features/graphology/graphology.types";
import { fetchGraph } from "@/lib/apiGraph";
import type { GraphDisplayMode } from "@/lib/graphLayouts";
import type { GraphData, GraphNode } from "@/lib/graphTypes";

const GraphView = dynamic(
  () => import("@/components/GraphView").then((mod) => mod.GraphView),
  {
    ssr: false,
    loading: () => (
      <span className="flex min-h-screen items-center justify-center">
        Загрузка графа...
      </span>
    ),
  },
);

const EMPTY_GRAPH: GraphData = {
  nodes: [],
  edges: [],
};

export function GraphPage() {
  const [graph, setGraph] = useState<GraphData>(EMPTY_GRAPH);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [highlightedNodeIds, setHighlightedNodeIds] = useState<string[]>([]);
  const [highlightedEdgeIds, setHighlightedEdgeIds] = useState<string[]>([]);
  const [displayMode, setDisplayMode] =
    useState<GraphDisplayMode>("forceAtlas2");
  const [isLoadingGraph, setIsLoadingGraph] = useState(true);
  const [graphError, setGraphError] = useState<string | null>(null);

  async function selectSearchResult(result: GraphologySearchResult) {
    const targetNodeId = result.graphNodeId;
    const node = graph.nodes.find((item) => item.id === targetNodeId);

    if (node) {
      setSelectedNode(node);
      setHighlightedNodeIds([targetNodeId]);
      setHighlightedEdgeIds([]);
      return;
    }

    setIsLoadingGraph(true);
    setGraphError(null);

    try {
      const data = await fetchGraph(displayMode, {
        type: result.type,
        id: result.id,
      });
      const selected = data.nodes.find((item) => item.id === targetNodeId) ?? null;

      setGraph(data);
      setSelectedNode(selected);
      setHighlightedNodeIds([targetNodeId]);
      setHighlightedEdgeIds([]);
    } catch (error) {
      setGraphError(
        error instanceof Error ? error.message : "Failed to load graph",
      );
    } finally {
      setIsLoadingGraph(false);
    }
  }

  function changeDisplayMode(nextDisplayMode: GraphDisplayMode) {
    if (nextDisplayMode === displayMode) {
      return;
    }

    setIsLoadingGraph(true);
    setDisplayMode(nextDisplayMode);
  }

  function resetGraphSelection() {
    setSelectedNode(null);
    setHighlightedNodeIds([]);
    setHighlightedEdgeIds([]);
  }

  function applyAssistantResult(result: AssistantResult) {
    setSelectedNode(null);

    if (result.status !== "answer") {
      setHighlightedNodeIds([]);
      setHighlightedEdgeIds([]);
      return;
    }

    setHighlightedNodeIds(result.highlightedNodeIds.map(normalizeGraphNodeKey));
    setHighlightedEdgeIds(result.highlightedEdgeIds);
  }

  useEffect(() => {
    let isActive = true;

    fetchGraph(displayMode)
      .then((data) => {
        if (!isActive) {
          return;
        }

        setGraph(data);
        setGraphError(null);
      })
      .catch((error: unknown) => {
        if (!isActive) {
          return;
        }

        setGraphError(
          error instanceof Error ? error.message : "Failed to load graph",
        );
      })
      .finally(() => {
        if (isActive) {
          setIsLoadingGraph(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [displayMode]);

  return (
    <main className="min-h-screen bg-[#080b12] text-slate-100">
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_640px]">
        <div className="relative min-h-[640px]">
          <GraphView
            graph={graph}
            highlightedEdgeIds={highlightedEdgeIds}
            highlightedNodeIds={highlightedNodeIds}
            selectedNodeId={selectedNode?.id}
            onNodeSelect={setSelectedNode}
            onGraphReset={resetGraphSelection}
          />
          <div className="pointer-events-none absolute left-6 top-6 max-w-sm">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              Nornickel Research Graph
            </p>
            <p className="mt-3 text-sm text-slate-400">
              {isLoadingGraph
                ? "Loading graph from API..."
                : graphError
                  ? graphError
                : "Graph loaded from GraphQL"}
            </p>
          </div>
          <div className="absolute left-4 right-4 top-24 z-10 sm:left-1/2 sm:right-auto sm:top-6 sm:w-[640px] sm:max-w-[calc(100%-2rem)] sm:-translate-x-1/2">
            <SearchBar onSelectResult={selectSearchResult} />
          </div>
          <div className="absolute bottom-4 left-4 z-10 inline-flex rounded-md border border-white/10 bg-[#0d111c]/90 p-1 text-xs text-slate-300 backdrop-blur">
            <button
              type="button"
              className={`rounded px-3 py-2 transition ${
                displayMode === "forceAtlas2"
                  ? "bg-cyan-400 text-slate-950"
                  : "hover:bg-white/10"
              }`}
              onClick={() => changeDisplayMode("forceAtlas2")}
            >
              ForceAtlas2
            </button>
            <button
              type="button"
              className={`rounded px-3 py-2 transition ${
                displayMode === "cluster"
                  ? "bg-cyan-400 text-slate-950"
                  : "hover:bg-white/10"
              }`}
              onClick={() => changeDisplayMode("cluster")}
            >
              Cluster
            </button>
          </div>
        </div>

        <aside className="space-y-5 border-t border-white/10 bg-[#0d111c] p-5 lg:border-l lg:border-t-0">
          {/*
            DocumentIngestPanel was removed: the upload UI lives at
            apps/web/src/app/api/ingest/document/route.ts (Next.js proxy →
            ingest_agent). Use multipart POST to that route to ingest
            documents from a script or curl. See CLAUDE.md.
          */}
          <AiAssistantChatbot onAssistantResult={applyAssistantResult} />
          <EntityDrawer selectedNode={selectedNode} />
        </aside>
      </section>
    </main>
  );
}
