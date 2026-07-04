# nornickel-research-graph

PNPM monorepo for a one-page research graph MVP with a separate Next.js web app and a Python AI agent. The graph persistence layer is Neo4j, exposed through a single GraphQL endpoint. PostgreSQL/Prisma have been removed (B10).

## Structure

```txt
nornickel-research-graph/
  apps/
    web/                # Next.js application (GraphQL endpoint, Graphology view)
    agents/             # Python AI agent service (read-only via GraphQL)
  scripts/              # Migration / seed / validation scripts for Neo4j
  specs/                # Spec Kit artifacts (active & baseline specs)
  docker-compose.yml    # Neo4j + web + Python agents
  pnpm-workspace.yaml
  package.json
```

## Local Development

Install workspace dependencies:

```bash
pnpm install
```

Run the web app:

```bash
pnpm --filter web dev
```

Run the web app in Docker:

```bash
docker compose up -d --build web
```

If `3067` is already in use, set `WEB_PORT=3068` in `/.env` and open
`http://localhost:3068`.

Start Neo4j (the only database):

```bash
docker compose up -d neo4j
```

Start the PDF/DOCX ingestion service (spec 003):

```bash
docker compose up -d --build ingest_agent
# then
curl http://localhost:8000/health
```

The ingest agent runs on `:8000` and uses the shared `GRAPHQL_ENDPOINT` to
reach the web app. See `apps/agents/ingest_agent/README.md` for full
configuration and contract details.

Default local Neo4j connection:

```txt
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=nornickel
```

## Configuration

Local secrets are read from a single file in the repository root,
[`/.env`](./.env). Copy [`/.env.example`](./.env.example) into
`/.env` and fill in the values for your environment. The file is in
`.gitignore`; never commit it.

- **Web** (Next.js): `next.config.mjs` reads the repository root
  `.env`, so `process.env` picks up every variable defined in `/.env`
  automatically.
- **Assistant agent** (`apps/agents/assistant_agent`): `load_dotenv`
  reads `.env` next to the script, then falls back to the root `.env`.
- **Ingest agent** (`apps/agents/ingest_agent`): `pydantic-settings`
  accepts both a local `.env` and the root `/.env`.
- **Docker Compose**: every service uses `env_file: ./.env`.

The canonical template lives in [`/.env.example`](./.env.example)
only — no per-service `.env.example` files are kept.

## AI Tooling

The Spec Kit workflow (spec, plan, tasks, constitution, clarify, checklist, analyze, converge, implement, tasks-to-issues) is orchestrated through Claude Code. Skill definitions live in `.agents/skills/` and are loaded by name. See `CLAUDE.md` and `.specify/memory/constitution.md` for the aligned conventions.

The repository's older Codex-oriented PowerShell helper scripts in `.specify/scripts/powershell/` are retained as historical reference only; Claude Code reads and edits artifacts directly.
