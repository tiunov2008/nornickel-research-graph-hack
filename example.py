"""Opus 4.8 chat client (single-file smoke test / scratchpad).

Run from repo root:
    python example.py                # interactive: reads stdin line, prints reply
    echo "ping" | python example.py  # one-shot: feed prompt via stdin

Reads OPENAI_API_KEY / OPENAI_BASE_URL / LLM_MODEL from the repo-root
`.env` (same loader pattern as apps/agents/assistant_agent/llm_client.py).
API requests go through openai.OpenAI; cloudflare in front of the proxy
blocks the default headers, so we strip x-stainless-* and impersonate
`curl/8.14.1` via an httpx event hook (mirrors the closed-loop test
that confirmed `pong` came back from claude-opus-4-8).
"""
from __future__ import annotations

import os
import sys
import httpx
from openai import OpenAI
from pathlib import Path


def _find_env(start: Path, max_walk: int = 6) -> Path | None:
    """Walk up from `start` looking for a `.env` file.

    Mirrors apps/agents/assistant_agent/llm_client.py::_find_env: try
    each parent up to `max_walk` levels. Returns the first hit, or None.
    """
    here = start.resolve()
    for candidate in [here, *here.parents[:max_walk]]:
        env_file = candidate / ".env"
        try:
            if env_file.is_file():
                return env_file
        except OSError:
            continue
    return None


# 1. Load .env as early as possible so OPENAI_API_KEY / OPENAI_BASE_URL /
#    LLM_MODEL are visible to the OpenAI client init below.
from dotenv import load_dotenv  # noqa: E402 (after path bootstrap)

for candidate in (
    _find_env(Path(__file__).parent, max_walk=0),
    _find_env(Path(__file__).parent, max_walk=6),
    _find_env(Path.cwd(), max_walk=6),
):
    if candidate is not None:
        load_dotenv(candidate, override=False)


# ───── Config pulled from .env (with sensible defaults) ──────────────
API_KEY = (os.getenv("OPENAI_API_KEY") or os.getenv("ANTHROPIC_API_KEY") or "").strip()
BASE_URL = (os.getenv("OPENAI_BASE_URL") or os.getenv("ANTHROPIC_BASE_URL") or "").strip()
MODEL = (os.getenv("LLM_MODEL") or os.getenv("ANTHROPIC_MODEL") or "claude-opus-4-8").strip()
MAX_TOKENS = 1024
HTTP_TIMEOUT_SECONDS = 60.0


def clean_sdk_headers(request: httpx.Request) -> None:
    """Remove SDK metadata for compatible proxies that reject it, then
    spoof `User-Agent: curl/8.14.1`. Cloudflare in front of the Anthropic-
    compatible proxy rejects `OpenAI/Python 1.66.3` with HTTP 403 ("Your
    request was blocked."); the same endpoint accepts `curl/8.14.1`
    because curl's TLS+header fingerprint isn't on Cloudflare's bot list.
    Verify in-process by swapping the hook off and re-running -- you'll
    see the 403 again.
    """
    for name in list(request.headers):
        if name.lower().startswith("x-stainless-"):
            del request.headers[name]
    request.headers["user-agent"] = "curl/8.14.1"


def build_client() -> OpenAI:
    """Construct an OpenAI client whose outgoing requests skip SDK
    fingerprint headers and impersonate curl."""
    http_client = httpx.Client(
        event_hooks={"request": [clean_sdk_headers]},
        timeout=HTTP_TIMEOUT_SECONDS,
    )
    return OpenAI(
        api_key=API_KEY,
        base_url=BASE_URL,
        http_client=http_client,
    )


def main() -> int:
    if not API_KEY:
        print(
            "ERROR: OPENAI_API_KEY (or ANTHROPIC_API_KEY) is not set in "
            "the repo-root .env. Copy .env.example to .env and fill the key."
        )
        return 1
    if not BASE_URL:
        print(
            "ERROR: OPENAI_BASE_URL (or ANTHROPIC_BASE_URL) is not set. "
            "Add e.g. OPENAI_BASE_URL=https://api.cheat-ai.shop/v1 to .env."
        )
        return 1

    client = build_client()

    user_input = input()
    if not user_input:
        print("ERROR: empty prompt on stdin.")
        return 2

    print(f"POST {BASE_URL.rstrip('/')}/chat/completions  model={MODEL}", file=sys.stderr)

    message = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": user_input}],
        max_tokens=MAX_TOKENS,
    )

    # OpenAI SDK returns a ChatCompletion whose first choice holds the
    # assistant message; `message.content` is a plain string (unlike the
    # Anthropic SDK which returns a list of content blocks).
    print(message.choices[0].message.content)
    return 0


if __name__ == "__main__":
    sys.exit(main())
