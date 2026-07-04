/**
 * Tests for the document ingestion mutations.
 *
 * The tests use `node:test` and an in-memory fake driver so they do not
 * require a live Neo4j. The active `FileStorage` is switched to the
 * in-memory implementation before each test.
 */

import assert from "node:assert/strict";
import { before, beforeEach, describe, it } from "node:test";

import {
  InMemoryFileStorage,
  setFileStorage,
} from "@/lib/s3";

import {
  attachCustomMutationResolvers,
  saveDocumentExtractionDraft,
  uploadFile,
} from "./extraction-drafts.ts";

// ---------------------------------------------------------------------------
// Test fixtures
// ---------------------------------------------------------------------------

const ENV_BACKEND = process.env.FILE_STORAGE_BACKEND;

type RecordedRun = {
  cypher: string;
  params: Record<string, unknown>;
};

class FakeSession {
  readonly runs: RecordedRun[] = [];

  async executeWrite(callBack: (tx: FakeTransaction) => Promise<unknown>) {
    const tx = new FakeTransaction(this.runs);
    await callBack(tx);
  }

  async close(): Promise<void> {
    // no-op
  }
}

class FakeTransaction {
  constructor(private readonly runs: RecordedRun[]) {}

  async run(cypher: string, params: Record<string, unknown>) {
    this.runs.push({ cypher, params });
  }
}

class FakeDriver {
  readonly sessions: FakeSession[] = [];

  session(): FakeSession {
    const session = new FakeSession();
    this.sessions.push(session);
    return session;
  }
}

const CONTEXT = (driver: FakeDriver) => ({ driver: driver as unknown as never });

const SCHEMA_FIXTURE = {
  getMutationType() {
    return {
      getFields() {
        return {
          uploadFile: { resolve: undefined },
          saveDocumentExtractionDraft: { resolve: undefined },
        };
      },
    };
  },
};

// ---------------------------------------------------------------------------
// Reset FileStorage between tests
// ---------------------------------------------------------------------------

before(() => {
  // Force in-memory storage for the entire test suite; the resolver picks
  // up the active instance via `getFileStorage()`.
  setFileStorage(new InMemoryFileStorage("test-bucket"));
});

beforeEach(() => {
  setFileStorage(new InMemoryFileStorage("test-bucket"));
});

// Restore env var at the end (the test harness may have side effects).
process.on("exit", () => {
  if (ENV_BACKEND === undefined) {
    delete process.env.FILE_STORAGE_BACKEND;
  } else {
    process.env.FILE_STORAGE_BACKEND = ENV_BACKEND;
  }
});

// ---------------------------------------------------------------------------
// `uploadFile`
// ---------------------------------------------------------------------------

describe("uploadFile resolver", () => {
  it("stores bytes in the active FileStorage and writes a MERGE on UploadedFile", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    const bytes = Buffer.from("hello world");
    const result = await uploadFile(
      undefined,
      {
        input: {
          fileName: "hello.txt",
          mimeType: "text/plain",
          base64Content: bytes.toString("base64"),
          sizeBytes: bytes.byteLength,
          checksum: "deadbeef",
          uploadedFileId: "file_local:abc123",
        },
      },
      ctx,
    );

    assert.equal(result.id, "file_local:abc123");
    assert.equal(result.checksum, "deadbeef");
    assert.equal(result.sizeBytes, String(bytes.byteLength));
    assert.equal(result.bucket, "test-bucket");
    assert.ok(result.objectKey.startsWith("extraction-drafts/file_local:abc123/"));

    assert.equal(driver.sessions.length, 1);
    const recorded = driver.sessions[0]?.runs ?? [];
    assert.equal(recorded.length, 1);
    const merge = recorded[0]!;
    assert.ok(merge.cypher.includes("MERGE (uf:UploadedFile"));
    assert.equal(merge.params["fileName"], "hello.txt");
    assert.equal(merge.params["objectKey"], result.objectKey);
    assert.equal(merge.params["bucket"], result.bucket);
    assert.equal(merge.params["checksum"], "deadbeef");
  });

  it("falls back to a generated uploadedFileId and sha256 checksum when none are supplied", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    const bytes = Buffer.from("payload");
    const result = await uploadFile(
      undefined,
      {
        input: {
          fileName: "doc.pdf",
          mimeType: "application/pdf",
          base64Content: bytes.toString("base64"),
        },
      },
      ctx,
    );

    assert.match(result.id, /^file_/);
    assert.equal(result.checksum.length, 64);
    assert.equal(result.sizeBytes, String(bytes.byteLength));
  });

  it("rejects when fileName or base64Content are missing", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    await assert.rejects(
      () =>
        uploadFile(
          undefined,
          { input: { fileName: "", mimeType: "x/y", base64Content: "" } },
          ctx,
        ),
      /requires fileName/,
    );
    assert.equal(driver.sessions.length, 0);
  });
});

// ---------------------------------------------------------------------------
// `saveDocumentExtractionDraft`
// ---------------------------------------------------------------------------

describe("saveDocumentExtractionDraft resolver", () => {
  it("MERGE an ExtractionDraft, EXTRACTED_FROM, and CREATE GraphChange", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    const result = await saveDocumentExtractionDraft(
      undefined,
      {
        input: {
          ingestionId: "ing_local:abc123",
          uploadedFileId: "file_local:abc123",
          document: { title: "x", documentType: "ARTICLE", summary: "ok" },
          entities: [
            { clientId: "e1", type: "Material", label: "Nickel", confidence: 0.9 },
            {
              clientId: "e2",
              type: "Material",
              label: "Iron",
              existingEntityId: "mat_1",
              confidence: 0.8,
            },
          ],
          relations: [{ clientId: "r1", type: "uses_material", confidence: 0.6 }],
          warnings: [
            { code: "LOW_TEXT_PAGE", message: "page 1 has 10 chars", severity: "WARNING" },
          ],
        },
      },
      ctx,
    );

    assert.equal(result.status, "draft_saved");
    assert.equal(result.extractedEntityCount, 2);
    assert.equal(result.extractedRelationCount, 1);
    assert.equal(result.matchedEntityCount, 1);
    assert.equal(result.newEntityCandidateCount, 1);
    assert.equal(result.warningCount, 1);
    assert.equal(result.ingestionId, "ing_local:abc123");

    const recorded = driver.sessions[0]?.runs ?? [];
    assert.equal(recorded.length, 3, "MERGE draft + EXTRACTED_FROM + CREATE gc");

    const draftCypher = recorded[0]?.cypher ?? "";
    assert.ok(draftCypher.includes("MERGE (d:ExtractionDraft"));
    assert.ok(draftCypher.includes("SET"));
    assert.ok(draftCypher.includes("ON CREATE SET"));

    const linkCypher = recorded[1]?.cypher ?? "";
    assert.ok(linkCypher.includes("MERGE (d)-[r:EXTRACTED_FROM]->(uf)"));

    const gcCypher = recorded[2]?.cypher ?? "";
    assert.ok(gcCypher.includes("CREATE (gc:GraphChange"));
    assert.ok(gcCypher.includes("action:"));
  });

  it("rejects missing ingestionId / uploadedFileId", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    await assert.rejects(
      () =>
        saveDocumentExtractionDraft(
          undefined,
          {
            input: {
              ingestionId: "",
              uploadedFileId: "file_local:x",
              document: {},
              entities: [],
              relations: [],
              warnings: [],
            },
          },
          ctx,
        ),
      /requires ingestionId/,
    );

    await assert.rejects(
      () =>
        saveDocumentExtractionDraft(
          undefined,
          {
            input: {
              ingestionId: "ing_local:x",
              uploadedFileId: "",
              document: {},
              entities: [],
              relations: [],
              warnings: [],
            },
          },
          ctx,
        ),
      /requires ingestionId/,
    );

    assert.equal(driver.sessions.length, 0);
  });

  it("uses a generated summary when document.summary is empty", async () => {
    const driver = new FakeDriver();
    const ctx = CONTEXT(driver);

    const result = await saveDocumentExtractionDraft(
      undefined,
      {
        input: {
          ingestionId: "ing_local:y",
          uploadedFileId: "file_local:y",
          document: { documentType: "REPORT" },
          entities: [
            { clientId: "e1", type: "Process", label: "Leaching", confidence: 0.9 },
          ],
          relations: [],
          warnings: [],
        },
      },
      ctx,
    );

    assert.match(
      result.summary,
      /Saved draft with 1 entities and 0 relations/,
    );
  });
});

// ---------------------------------------------------------------------------
// `attachCustomMutationResolvers`
// ---------------------------------------------------------------------------

describe("attachCustomMutationResolvers", () => {
  it("wires uploadFile and saveDocumentExtractionDraft into schema fields", () => {
    const fields = {
      uploadFile: { resolve: undefined as unknown },
      saveDocumentExtractionDraft: { resolve: undefined as unknown },
    };
    const schema = {
      getMutationType() {
        return { getFields: () => fields };
      },
    };
    attachCustomMutationResolvers(schema);
    assert.equal(typeof fields.uploadFile.resolve, "function");
    assert.equal(typeof fields.saveDocumentExtractionDraft.resolve, "function");
  });

  it("is a no-op when mutation type is missing", () => {
    const schema = { getMutationType: () => undefined };
    // Should not throw.
    attachCustomMutationResolvers(schema);
  });
});
