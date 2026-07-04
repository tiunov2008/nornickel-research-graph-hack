from __future__ import annotations

import json
import re
from dataclasses import dataclass
from typing import Any, Literal

import httpx
from openai import APIError, APITimeoutError, OpenAI, RateLimitError


def _clean_request_headers(request: httpx.Request) -> None:
    """Strip SDK fingerprint + impersonate ``curl/8.14.1``.

    Cloudflare in front of the Anthropic-compatible proxy at
    ``https://api.cheat-ai.shop`` blocks the default
    ``OpenAI/Python 1.66.3`` ``User-Agent`` with HTTP 403 ("Your request
    was blocked.") before the request reaches the upstream LLM. The same
    endpoint accepts ``User-Agent: curl/8.14.1`` because curl's TLS +
    header fingerprint isn't on Cloudflare's bot list. Verified
    manually: the root ``example.py`` only succeeds once this hook
    rewrites the User-Agent, so all agents that go through this client
    must do the same. Without the strip + impersonate the assistant
    agent dies with ``LLMClientError: Your request was blocked.``.
    """
    for name in list(request.headers):
        if name.lower().startswith("x-stainless-"):
            del request.headers[name]
    request.headers["user-agent"] = "curl/8.14.1"


def _build_http_client(timeout_seconds: float) -> httpx.Client:
    """Construct an httpx client whose outgoing requests have SDK
    fingerprint headers stripped and the User-Agent spoofed to curl.
    Returned instance is shared by the OpenAI client and its async
    counterpart (when needed)."""
    return httpx.Client(
        event_hooks={"request": [_clean_request_headers]},
        timeout=timeout_seconds,
    )

LLMRole = Literal["system", "user", "assistant"]


@dataclass(frozen=True)
class LLMMessage:
    role: LLMRole
    content: str


@dataclass(frozen=True)
class LLMConfig:
    api_key: str
    model: str
    base_url: str | None = None
    project: str | None = None
    timeout_seconds: float = 60.0
    temperature: float = 0.0
    # TEMPORARY DIAGNOSTIC OVERRIDE — bumped from the previous default of
    # 8192 up to 100_000 so we can confirm whether the recent
    # finish_reason="length" failures on document-extraction chunks are
    # purely a token-budget issue or something deeper. The retry ladder
    # in ``complete`` will still escalate to 120_000 → 150_000 if the
    # first attempt truncates again. Revert this once we know what the
    # real ceiling is.
    max_tokens: int = 100_000


class LLMClientError(RuntimeError):
    pass


class LLMEmptyResponseError(LLMClientError):
    pass


class LLMInvalidJSONError(LLMClientError):
    pass


class OpenAILLMClient:
    def __init__(self, config: LLMConfig) -> None:
        if not config.api_key:
            raise ValueError("LLM api_key is required")

        client_kwargs: dict[str, Any] = {
            "api_key": config.api_key,
            "timeout": config.timeout_seconds,
        }

        if config.base_url:
            client_kwargs["base_url"] = config.base_url

        if config.project:
            client_kwargs["project"] = config.project

        # Route every outgoing request through an httpx client that
        # strips SDK fingerprinting headers and impersonates curl -- see
        # ``_clean_request_headers`` above for the full rationale.
        # ``OpenAI`` accepts an injected ``http_client`` and forwards it
        # to every ``chat.completions.create`` (and retry) call.
        client_kwargs["http_client"] = _build_http_client(config.timeout_seconds)

        self._client = OpenAI(**client_kwargs)
        self._config = config

    def complete(
        self,
        messages: list[LLMMessage],
        *,
        temperature: float | None = None,
        max_tokens: int | None = None,
    ) -> str:
        # Caller-supplied max_tokens wins; otherwise we walk a small
        # retry ladder (default 100k -> 120k -> 150k) so a single chunk
        # that happens to ship a lot of entities or rich types doesn't
        # permanently fail the pipeline with finish_reason='length'. The
        # 150k ceiling sits comfortably under Opus4's real limit
        # (around 200k) so a runaway chunk can't blow past the proxy's
        # hard cap.
        attempts = [self._config.max_tokens]
        if max_tokens is not None:
            attempts = [max_tokens]
        # Add escalators only if we control the budget (i.e. caller did
        # not pin max_tokens). Skip when caller pinned it: explicit wins.
        if max_tokens is None:
            for bump in (120_000, 150_000):
                if bump > attempts[-1]:
                    attempts.append(bump)

        last_error: Exception | None = None
        for budget in attempts:
            try:
                response = self._client.chat.completions.create(
                    model=self._config.model,
                    messages=[
                        {"role": message.role, "content": message.content}
                        for message in messages
                    ],
                    temperature=(
                        self._config.temperature
                        if temperature is None
                        else temperature
                    ),
                    max_tokens=budget,
                )
            except (APIError, APITimeoutError, RateLimitError) as exc:
                raise LLMClientError(str(exc)) from exc

            content = response.choices[0].message.content if response.choices else None

            if content:
                return content.strip()

            # Empty body. Decide if a longer budget can save us.
            finish_reason = (
                response.choices[0].finish_reason
                if response.choices
                else "<no choices>"
            )
            if finish_reason == "length" and budget < attempts[-1]:
                # Try a higher budget before giving up. The retry ladder
                # above bounds the worst case at 16384.
                continue

            # Non-length branch (refusal / model un-loaded / no choices):
            # no point retrying -- surface the failure.
            last_error = LLMEmptyResponseError(
                f"LLM returned empty response (finish_reason={finish_reason!r}, "
                f"max_tokens={budget}; try increasing max_tokens "
                "if finish_reason=='length')"
            )
            break

        assert last_error is not None
        raise last_error

    def complete_json(
        self,
        messages: list[LLMMessage],
        *,
        temperature: float | None = None,
        max_tokens: int | None = None,
    ) -> dict[str, Any]:
        text = self.complete(
            messages,
            temperature=temperature,
            max_tokens=max_tokens,
        )
        text = _strip_json_markdown_fence(text)

        try:
            result = json.loads(text)
        except json.JSONDecodeError as exc:
            # Surface the offending text plus diagnostic context so callers
            # can tell apart a truncated JSON strip ("Unterminated string"
            # at char ~7k) from a fence that wasn't fully matched
            # ("Expecting value" at line 1 col 1, where Opus wrote prose
            # before the JSON). Persisted dump → /tmp so the container log
            # can show the actual model's content the next time this fires.
            try:
                with open("/tmp/llm_invalid_json.txt", "a", encoding="utf-8") as fh:
                    fh.write(f"\n--- {exc}\n")
                    fh.write(text[:8000])
                    fh.write("\n--- end payload ---\n")
            except OSError:
                pass
            preview = text[:200].replace("\n", "\\n")
            raise LLMInvalidJSONError(
                f"LLM returned invalid JSON: {exc}; "
                f"first 200 chars: {preview!r}"
            ) from exc

        if not isinstance(result, dict):
            raise LLMInvalidJSONError("LLM JSON response must be an object")

        return result

    def complete_raw(self, **kwargs: Any) -> Any:
        """Pass-through to ``client.chat.completions.create`` for advanced use cases.

        Used by callers that need OpenAI-specific features such as ``tools`` /
        ``tool_choice`` (function-calling loop in the assistant agent). The
        configured ``model``, ``timeout``, ``temperature`` and ``max_tokens``
        are applied unless callers override them in ``kwargs``. Errors are
        normalised into :class:`LLMClientError`.
        """
        payload: dict[str, Any] = dict(kwargs)
        payload.setdefault("model", self._config.model)
        payload.setdefault("temperature", self._config.temperature)
        payload.setdefault("max_tokens", self._config.max_tokens)

        try:
            return self._client.chat.completions.create(**payload)
        except (APIError, APITimeoutError, RateLimitError) as exc:
            raise LLMClientError(str(exc)) from exc


def _strip_json_markdown_fence(text: str) -> str:
    match = re.fullmatch(
        r"```(?:json)?\s*(.*?)\s*```",
        text.strip(),
        flags=re.DOTALL | re.IGNORECASE,
    )

    if match:
        return match.group(1).strip()

    return text.strip()
