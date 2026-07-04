import type { GraphNodeType } from "@/lib/graphTypes";
import type { LegacyGraphNodeType } from "@/lib/graphTypes";

export const ENTITY_TYPES = [
  "Material",
  "Process",
  "Equipment",
  "Property",
  "Experiment",
  "Publication",
  "Expert",
  "Facility",
] as const satisfies readonly GraphNodeType[];

const ENTITY_TYPE_SET = new Set<string>(ENTITY_TYPES);

export function isEntityType(type: string): type is GraphNodeType {
  return ENTITY_TYPE_SET.has(type);
}

export const LEGACY_ENTITY_TYPES = [
  "material",
  "experiment",
  "regime",
  "property",
  "lab",
  "equipment",
] as const satisfies readonly LegacyGraphNodeType[];

const LEGACY_ENTITY_TYPE_SET = new Set<string>(LEGACY_ENTITY_TYPES);

export function isLegacyEntityType(type: string): type is LegacyGraphNodeType {
  return LEGACY_ENTITY_TYPE_SET.has(type);
}
