from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


# The repository root `.env` is the single source of truth for local
# secrets (see `/.env.example`). We accept it as an `env_file` together
# with the legacy local `ingest_agent/.env` so existing launch paths keep
# working.
#
# We locate the repo root by walking up until a directory containing
# `.env` is found. This works in both layouts:
#   * Local dev:      `[repo]/apps/agents/ingest_agent/config.py`
#   * Docker image:   `/app/apps/agents/ingest_agent/config.py`
# Hard-coding `parents[4]` used to crash with IndexError under the
# latter layout.
_REPO_ROOT = next(
    (
        parent
        for parent in Path(__file__).resolve().parents
        if (parent / ".env").exists()
    ),
    Path(__file__).resolve().parent,
)
_ENV_FILES: list[str] = [".env", str(_REPO_ROOT / ".env")]


class IngestAgentConfig(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=_ENV_FILES,
        env_file_encoding="utf-8",
        extra="ignore",
    )
    folder_id: str | None = Field(default=None, validation_alias="YANDEX_FOLDER_ID")
    upload_dir: str = Field(default="uploads", validation_alias="INGEST_UPLOAD_DIR")
    graphql_endpoint: str = Field(
        default="http://localhost:3067/api/graphql",
        validation_alias="GRAPHQL_ENDPOINT",
    )
    graphql_token: str | None = Field(default=None, validation_alias="GRAPHQL_TOKEN")
    llm_model: str = Field(default="claude-opus-4-8", validation_alias="LLM_MODEL")
    api_key: str | None = Field(default=None, validation_alias="OPENAI_API_KEY")
    base_url: str | None = Field(default=None, validation_alias="OPENAI_BASE_URL")
    dedup_match_threshold: float = Field(
        default=0.7,
        ge=0.0,
        le=1.0,
        validation_alias="DEDUP_MATCH_THRESHOLD",
    )


def load_config() -> IngestAgentConfig:
    return IngestAgentConfig()
