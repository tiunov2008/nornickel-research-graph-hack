import { NextResponse } from "next/server";
import { badRequest } from "@/lib/api";

const AGENT_BASE_URL = process.env.AGENT_BASE_URL ?? "http://127.0.0.1:8067";
const AGENT_TIMEOUT_MS = 60_000;

function assistantError(answer: string, status: number) {
  return NextResponse.json(
    {
      status: "error",
      answer,
      highlightedNodeIds: [],
      highlightedEdgeIds: [],
      sources: [],
    },
    { status },
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid JSON payload");
  }

  const question =
    typeof body === "object" &&
    body !== null &&
    "question" in body &&
    typeof body.question === "string"
      ? body.question.trim()
      : "";

  if (!question) {
    return badRequest("question is required");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AGENT_TIMEOUT_MS);

  try {
    const response = await fetch(`${AGENT_BASE_URL}/query`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
      signal: controller.signal,
    });

    const payload = await response.json().catch(() => ({
      status: "error",
      answer: "Agent returned an invalid response.",
      highlightedNodeIds: [],
      highlightedEdgeIds: [],
      sources: [],
    }));

    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return assistantError("AI-ассистент не ответил вовремя.", 504);
    }

    return assistantError("AI-ассистент недоступен.", 502);
  } finally {
    clearTimeout(timeout);
  }
}
