@AGENTS.md

# Claude Code Working Notes — nornickel-research-graph

This file is the agent context index for Claude Code when working on this repository. It complements (and supersedes for Claude Code sessions) the legacy Codex-oriented instructions in `.specify/`.

## Project Status at a Glance

- Active feature: `specs/002-neo4j-graphql-migration/` (Neo4j + GraphQL migration of the research graph).
- Baseline spec: `specs/001-current-mvp-baseline/` (current MVP behavior; do not regress).
- PNPM monorepo: `apps/web` (Next.js 16, port 3067), `apps/agents` (Python Flask + Anthropic SDK). The previous `packages/db` (Prisma) was removed as part of B10.
- Docker Compose brings up Neo4j (`localhost:7687`), the web app (`localhost:3067`), and Python agent services.

## Spec Kit Integration (Claude Code)

The repository carries a Spec Kit setup originally configured for Codex. It has been converted to use Claude Code as the primary AI tooling.

| Concern              | Where                                                                |
|----------------------|----------------------------------------------------------------------|
| Active feature dir   | `.specify/integration.json → feature_directory`                       |
| Init options         | `.specify/init-options.json`                                         |
| Integration manifest | `.specify/integrations/claude.manifest.json`                         |
| Skills               | `.agents/skills/speckit-*/SKILL.md` (loaded by name via the Skill tool) |
| Templates            | `.specify/templates/*.md` (used when generating new features)        |
| Constitution         | `.specify/memory/constitution.md`                                    |
| Hooks (Claude Code)  | `.claude/settings.json` (SessionStart / PreToolUse / PostToolUse / Stop) |
| Reference scripts    | `.specify/scripts/powershell/` (legacy Codex scripts; not executed)  |

When the user asks for a Spec Kit workflow (specify, plan, tasks, constitution, clarify, checklist, analyze, converge, implement, tasks-to-issues), invoke the matching skill by name via the `Skill` tool. Each `SKILL.md` describes the steps the agent should perform using Claude Code's own tools (Read/Edit/Write, Glob/Grep, Bash, TaskCreate/Update, AskUserQuestion).

### PowerShell Helper Scripts

The `.specify/scripts/powershell/*.ps1` files are kept as historical reference for the Codex flow. Claude Code executes Spec Kit workflows by reading artifacts directly and editing them — it does **not** run those scripts.

## Local Run Conventions

- `pnpm install` at the repo root.
- `pnpm --filter web dev` → Next.js on `http://localhost:3067`.
- `docker compose up -d neo4j` for database-only infrastructure (PostgreSQL/Prisma no longer required).
- `docker compose up -d --build web` for the containerized Next.js app.
- GraphQL endpoint: `POST /api/graphql` on the web app (e.g., `{"query":"{ __typename }"}` returns `Query`).
- Agent service reaches the web app via `WEB_API_BASE_URL` / `GRAPHQL_ENDPOINT`.

## Domain Constraints (always respect)

- **Stable graph identity**: identifiers use `type:id`; UI selection, highlighting, and assistant answers preserve them.
- **Public API boundary**: the web GraphQL endpoint is the contract; the agent must not access Neo4j directly.
- **Data-grounded answers**: never invent entities, relations, or source metadata.
- **Observable local services**: health checks, controlled errors, request timeouts, JSON Lines logs with `request_id`.

## Migration Buckets (live in `specs/002-neo4j-graphql-migration/tasks.md`)

Tasks are tagged `[B0]…[B10]` per `neo4j_graphql_migration_tz_v4.md`. B0–B8 are largely complete (visible in tasks.md as `[x]`, including US1–US4). B9 (UploadedFile/S3/GraphChange) and B10 (final removal of Prisma + Postgres) remain open.

When asked to implement remaining buckets, prefer working in the order Scope-of-`spec.md` ⇒ US5 (file storage) ⇒ B10 (runtime removal).

## Quality Gates

- Every regression scenario from the migration brief must pass.
- Codebase builds, dev runs, and `apps/web/.env.example` does not require `DATABASE_URL`.
- Wrapper routes in `apps/web/src/app/api/**` (graph/entities) delegate to the central GraphQL endpoint and contain no Prisma/Postgres code.
