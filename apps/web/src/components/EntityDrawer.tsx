import type { GraphNode } from "@/lib/graphTypes";

type EntityDrawerProps = {
  selectedNode: GraphNode | null;
};

const TYPE_LABELS: Record<GraphNode["type"], string> = {
  Material: "Material",
  Process: "Process",
  Equipment: "Equipment",
  Property: "Property",
  Experiment: "Experiment",
  Publication: "Publication",
  Expert: "Expert",
  Facility: "Facility",
};

export function EntityDrawer({ selectedNode }: EntityDrawerProps) {
  return (
    <section className="max-h-[150px]">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
        Selection
      </p>
      <div className="mt-3 min-h-[112px] rounded-lg border border-white/10 bg-white/[0.03] p-4">
        {selectedNode && selectedNode.type === "Experiment" ? (
          <>
            <p className="text-sm text-slate-400">
              {TYPE_LABELS[selectedNode.type]}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {selectedNode.label}
            </h2>
            <p className="mt-3 text-xs text-slate-500">
              Это эксперимент, потом тут будут все связанные с ним ноды.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Node ID: {selectedNode.id}
            </p>
          </>
        ) : selectedNode ? (
          <>
            <p className="text-sm text-slate-400">
              {TYPE_LABELS[selectedNode.type]}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {selectedNode.label}
            </h2>
            <p className="mt-3 text-xs text-slate-500">
              Node ID: {selectedNode.id}
            </p>
          </>
        ) : (
          <p className="text-sm leading-6 text-slate-400">
            Click a node on the graph to inspect the selected entity.
          </p>
        )}
      </div>
    </section>
  );
}
