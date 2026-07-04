/**
 * Smoke tests for `LocalFileStorage`.
 *
 * These tests use an isolated tmp directory so they do not touch the
 * default `data/uploads/` tree.
 */

import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, it } from "node:test";

import { LocalFileStorage } from "./LocalFileStorage.ts";

describe("LocalFileStorage", () => {
  it("uploads, reads, and deletes bytes within the configured root", async () => {
    const root = mkdtempSync(join(tmpdir(), "lfs-"));
    try {
      const storage = new LocalFileStorage(root);
      await storage.uploadFile({
        key: "extraction/file1/paper.pdf",
        body: "hello world",
        contentType: "application/pdf",
        metadata: { "original-name": "paper.pdf" },
      });

      const roundTrip = await storage.readFile("extraction/file1/paper.pdf");
      assert.equal(new TextDecoder().decode(roundTrip), "hello world");

      const listed = await storage.listMetadata();
      assert.equal(listed.length, 1);
      assert.equal(listed[0]?.key, "extraction/file1/paper.pdf");
      assert.equal(listed[0]?.bucket, "local");
      assert.equal(listed[0]?.sizeBytes, "hello world".length);

      await storage.deleteFile("extraction/file1/paper.pdf");
      await assert.rejects(
        () => storage.readFile("extraction/file1/paper.pdf"),
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("refuses keys that escape the storage root", async () => {
    const root = mkdtempSync(join(tmpdir(), "lfs-"));
    try {
      const storage = new LocalFileStorage(root);
      await assert.rejects(
        () =>
          storage.uploadFile({
            key: "../../escaped-file.txt",
            body: "x",
            contentType: "text/plain",
          }),
        /escapes storage root/,
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("ensures the root exists on ensureBucket", async () => {
    const root = join(tmpdir(), `lfs-${Date.now()}-${Math.random()}`);
    try {
      const storage = new LocalFileStorage(root);
      await storage.ensureBucket();
      const { statSync } = await import("node:fs");
      const stat = statSync(root);
      assert.ok(stat.isDirectory());
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
