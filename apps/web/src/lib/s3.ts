/**
 * S3-compatible file storage abstraction (B9, T081).
 *
 * The web application writes publication/source binary blobs to an
 * S3-compatible bucket. Metadata for each upload is then attached
 * to the graph via `UploadedFile` (see graphql/schema/service.graphql).
 *
 * This module keeps the rest of the codebase free of vendor-specific SDK
 * types. The default implementation uses `@aws-sdk/client-s3`. Tests inject
 * an `InMemoryFileStorage` implementation through `setFileStorage()`.
 *
 * Configuration is read from environment variables:
 *   S3_BUCKET               bucket name (required)
 *   S3_REGION               AWS region (required)
 *   S3_ENDPOINT_URL         optional; set for local S3-compatible stacks
 *   S3_FORCE_PATH_STYLE     optional; "true" forces path-style addressing
 *   AWS_ACCESS_KEY_ID       optional; SDK default provider chain otherwise
 *   AWS_SECRET_ACCESS_KEY   optional; SDK default provider chain otherwise
 */

import {
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
  type PutObjectCommandInput,
} from "@aws-sdk/client-s3";

export type UploadedFileMetadata = {
  bucket: string;
  key: string;
  originalName: string;
  contentType: string;
  sizeBytes: number;
  checksum?: string;
  uploadedAt: string;
};

export type UploadFileInput = {
  key: string;
  body: Uint8Array | Buffer | string;
  contentType: string;
  metadata?: Record<string, string>;
};

export interface FileStorage {
  readonly backend: string;
  ensureBucket(): Promise<void>;
  uploadFile(input: UploadFileInput): Promise<UploadedFileMetadata>;
  readFile(key: string): Promise<Uint8Array>;
  deleteFile(key: string): Promise<void>;
  listMetadata(): Promise<UploadedFileMetadata[]>;
}

class S3CompatibleFileStorage implements FileStorage {
  readonly backend = "s3";
  private readonly client: S3Client;
  private readonly bucket: string;

  constructor(env: NodeJS.ProcessEnv = process.env) {
    const bucket = env.S3_BUCKET;
    const region = env.S3_REGION;

    if (!bucket) {
      throw new Error("S3_BUCKET is not configured");
    }
    if (!region) {
      throw new Error("S3_REGION is not configured");
    }

    const endpoint = env.S3_ENDPOINT_URL || undefined;
    const forcePathStyle = env.S3_FORCE_PATH_STYLE === "true";

    this.bucket = bucket;
    this.client = new S3Client({
      region,
      endpoint,
      forcePathStyle,
      credentials: resolveCredentials(env),
    });
  }

  async ensureBucket(): Promise<void> {
    try {
      await this.client.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch (error) {
      if (!isNotFoundError(error)) {
        throw error;
      }
      await this.client.send(new CreateBucketCommand({ Bucket: this.bucket }));
    }
  }

  async uploadFile(input: UploadFileInput): Promise<UploadedFileMetadata> {
    const params: PutObjectCommandInput = {
      Bucket: this.bucket,
      Key: input.key,
      Body: input.body,
      ContentType: input.contentType,
      Metadata: input.metadata,
    };
    await this.client.send(new PutObjectCommand(params));

    const sizeBytes = byteLengthOf(input.body);
    return {
      bucket: this.bucket,
      key: input.key,
      originalName: input.metadata?.["original-name"] ?? basenameOf(input.key),
      contentType: input.contentType,
      sizeBytes,
      uploadedAt: new Date().toISOString(),
    };
  }

  async readFile(key: string): Promise<Uint8Array> {
    const response = await this.client.send(
      new GetObjectCommand({ Bucket: this.bucket, Key: key }),
    );
    return await streamToBytes(response.Body);
  }

  async deleteFile(key: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }

  async listMetadata(): Promise<UploadedFileMetadata[]> {
    // Bucket-level listing is performed by the migration script
    // (scripts/migrate-postgres-to-neo4j.ts). The runtime API for
    // metadata is the GraphQL UploadedFile node, not an S3 listing —
    // publishing here would imply a double-source-of-truth.
    throw new Error(
      "S3CompatibleFileStorage.listMetadata is not implemented; query UploadedFile via GraphQL instead.",
    );
  }
}

function resolveCredentials(env: NodeJS.ProcessEnv): {
  accessKeyId: string;
  secretAccessKey: string;
} | undefined {
  const accessKeyId = env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = env.AWS_SECRET_ACCESS_KEY;
  if (!accessKeyId || !secretAccessKey) {
    return undefined;
  }
  return { accessKeyId, secretAccessKey };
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

function basenameOf(key: string): string {
  const idx = key.lastIndexOf("/");
  return idx >= 0 ? key.slice(idx + 1) : key;
}

async function streamToBytes(
  body: unknown,
): Promise<Uint8Array> {
  if (!body) {
    return new Uint8Array();
  }
  if (body instanceof Uint8Array) {
    return body;
  }
  // The SDK returns a web stream in the browser bundle and a Node stream
  // on the server. Both have a transformToByteArray method in the modern
  // @aws-sdk/fetch-http-handler / @aws-sdk/node-http-handler pairing.
  const stream = body as {
    transformToByteArray?: () => Promise<Uint8Array>;
  };
  if (typeof stream.transformToByteArray === "function") {
    return await stream.transformToByteArray();
  }
  throw new Error("Unrecognised S3 GetObject body shape");
}

function isNotFoundError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }
  const name = (error as { name?: string }).name;
  return name === "NotFound" || name === "NoSuchBucket";
}

/**
 * In-memory implementation for unit tests (and as a fallback when the
 * AWS SDK is unavailable at build time, e.g. during static export).
 */
export class InMemoryFileStorage implements FileStorage {
  readonly backend = "in-memory";
  private readonly store = new Map<
    string,
    { body: Uint8Array; contentType: string; metadata?: Record<string, string> }
  >();
  private readonly bucketName: string;
  private readonly clock: () => Date;

  constructor(
    bucketName: string,
    clock: () => Date = () => new Date(),
  ) {
    this.bucketName = bucketName;
    this.clock = clock;
  }

  async ensureBucket(): Promise<void> {
    // No-op.
  }

  async uploadFile(input: UploadFileInput): Promise<UploadedFileMetadata> {
    const bytes = byteLengthOf(input.body);
    const body =
      typeof input.body === "string"
        ? new Uint8Array(Buffer.from(input.body, "utf8"))
        : Buffer.isBuffer(input.body)
          ? new Uint8Array(input.body)
          : input.body;
    this.store.set(input.key, {
      body,
      contentType: input.contentType,
      metadata: input.metadata,
    });
    return {
      bucket: this.bucketName,
      key: input.key,
      originalName:
        input.metadata?.["original-name"] ?? basenameOf(input.key),
      contentType: input.contentType,
      sizeBytes: bytes,
      uploadedAt: this.clock().toISOString(),
    };
  }

  async readFile(key: string): Promise<Uint8Array> {
    const entry = this.store.get(key);
    if (!entry) {
      throw new Error(`UploadedFile missing in in-memory bucket: ${key}`);
    }
    return entry.body;
  }

  async deleteFile(key: string): Promise<void> {
    this.store.delete(key);
  }

  async listMetadata(): Promise<UploadedFileMetadata[]> {
    return Array.from(this.store.entries()).map(([key, entry]) => ({
      bucket: this.bucketName,
      key,
      originalName: entry.metadata?.["original-name"] ?? basenameOf(key),
      contentType: entry.contentType,
      sizeBytes: entry.body.byteLength,
      uploadedAt: this.clock().toISOString(),
    }));
  }
}

let activeStorage: FileStorage | undefined;

export function setFileStorage(storage: FileStorage | undefined): void {
  activeStorage = storage;
}

export function getFileStorage(): FileStorage {
  if (activeStorage) {
    return activeStorage;
  }

  const backend = process.env.FILE_STORAGE_BACKEND ?? "s3";

  if (backend === "local") {
    // Lazy import to avoid a circular load between `lib/s3.ts` and
    // `lib/storage/LocalFileStorage.ts`.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { LocalFileStorage } = require("./storage/LocalFileStorage") as typeof import("./storage/LocalFileStorage");
    activeStorage = new LocalFileStorage(
      process.env.UPLOADED_FILES_DIR ?? "data/uploads",
    );
    return activeStorage;
  }

  activeStorage = new S3CompatibleFileStorage();
  return activeStorage;
}
