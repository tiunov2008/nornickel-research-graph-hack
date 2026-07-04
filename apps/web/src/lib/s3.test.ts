import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  InMemoryFileStorage,
  getFileStorage,
  setFileStorage,
  type UploadedFileMetadata,
} from "./s3.ts";

describe("InMemoryFileStorage", () => {
  it("uploads, reads, and lists metadata", async () => {
    const storage = new InMemoryFileStorage("test-bucket");
    const uploaded = await storage.uploadFile({
      key: "publications/p1.pdf",
      body: "hello world",
      contentType: "application/pdf",
      metadata: { "original-name": "p1.pdf" },
    });

    assert.equal(uploaded.bucket, "test-bucket");
    assert.equal(uploaded.key, "publications/p1.pdf");
    assert.equal(uploaded.originalName, "p1.pdf");
    assert.equal(uploaded.contentType, "application/pdf");
    assert.equal(uploaded.sizeBytes, "hello world".length);

    const roundTrip = await storage.readFile("publications/p1.pdf");
    assert.equal(new TextDecoder().decode(roundTrip), "hello world");

    const listed: UploadedFileMetadata[] = await storage.listMetadata();
    assert.equal(listed.length, 1);
    assert.equal(listed[0]?.key, "publications/p1.pdf");

    await storage.deleteFile("publications/p1.pdf");
    await assert.rejects(
      () => storage.readFile("publications/p1.pdf"),
      /missing in in-memory bucket/,
    );
  });

  it("regenerates uploadedAt on each upload via the injected clock", async () => {
    let now = new Date("2026-07-03T10:00:00Z");
    const storage = new InMemoryFileStorage("clocked-bucket", () => now);

    const first = await storage.uploadFile({
      key: "k",
      body: "",
      contentType: "text/plain",
    });
    assert.equal(first.uploadedAt, "2026-07-03T10:00:00.000Z");

    now = new Date("2026-07-03T10:05:00Z");
    const second = await storage.uploadFile({
      key: "k2",
      body: "",
      contentType: "text/plain",
    });
    assert.equal(second.uploadedAt, "2026-07-03T10:05:00.000Z");
  });

  it("falls back to the basename when no original-name metadata is supplied", async () => {
    const storage = new InMemoryFileStorage("fallback-bucket");
    const meta = await storage.uploadFile({
      key: "deeply/nested/file.csv",
      body: "1,2,3",
      contentType: "text/csv",
    });
    assert.equal(meta.originalName, "file.csv");
  });
});

describe("getFileStorage / setFileStorage", () => {
  it("returns the cached storage until replaced", () => {
    const override = new InMemoryFileStorage("override");
    setFileStorage(override);
    try {
      assert.equal(getFileStorage(), override);
    } finally {
      setFileStorage(undefined);
    }
  });
});
