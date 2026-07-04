# Agent Context — nornickel-research-graph

This file is for any AI coding agent working in this repository. Get the project summary (stack, run commands, conventions) from the root `README.md` and the agent-specific working notes from `CLAUDE.md`.

## Active feature

The currently targeted feature is the Neo4j + GraphQL migration. See:

- `specs/002-neo4j-graphql-migration/spec.md` — what we're building
- `specs/002-neo4j-graphql-migration/plan.md` — how we'll build it
- `specs/002-neo4j-graphql-migration/tasks.md` — task list with `[B0]…[B10]` bucket tags

`.specify/integration.json → feature_directory` is the source of truth for which
spec directory is active.

## Hard constraints

- Stable graph identity: use `type:id` for nodes, relation ids for edges.
- Public API boundary: the GraphQL endpoint in `apps/web/src/app/api/graphql/route.ts` is the contract. The Python agent reaches it through `GRAPHQL_ENDPOINT`. The agent MUST NOT receive direct Neo4j credentials in the first migrated version.
- Data-grounded answers: never invent entities, relations, identifiers, source metadata.
- Observable local services: explicit health checks, controlled errors, request timeouts, JSON Lines logs with `request_id` for the agent.
- Postgres/Prisma have been removed (B10): `apps/web/.env.example` no longer contains `DATABASE_URL`, `packages/db` no longer exists, `docker compose` runs Neo4j only.

## Local run

- `pnpm install`
- `pnpm --filter web dev` (Next.js, port 3067)
- `docker compose up -d neo4j` (infrastructure; Postgres is no longer required)
- `python -m assistant_agent.app.main` for the agent (or via `docker compose up -d --build agent`)

## Sub-app agent instructions

Each sub-application has its own top-of-tree agent notes:

- `apps/web/AGENTS.md` — Next.js-specific guidance (Next 16 + Turbopack; check `node_modules/next/dist/docs/` before writing Next.js code)
- `apps/agents/agent/README.md` — agent service contract

When editing inside `apps/web/`, follow both this file and `apps/web/AGENTS.md`.

## Spec Kit tooling

This repo uses Spec Kit aligned to Claude Code. Skills live in `.agents/skills/`
and are invoked by name. Hooks live in `.claude/settings.json`. The PowerShell
helper scripts under `.specify/scripts/powershell/` are legacy Codex artifacts
and are NOT executed by current agents.
