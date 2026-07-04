from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv

from shared.llm import LLMConfig, OpenAILLMClient


# Load secrets from the local `.env` first, then walk up looking for the
# repository-root `.env` (single source of truth — see `/.env.example`).
#
# `Path(__file__).parents[N]` could be hard-coded but the depth differs
# between the local layout (`[repo]/apps/agents/assistant_agent/llm_client.py`)
# and the Docker layout (`/app/assistant_agent/llm_client.py`, only 3
# parents to `/`). Trying `parents[N]` directly raises IndexError, so we
# walk the chain with explicit try/except instead.
def _find_env(start: Path, max_walk: int = 6) -> Path | None:
    here = start.resolve()
    chain = [here, *here.parents[:max_walk]]
    for candidate in chain:
        try:
            env_file = candidate / ".env"
        except (OSError, IndexError):
            continue
        try:
            if env_file.is_file():
                return env_file
        except OSError:
            continue
    return None


for _env in (
    _find_env(Path(__file__).parent, max_walk=0),
    _find_env(Path(__file__).parent, max_walk=6),
    _find_env(Path("/app"), max_walk=2),
):
    if _env is not None:
        load_dotenv(_env, override=False)


def _resolve_api_key() -> str:
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("ANTHROPIC_API_KEY")
    return (api_key or "").strip()


def _resolve_base_url() -> str | None:
    raw = os.getenv("OPENAI_BASE_URL") or os.getenv("ANTHROPIC_BASE_URL")
    raw = (raw or "").strip()
    return raw or None


def _resolve_model() -> str:
    raw = (
        os.getenv("LLM_MODEL")
        or os.getenv("ANTHROPIC_MODEL")
        or "yandexgpt/latest"
    ).strip()

    folder = (os.getenv("YANDEX_FOLDER_ID") or "").strip()

    # Yandex requires a full ``gpt://<folder>/<model>/<tag>`` URI for its
    # native YandexGPT models. If the operator only wrote the bare model
    # name (e.g. ``yandexgpt`` or ``yandexgpt-pro``), expand it against the
    # configured folder rather than handing a half-formed URI to Yandex
    # (which then rejects it as "Failed to parse model URI"). If a fully
    # qualified URI is supplied, leave it untouched.
    if folder and "://" not in raw:
        return f"gpt://{folder}/{raw}"

    return raw


def _resolve_project() -> str | None:
    # The OpenAI SDK passes `project=...` straight through to the upstream
    # provider. Yandex AI Studio rejects requests as "Failed to parse model
    # URI" when the same folder is forwarded twice — once in `model`
    # (because we already expanded a bare model name into gpt://<folder>/…)
    # and again as a separate `project` kwarg. So: if the model already
    # carries the folder in its URI, drop the duplicate. Keep the old path
    # only when the user supplied a bare model name without a folder.
    raw = (os.getenv("YANDEX_FOLDER_ID") or "").strip() or None
    if raw is None:
        return None

    model = _resolve_model()
    if "://" in model and f"/{raw}/" in model:
        return None

    return raw


def build_llm_client() -> OpenAILLMClient:
    """Build the shared OpenAI-compatible client used by the assistant loop.

    Reads ``OPENAI_API_KEY`` / ``OPENAI_BASE_URL`` / ``LLM_MODEL`` with a
    backwards-compatible fallback to the legacy ``ANTHROPIC_*`` names so
    operators that still inject those variables keep working. ``YANDEX_FOLDER_ID``
    is used to expand bare YandexGPT model names into a full ``gpt://``
    URI; once the URI already carries the folder the SDK no longer gets a
    redundant `project=` kwarg (Yandex rejects double-addressing as
    "Failed to parse model URI").
    """
    api_key = _resolve_api_key()
    if not api_key:
        raise RuntimeError(
            "OPENAI_API_KEY (or ANTHROPIC_API_KEY) is not set in "
            "the repository root `.env` (or `apps/agents/assistant_agent/.env`).",
        )

    return OpenAILLMClient(
        LLMConfig(
            api_key=api_key,
            base_url=_resolve_base_url(),
            project=_resolve_project(),
            model=_resolve_model(),
        ),
    )
