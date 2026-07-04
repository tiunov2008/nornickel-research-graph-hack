/**
 * Resolvers for the document ingestion mutations (spec 003).
 *
 * Two mutations:
 *
 *   - `uploadFile(input)` — decodes base64, stores via the active
 *     `FileStorage` (S3-compatible or local filesystem), and `MERGE`s an
 *     `:UploadedFile` node with the storage handle.
 *
 *   - `saveDocumentExtractionDraft(input)` — `MERGE`s an `:ExtractionDraft`
 *     node with the full draft payload serialised as JSON, links it back to
 *     the `:UploadedFile` via `:EXTRACTED_FROM`, and records a
 *     `:GraphChange { action: "extraction_draft_saved" }`.
 *
 * Both mutations run inside a single `session.executeWrite` block so the
 * `:UploadedFile`, the `:ExtractionDraft`, the relationship and the
 * `:GraphChange` history are committed atomically.
 *
 * No candidate `Material`/`Process`/etc nodes are created at this stage —
 * that is the job of a separate commit step. The draft preserves the
 * structured payload verbatim so a future commit can replay it.
 */

import { randomUUID } from "node:crypto";
import { createHash } from "node:crypto";

import type { Driver, ManagedTransaction, Session } from "neo4j-driver";

import { getFileStorage, type UploadedFileMetadata } from "@/lib/s3";

type GraphQLContext = {
  driver: Driver;
};

type UploadFileArgs = {
  input: {
    fileName: string;
    mimeType: string;
    base64Content: string;
    sizeBytes?: string | number | null;
    checksum?: string | null;
    uploadedFileId?: string | null;
  };
};

type SaveDocumentExtractionDraftArgs = {
  input: {
    ingestionId: string;
    uploadedFileId: string;
    document: Record<string, unknown>;
    entities: Array<Record<string, unknown>>;
    relations: Array<Record<string, unknown>>;
    warnings?: Array<Record<string, unknown>> | null;
  };
};

const STORAGE_KEY_PREFIX = "extraction-drafts";

function makeStorageKey(uploadedFileId: string, fileName: string): string {
  const safe = fileName.replace(/[^a-zA-Z0-9._-]+/g, "_");
  return `${STORAGE_KEY_PREFIX}/${uploadedFileId}/${safe}`;
}

function toNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.length > 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

async function uploadFile(
  _source: unknown,
  args: UploadFileArgs,
  context: GraphQLContext,
) {
  const { input } = args;

  if (!input?.fileName || !input.base64Content) {
    throw new Error("uploadFile requires fileName and base64Content");
  }

  const bytes = Buffer.from(input.base64Content, "base64");
  const uploadedFileId = input.uploadedFileId?.trim() || `file_${randomUUID()}`;

  const storage = getFileStorage();
  await storage.ensureBucket();
  const metadata: UploadedFileMetadata = await storage.uploadFile({
    key: makeStorageKey(uploadedFileId, input.fileName),
    body: bytes,
    contentType: input.mimeType || "application/octet-stream",
    metadata: {
      "original-name": input.fileName,
      "ingestion-source": "ingest_agent",
    },
  });

  const checksum = input.checksum?.trim() || sha256(bytes);
  const sizeBytes =
    toNumber(input.sizeBytes) ?? metadata.sizeBytes ?? bytes.byteLength;

  const session: Session = context.driver.session();
  try {
    await session.executeWrite(async (tx: ManagedTransaction) => {
      await tx.run(
        `
          MERGE (uf:UploadedFile { id: $id })
          SET uf.fileName = $fileName,
              uf.mimeType = $mimeType,
              uf.sizeBytes = $sizeBytes,
              uf.s3Bucket = $bucket,
              uf.s3ObjectKey = $objectKey,
              uf.checksum = $checksum,
              uf.uploadedAt = datetime()
        `,
        {
          id: uploadedFileId,
          fileName: input.fileName,
          mimeType: input.mimeType || "application/octet-stream",
          sizeBytes,
          bucket: metadata.bucket,
          objectKey: metadata.key,
          checksum,
        },
      );
    });
  } finally {
    await session.close();
  }

  return {
    id: uploadedFileId,
    bucket: metadata.bucket,
    objectKey: metadata.key,
    sizeBytes: String(sizeBytes),
    checksum,
    uploadedAt: metadata.uploadedAt,
  };
}

async function saveDocumentExtractionDraft(
  _source: unknown,
  args: SaveDocumentExtractionDraftArgs,
  context: GraphQLContext,
) {
  const { input } = args;

  if (!input?.ingestionId || !input.uploadedFileId) {
    throw new Error(
      "saveDocumentExtractionDraft requires ingestionId and uploadedFileId",
    );
  }

  const entities = Array.isArray(input.entities) ? input.entities : [];
  const relations = Array.isArray(input.relations) ? input.relations : [];
  const warnings = Array.isArray(input.warnings) ? input.warnings : [];

  const matchedEntityCount = entities.filter(
    (entity) => entity && typeof entity === "object" && entity.existingEntityId,
  ).length;
  const newEntityCandidateCount = entities.length - matchedEntityCount;

  const summary =
    typeof input.document?.summary === "string" && input.document.summary.length > 0
      ? input.document.summary
      : `Saved draft with ${entities.length} entities and ${relations.length} relations (${warnings.length} warnings)`;

  const session: Session = context.driver.session();
  try {
    await session.executeWrite(async (tx: ManagedTransaction) => {
      // 1. MERGE ExtractionDraft with full payload as JSON.
      await tx.run(
        `
          MERGE (d:ExtractionDraft { id: $ingestionId })
          ON CREATE SET
            d.createdAt = datetime(),
            d.createdBy = $createdBy,
            d.source = $source
          SET
            d.uploadedFileId = $uploadedFileId,
            d.status = $status,
            d.summary = $summary,
            d.document = $document,
            d.entities = $entities,
            d.relations = $relations,
            d.warnings = $warnings,
            d.updatedAt = datetime()
        `,
        {
          ingestionId: input.ingestionId,
          uploadedFileId: input.uploadedFileId,
          status: "draft_saved",
          summary,
          document: JSON.stringify(input.document ?? {}),
          entities: JSON.stringify(entities),
          relations: JSON.stringify(relations),
          warnings: JSON.stringify(warnings),
          createdBy: "ingest_agent",
          source: "ingest_agent",
        },
      );

      // 2. EXTRACTED_FROM relation back to the file.
      await tx.run(
        `
          MATCH (d:ExtractionDraft { id: $ingestionId }),
                (uf:UploadedFile { id: $uploadedFileId })
          MERGE (d)-[r:EXTRACTED_FROM]->(uf)
          SET r.createdAt = coalesce(r.createdAt, datetime())
        `,
        {
          ingestionId: input.ingestionId,
          uploadedFileId: input.uploadedFileId,
        },
      );

      // 3. GraphChange history record.
      const graphChangeId = randomUUID();
      await tx.run(
        `
          CREATE (gc:GraphChange {
            id: $id,
            action: "extraction_draft_saved",
            entityType: "ExtractionDraft",
            entityId: $ingestionId,
            summary: $summary,
            details: $details,
            createdAt: datetime(),
            createdBy: "ingest_agent",
            source: "ingest_agent"
          })
        `,
        {
          id: graphChangeId,
          ingestionId: input.ingestionId,
          summary,
          details: JSON.stringify({
            entityCount: entities.length,
            relationCount: relations.length,
            warningCount: warnings.length,
            uploadedFileId: input.uploadedFileId,
          }),
        },
      );
    });
  } finally {
    await session.close();
  }

  const savedAt = new Date().toISOString();

  return {
    ingestionId: input.ingestionId,
    uploadedFileId: input.uploadedFileId,
    status: "draft_saved",
    summary,
    extractedEntityCount: entities.length,
    extractedRelationCount: relations.length,
    matchedEntityCount,
    newEntityCandidateCount,
    warningCount: warnings.length,
    savedAt,
  };
}

type SchemaLike = {
  getMutationType?: () =>
    | { getFields: () => Record<string, { resolve?: unknown }> }
    | null
    | undefined;
};

export function attachCustomMutationResolvers(schema: SchemaLike): void {
  const fields = schema.getMutationType?.()?.getFields();
  if (!fields) {
    return;
  }
  if (fields.uploadFile) {
    fields.uploadFile.resolve = uploadFile;
  }
  if (fields.saveDocumentExtractionDraft) {
    fields.saveDocumentExtractionDraft.resolve = saveDocumentExtractionDraft;
  }
}

export {};
