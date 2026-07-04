"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

/**
 * Mode toggle for the ingest agent:
 *   - "auto" — try full save, degrades to dry-run if backend mutation is not wired.
 *   - "full" — always try full save; error on "not implemented".
 *   - "dry_run" — never call the GraphQL save mutation.
 */
type IngestMode = "auto" | "full" | "dry_run";

const DEFAULT_ENDPOINT = "http://127.0.0.1:8000";
const STORAGE_KEY = "nornickel.ingest.endpoint";

type IngestWarning = {
  code: string;
  message: string;
  severity: string;
  page?: number | null;
  chunkIndex?: number | null;
};

type IngestResult = {
  status: string;
  ingestionId?: string;
  uploadedFileId?: string;
  summary?: string;
  extractedEntityCount?: number;
  extractedRelationCount?: number;
  matchedEntityCount?: number;
  newEntityCandidateCount?: number;
  warningCount?: number;
  warnings?: IngestWarning[];
  preview?: unknown;
  errorCode?: string;
  message?: string;
};

function readStoredEndpoint(): string {
  if (typeof window === "undefined") {
    return DEFAULT_ENDPOINT;
  }
  return window.localStorage?.getItem(STORAGE_KEY) ?? DEFAULT_ENDPOINT;
}

export function IngestUploadForm() {
  const [endpoint, setEndpoint] = useState<string>(() => readStoredEndpoint());
  const [mode, setMode] = useState<IngestMode>("auto");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState<IngestResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function updateEndpoint(next: string) {
    setEndpoint(next);
    if (typeof window !== "undefined") {
      window.localStorage?.setItem(STORAGE_KEY, next);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    setFile(nextFile);
    setResult(null);
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setError("Choose a PDF or DOCX file first.");
      return;
    }

    setIsUploading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("mode", mode);

      const target = `${endpoint.replace(/\/$/, "")}/ingest/document`;
      const response = await fetch(target, {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as IngestResult;

      if (!response.ok || payload.status === "error") {
        setError(payload.message ?? `HTTP ${response.status}`);
      }

      setResult(payload);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "Upload request failed.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  const statusKind = classifyStatus(result?.status);

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
      <header className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
          Ingest PDF / DOCX
        </p>
        <a
          href={endpoint.replace(/\/$/, "") + "/health"}
          target="_blank"
          rel="noreferrer"
          className="text-[11px] text-slate-500 hover:text-slate-300"
          title="Check ingest-agent health"
        >
          agent /health ↗
        </a>
      </header>

      <form className="space-y-3" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-1 block text-xs text-slate-400">Agent endpoint</span>
          <input
            value={endpoint}
            onChange={(event) => updateEndpoint(event.target.value)}
            placeholder="http://127.0.0.1:8000"
            className="w-full rounded-md border border-white/10 bg-[#0d111c] px-3 py-2 text-xs text-white outline-none focus:border-cyan-400"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs text-slate-400">Mode</span>
          <div className="inline-flex rounded-md border border-white/10 bg-[#0d111c] p-1 text-xs">
            {(["auto", "full", "dry_run"] as IngestMode[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={
                  mode === option
                    ? "rounded px-3 py-1.5 text-slate-950 transition bg-cyan-400"
                    : "rounded px-3 py-1.5 text-slate-400 transition hover:bg-white/5"
                }
              >
                {labelForMode(option)}
              </button>
            ))}
          </div>
        </label>

        <label className="block">
          <span className="mb-1 block text-xs text-slate-400">File (PDF / DOCX)</span>
          <input
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="block w-full text-xs text-slate-300 file:mr-3 file:rounded-md file:border-0 file:bg-cyan-400 file:px-3 file:py-1.5 file:text-slate-950 file:hover:bg-cyan-300"
          />
          {file && (
            <p className="mt-1 truncate text-xs text-slate-500" title={file.name}>
              {file.name} · {(file.size / 1024).toFixed(1)} KiB
            </p>
          )}
        </label>

        <button
          type="submit"
          disabled={isUploading || !file}
          className="w-full rounded-md bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUploading ? "Uploading…" : "Run ingestion"}
        </button>
      </form>

      {error && (
        <p className="mt-3 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-4 space-y-3">
          <div
            className={
              "rounded-md border px-3 py-2 text-xs " + statusKind.containerClass
            }
          >
            <p className="font-medium">
              Status: <span className="font-mono">{result.status}</span>
              {result.errorCode ? (
                <>
                  {" · "}
                  <span className="font-mono">{result.errorCode}</span>
                </>
              ) : null}
            </p>
            {result.summary && (
              <p className="mt-1 text-slate-300">{result.summary}</p>
            )}
          </div>

          {result.ingestionId && (
            <p className="break-all text-[11px] text-slate-500">
              <span className="text-slate-400">ingestionId: </span>
              <span className="font-mono">{result.ingestionId}</span>
            </p>
          )}
          {result.uploadedFileId && (
            <p className="break-all text-[11px] text-slate-500">
              <span className="text-slate-400">uploadedFileId: </span>
              <span className="font-mono">{result.uploadedFileId}</span>
            </p>
          )}

          <CountsBlock result={result} />

          {result.warnings && result.warnings.length > 0 && (
            <WarningsList warnings={result.warnings} />
          )}
        </div>
      )}
    </section>
  );
}

function labelForMode(mode: IngestMode): string {
  if (mode === "auto") return "Auto";
  if (mode === "full") return "Full";
  return "Dry run";
}

function classifyStatus(status: string | undefined): {
  containerClass: string;
} {
  if (status === "draft_saved") {
    return {
      containerClass: "border-cyan-400/30 bg-cyan-400/10 text-cyan-100",
    };
  }
  if (status === "draft_unavailable_backend_not_ready") {
    return {
      containerClass: "border-amber-400/30 bg-amber-400/10 text-amber-100",
    };
  }
  return {
    containerClass: "border-white/10 bg-white/[0.04] text-slate-300",
  };
}

function CountsBlock({ result }: { result: IngestResult }) {
  const counts: Array<[string, number | undefined]> = [
    ["Entities", result.extractedEntityCount],
    ["Relations", result.extractedRelationCount],
    ["Matched", result.matchedEntityCount],
    ["Candidates", result.newEntityCandidateCount],
  ];
  return (
    <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
      {counts.map(([label, value]) => (
        <div
          key={label}
          className="rounded-md border border-white/10 bg-[#0d111c] px-2 py-1.5"
        >
          <p className="text-slate-500">{label}</p>
          <p className="text-sm font-semibold text-white">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}

function WarningsList({ warnings }: { warnings: IngestWarning[] }) {
  return (
    <details className="rounded-md border border-white/10 bg-[#0d111c] text-xs">
      <summary className="cursor-pointer px-3 py-2 text-slate-300 hover:text-white">
        Warnings ({warnings.length})
      </summary>
      <ul className="max-h-48 space-y-1 overflow-y-auto px-3 pb-3 text-[11px]">
        {warnings.map((warning, index) => (
          <li
            key={index}
            className={
              warning.severity === "CRITICAL"
                ? "rounded-md border border-red-500/30 bg-red-500/10 px-2 py-1 text-red-200"
                : warning.severity === "WARNING"
                  ? "rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-1 text-amber-100"
                  : "rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-slate-300"
            }
          >
            <span className="font-mono text-[10px] uppercase tracking-wide">
              {warning.code} · {warning.severity}
            </span>
            <p className="mt-0.5 text-slate-200">{warning.message}</p>
          </li>
        ))}
      </ul>
    </details>
  );
}
