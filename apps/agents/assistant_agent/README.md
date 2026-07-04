# Assistant Agent

Python HTTP service for the research-graph AI assistant. It runs on the
shared OpenAI-compatible LLM client (`apps/agents/shared/llm/client.py`)
and reaches the backend exclusively through the central GraphQL endpoint.

## Run locally

```bash
cd apps/agents
python -m assistant_agent.app.main
```

Run with Docker Compose from the repository root:

```bash
docker compose up -d --build agent
# (the compose service key is `agent:` for ergonomic CLI parity with
#  the historical name; the underlying service is `assistant_agent`.)
```

Health check:

```bash
curl http://127.0.0.1:8067/health
```

## Configuration

The agent reads its configuration from the **repository root `.env`**
file (see [`/.env.example`](../../../.env.example)). The loader
(`llm_client.py`, `app/config.py`) looks for `.env` next to the script
first and falls back to the root if it is missing.

| Env | Required? | Notes |
|---|---|---|
| `OPENAI_API_KEY` | yes | API key for the OpenAI-compatible endpoint. Legacy alias: `ANTHROPIC_API_KEY`. |
| `OPENAI_BASE_URL` | optional | Base URL of the OpenAI-compatible endpoint. Legacy alias: `ANTHROPIC_BASE_URL`. |
| `LLM_MODEL` | yes | Model name exposed by the endpoint. Legacy alias: `ANTHROPIC_MODEL`. Defaults to `claude-opus-4-8`. |
| `GRAPHQL_ENDPOINT` | yes | GraphQL endpoint the agent reads through. In Docker Compose defaults to `http://host.docker.internal:3067/api/graphql`. |
| `WEB_API_BASE_URL` | optional | Legacy compatibility shim — prefer `GRAPHQL_ENDPOINT`. |

Override the GraphQL endpoint with `ASSISTANT_AGENT_GRAPHQL_ENDPOINT`:

```bash
ASSISTANT_AGENT_GRAPHQL_ENDPOINT=http://web:3067/api/graphql \
  docker compose up -d --build agent
```

## Contract

The agent MUST NOT receive direct Neo4j credentials. Graph reads are
exclusively through the central GraphQL endpoint exposed by the web app.
See root `CLAUDE.md` and `.specify/memory/constitution.md` for the
project-wide policy.
