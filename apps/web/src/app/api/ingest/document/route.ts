import { NextResponse } from "next/server";

// `INGEST_BASE_URL` points at the Python `ingest_agent` Flask service.
// Defaults to `127.0.0.1:8000`, which matches the local launch path
// (`python -m ingest_agent.main` on the developer host). In Docker
// Compose the web container reaches the ingest container through
// `host.docker.internal`, but for ad-hoc runs the host loopback works.
const INGEST_BASE_URL = process.env.INGEST_BASE_URL ?? "http://127.0.0.1:8000";

// 120s is generous enough for a multi-page PDF + LLM extraction. The
// abort lives on the server side; we surface 504 to the client.
const INGEST_TIMEOUT_MS = 120_000;

// 20MB hard cap on multipart bodies. Anything bigger should be rejected
// up-front instead of buffering the whole file into memory. This also
// keeps us roughly aligned with what Flask can read comfortably without
// an explicit `MAX_CONTENT_LENGTH`.
const MAX_FILE_BYTES = 20 * 1024 * 1024;

function errorResponse(
  status: number,
  code: string,
  message: string,
): NextResponse {
  return NextResponse.json({ status: "error", code, message }, { status });
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return errorResponse(
      400,
      "BAD_REQUEST",
      "Expected multipart/form-data with a `file` field.",
    );
  }

  const fileField = formData.get("file");
  const rawMode = formData.get("mode");
  const mode = typeof rawMode === "string" && rawMode ? rawMode : "auto";

  if (!(fileField instanceof File)) {
    return errorResponse(
      400,
      "BAD_REQUEST",
      "`file` field is required and must be a file.",
    );
  }

  if (fileField.size === 0) {
    return errorResponse(400, "BAD_REQUEST", "`file` is empty.");
  }

  if (fileField.size > MAX_FILE_BYTES) {
    return errorResponse(
      413,
      "FILE_TOO_LARGE",
      `File is ${fileField.size} bytes; max is ${MAX_FILE_BYTES}.`,
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), INGEST_TIMEOUT_MS);

  try {
    // Re-pack the multipart payload for Flask. The Next.js `File` we got
    // is a parsed Blob; serializing it back into a fresh FormData keeps
    // the boundary consistent with what Flask expects.
    const upstream = new FormData();
    upstream.append("file", fileField, fileField.name);
    upstream.append("mode", mode);

    const response = await fetch(`${INGEST_BASE_URL}/ingest/document`, {
      method: "POST",
      body: upstream,
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => ({
      error: {
        code: "INVALID_UPSTREAM",
        message: "ingest-agent вернул ответ, который не парсится как JSON.",
      },
    }));

    // Normalise the envelope. Flask returns either
    // `{status, ...success fields}` or `{error: {code, message}}`. We
    // forward both shapes verbatim so the client can tell them apart.
    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return errorResponse(
        504,
        "TIMEOUT",
        "ingest-agent не ответил вовремя.",
      );
    }

    return errorResponse(
      502,
      "UNAVAILABLE",
      "ingest-agent недоступен.",
    );
  } finally {
    clearTimeout(timeout);
  }
}
