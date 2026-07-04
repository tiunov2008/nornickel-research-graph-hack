/**
 * Local filesystem `FileStorage` implementation.
 *
 * This is the dev-mode fallback for `getFileStorage()` when
 * `FILE_STORAGE_BACKEND=local`. Real production deployments should set
 * `FILE_STORAGE_BACKEND=s3` (or leave it unset to use the S3-compatible
 * default) and wire `S3_BUCKET`, `S3_REGION` etc. via the web app
 * environment.
 */

import { promises as fs } from "node:fs";
import path from "node:path";

import {
  getFileStorage as _getFileStorage,
  setFileStorage as _setFileStorage,
  type FileStorage,
  type UploadFileInput,
  type UploadedFileMetadata,
} from "../s3";

const DEFAULT_ROOT = process.env.UPLOADED_FILES_DIR ?? "data/uploads";

function basenameOf(key: string): string {
  const idx = key.lastIndexOf("/");
  return idx >= 0 ? key.slice(idx + 1) : key;
}

function byteLengthOf(body: UploadFileInput["body"]): number {
  if (typeof body === "string") {
    return Buffer.byteLength(body, "utf8");
  }
  if (Buffer.isBuffer(body)) {
    return body.length;
  }
  return body.byteLength;
}

export class LocalFileStorage implements FileStorage {
  readonly backend = "local";
  private readonly root: string;
  private readonly clock: () => Date;

  constructor(
    root: string = DEFAULT_ROOT,
    clock: () => Date = () => new Date(),
  ) {
    this.root = root;
    this.clock = clock;
  }

  async ensureBucket(): Promise<void> {
    await fs.mkdir(this.root, { recursive: true });
  }

  private resolveKey(key: string): string {
    const normalised = key.replace(/^\/+/, "");
    const target = path.resolve(this.root, normalised);
    const rootAbs = path.resolve(this.root);
    if (!target.startsWith(rootAbs + path.sep) && target !== rootAbs) {
      throw new Error(`LocalFileStorage: key '${key}' escapes storage root`);
    }
    return target;
  }

  async uploadFile(input: UploadFileInput): Promise<UploadedFileMetadata> {
    await this.ensureBucket();
    const target = this.resolveKey(input.key);
    await fs.mkdir(path.dirname(target), { recursive: true });

    const bytes = byteLengthOf(input.body);
    const buffer = Buffer.isBuffer(input.body)
      ? input.body
      : typeof input.body === "string"
        ? Buffer.from(input.body, "utf8")
        : Buffer.from(input.body);

    await fs.writeFile(target, buffer);

    return {
      bucket: "local",
      key: input.key,
      originalName:
        input.metadata?.["original-name"] ?? basenameOf(input.key),
      contentType: input.contentType,
      sizeBytes: bytes,
      checksum: input.metadata?.["checksum"],
      uploadedAt: this.clock().toISOString(),
    };
  }

  async readFile(key: string): Promise<Uint8Array> {
    const target = this.resolveKey(key);
    return await fs.readFile(target);
  }

  async deleteFile(key: string): Promise<void> {
    const target = this.resolveKey(key);
    await fs.unlink(target);
  }

  async listMetadata(): Promise<UploadedFileMetadata[]> {
    const rootAbs = path.resolve(this.root);
    const out: UploadedFileMetadata[] = [];

    async function walk(dir: string, rel: string): Promise<void> {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const abs = path.join(dir, entry.name);
        const relPath = rel ? `${rel}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
          await walk(abs, relPath);
          continue;
        }
        if (!entry.isFile()) {
          continue;
        }
        const stat = await fs.stat(abs);
        out.push({
          bucket: "local",
          key: relPath,
          originalName: basenameOf(relPath),
          contentType: "application/octet-stream",
          sizeBytes: stat.size,
          uploadedAt: stat.mtime.toISOString(),
        });
      }
    }

    await walk(rootAbs, "");
    return out;
  }
}

/**
 * Helper: lazy `getFileStorage` that honours `FILE_STORAGE_BACKEND`.
 *
 * Returns the same cached instance as `getFileStorage` from `@/lib/s3` —
 * this wrapper only sets the active storage on first call when the env
 * asks for the local backend.
 */
export function ensureLocalStorage(root: string = DEFAULT_ROOT): FileStorage {
  const backend = process.env.FILE_STORAGE_BACKEND ?? "s3";
  if (backend !== "local") {
    return _getFileStorage();
  }
  const storage = new LocalFileStorage(root);
  _setFileStorage(storage);
  return storage;
}
