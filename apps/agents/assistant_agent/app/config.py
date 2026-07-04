from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv


# Load secrets from the local `.env` first, then walk up looking for the
# repository-root `.env` (single source of truth — see `/.env.example`).
#
# `Path(__file__).parents[N]` would IndexError if the depth differs
# between the local layout (`[repo]/apps/agents/assistant_agent/app/...`)
# and the Docker layout (`/app/assistant_agent/app/...`, only 4 parents
# to `/`). Walk the chain with explicit guards instead.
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


@dataclass(frozen=True)
class AgentConfig:
    graphql_endpoint: str = os.getenv(
        "GRAPHQL_ENDPOINT",
        "http://127.0.0.1:3067/api/graphql",
    )
    graphql_timeout_seconds: float = float(
        os.getenv("GRAPHQL_TIMEOUT_SECONDS", "30"),
    )


config = AgentConfig()
