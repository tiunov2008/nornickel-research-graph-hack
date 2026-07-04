import type { LegacyGraphNodeType } from "@/lib/graphTypes";

export type SourceReference = {
  id: string | null;
  label: string | null;
  url: string | null;
  sourceLocator: string | null;
  sourceText: string | null;
};

type SourceEvidenceLike = {
  id?: unknown;
  sourceLocator?: unknown;
  sourceText?: unknown;
};

type PublicationLike = {
  id?: unknown;
  title?: unknown;
  url?: unknown;
};

function asNullableString(value: unknown) {
  return typeof value === "string" ? value : null;
}

export function sourceReferenceFromEvidence(
  evidence: SourceEvidenceLike,
  publication?: PublicationLike | null,
): SourceReference | null {
  const sourceLocator = asNullableString(evidence.sourceLocator);
  const sourceText = asNullableString(evidence.sourceText);
  const publicationId = publication ? asNullableString(publication.id) : null;

  if (!sourceLocator && !sourceText && !publicationId) {
    return null;
  }

  return {
    id: publicationId ?? asNullableString(evidence.id),
    label:
      (publication ? asNullableString(publication.title) : null) ??
      sourceLocator,
    url: publication ? asNullableString(publication.url) : null,
    sourceLocator,
    sourceText,
  };
}

export function sourceReferenceKey(source: SourceReference) {
  return (
    source.id ??
    source.sourceLocator ??
    source.sourceText ??
    source.label ??
    "unknown-source"
  );
}

export function uniqueSourceReferences(
  sources: Array<SourceReference | null | undefined>,
) {
  const sourceMap = new Map<string, SourceReference>();

  for (const source of sources) {
    if (source) {
      sourceMap.set(sourceReferenceKey(source), source);
    }
  }

  return [...sourceMap.values()];
}

export function graphNodeId(type: LegacyGraphNodeType, id: string) {
  return `${type}:${id}`;
}
