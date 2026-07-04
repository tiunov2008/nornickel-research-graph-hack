# Implementation Plan: Neo4j GraphQL Migration

**Branch**: `002-neo4j-graphql-migration` | **Date**: 2026-07-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-neo4j-graphql-migration/spec.md`

## Summary

Migrate the current research graph MVP from PostgreSQL/Prisma runtime persistence to Neo4j as the single graph data source, with GraphQL as the central backend contract. Preserve current graph exploration, search, entity details, assistant answers, sources, highlights, and local validation workflows while keeping the Python AI agent separate and read-only through public graph tools.

Implementation is organized by the approved migration buckets from `neo4j_graphql_migration_tz_v4.md`; each bucket has an explicit checkpoint and tasks retain `[B0]...[B10]` traceability.

## Technical Context

**Language/Version**: Node.js 24.14.1, PNPM 11.9.0, TypeScript 5.9.3 in PNPM monorepo for web/database tooling; Python for separate agent service

**Primary Dependencies**: Next.js 16.2.9 route handlers, React 19.2.4, GraphQL Yoga 5.21.2, `@neo4j/graphql` 7.5.4, `neo4j-driver` 6.2.0, `graphql` 16.14.2, GraphQL Code Generator CLI 7.1.3, Graphology 0.26.0, Sigma 3.0.3, S3-compatible client, Python HTTP GraphQL client

**Storage**: Neo4j 5.26.28 Community Docker image for graph and service metadata; S3-compatible object storage for binary files; PostgreSQL/Prisma removed from runtime by Bucket 10

**Testing**: Existing package scripts plus targeted API/agent/manual regression checks from `quickstart.md`; add contract and integration checks around graph API, wrappers, agent tools, graphology payload, migration validation

**Target Platform**: Local/Dockerized MVP stack with web app and separate Python agent service

**Project Type**: Web application plus API routes, shared scripts, and separate Python service

**Performance Goals**: Preserve current local MVP responsiveness; graph/search/assistant regression flows must complete without noticeable degradation from the baseline local demo

**Constraints**: No PostgreSQL/Prisma runtime dependency after final migration; no APOC; no direct Neo4j access from the agent; no new business logic in temporary REST wrappers; stable graph node/edge identity preserved

**Scale/Scope**: First migrated version covers the current MVP domain and regression scenarios only; no role model, moderation system, vector search, or agent writes

## Constitution Check

*GATE: Must pass before implementation. Re-check after design artifacts are updated.*

- **Graph-First Research Interface**: PASS. The migration preserves graph exploration as the primary product surface.
- **Data-Grounded Answers**: PASS. Constitution v1.1.0 now names graph-backed public APIs as the grounding source, so the principle applies before and after Neo4j migration.
- **Public API Boundary**: PASS. The Python agent remains separate and reads through public graph API/tools only.
- **Stable Graph Identity**: PASS. Node ids and edge ids remain required for selection and highlighting.
- **Observable Local Services**: PASS. Neo4j health, controlled API errors, agent timeouts, and structured logs remain required.

## Project Structure

### Documentation (this feature)

```text
specs/002-neo4j-graphql-migration/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── graphql-operations.md
│   ├── rest-wrappers.md
│   └── agent-tools.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
apps/
├── web/
│   ├── src/app/api/graphql/route.ts
│   ├── src/app/api/**/route.ts              # temporary REST wrappers during B6
│   ├── src/graphql/
│   ├── src/lib/neo4j.ts
│   ├── src/lib/s3.ts
│   ├── src/features/graphology/
│   └── generated/graphql.ts
└── agents/
    ├── agent/app/tools/
    ├── agent/app/config.py
    └── shared/graphql/

scripts/
├── create-constraints.cypher
├── migrate-postgres-to-neo4j.ts
├── seed-neo4j.ts
├── validate-neo4j-data.ts
└── remove-postgres-runtime.ts
```

**Structure Decision**: Keep the existing PNPM monorepo shape. Add Neo4j/GraphQL code under `apps/web`, keep the agent in `apps/agents/agent`, and place migration/validation scripts in `scripts/`.

## Bucket Implementation Plan

### Bucket 0. Финализация решений

**Goal**: Lock the migration scope before code changes.

**Implementation**: Amend project constitution wording from PostgreSQL-backed APIs to graph-backed public APIs; record approved entities, relationships, exclusions, REST wrapper rules, S3 file storage, graphology migration, and agent read-only boundary.

**Acceptance**: Migration brief and this feature spec are accepted as the source of truth; no unresolved scope questions remain.

**Checkpoint**: Current document set is confirmed as the baseline migration specification.

### Bucket 1. Инфраструктура Neo4j-only

**Goal**: Project can run against Neo4j without requiring PostgreSQL runtime.

**Implementation**: Add Neo4j service/configuration, Neo4j environment variables, `neo4j-driver`, shared Neo4j connection helper, healthcheck, and constraint script. Keep Prisma only where needed to read legacy data until Bucket 10.

**Acceptance**: Web runtime can connect to Neo4j; healthcheck confirms availability; runtime startup does not require Prisma generation.

**Checkpoint**: Docker Compose startup with Neo4j is validated.

### Bucket 2. GraphQL endpoint

**Goal**: `/api/graphql` becomes the central backend API.

**Implementation**: Add GraphQL Yoga route handler, wire `@neo4j/graphql`, load type definitions, add context, and return controlled connection errors.

**Acceptance**: GraphQL endpoint accepts queries/mutations, schema builds, and a simple query can read Neo4j-backed data.

**Checkpoint**: GraphQL endpoint is accepted as the backend core.

### Bucket 3. GraphQL schema v1

**Goal**: Define approved graph entities, relationships, and evidence properties.

**Implementation**: Model Material, Process, Equipment, Property, Experiment, Publication, Expert, Facility, UploadedFile, GraphChange, and shared relationship evidence metadata. Use approved relationship directions and avoid legacy Regime/Lab/Source as mandatory top-level model names.

**Acceptance**: Nodes and approved relationships can be created/read; Experiment can query materials, processes, outputs, publications, validators, and contradictions; relationship evidence can be returned.

**Checkpoint**: Domain review confirms the schema is graph-first.

### Bucket 4. Миграция данных из PostgreSQL

**Goal**: Move current data into Neo4j while preserving current behavior.

**Implementation**: Export legacy data, map tables to approved graph entities, preserve stable ids where current clients depend on them, create nodes/relationships/evidence metadata, add migration GraphChange records, and generate validation report.

**Acceptance**: Existing data is reachable from Neo4j; key workflows pass; migration report lists counts, gaps, conflicts, and broken references.

**Checkpoint**: Migration report is accepted.

### Bucket 5. GraphQL operations для старого функционала

**Goal**: Cover existing read scenarios without using the old database.

**Implementation**: Add operations/resolvers for `searchEntities`, `findExperiments`, `getEntityGraph`, `compareExperiments`, `getGraphologySubgraph`, sources, and highlight ids.

**Acceptance**: Search, experiment filtering, entity cards, experiment comparison, assistant data access, graphology payloads, sources, and highlights work from GraphQL.

**Checkpoint**: User regression questions pass without behavior loss.

### Bucket 6. Thin REST wrappers

**Goal**: Keep current REST clients working temporarily.

**Implementation**: Rewrite current read endpoints as thin calls to one GraphQL operation each. Do not add Cypher, database credentials, or business logic to wrappers. Add removal TODO/issue references.

**Acceptance**: Current frontend/chat/agent calls continue working; all data access goes through GraphQL; wrappers are removable without moving business logic.

**Checkpoint**: Wrappers are accepted as temporary compatibility only.

### Bucket 7. Отдельный Python AI-agent поверх GraphQL

**Goal**: Keep the agent as a separate Python service that reads through GraphQL tools.

**Implementation**: Add agent `GRAPHQL_ENDPOINT`, shared Python GraphQL SDK in `apps/agents/shared/graphql`, tool rewrites for search/entity graph/experiment search/graphology payload, canonical ontology normalization, and config checks that prevent Neo4j credentials from being passed to the agent. `compareExperiments` remains deferred to Todo Later.

**Acceptance**: Agent answer shape is preserved; sources and highlights are returned; agent has no direct Neo4j access and no write tools.

**Checkpoint**: Agent regression question set passes.

### Bucket 8. Frontend graphology migration

**Goal**: Render the migrated graph payload in the frontend.

**Implementation**: Define `GraphologyPayload`, map GraphQL subgraph data to graphology/sigma graph, support new node/edge types, preserve highlights and entity drawer behavior, remove old relational assumptions from frontend graph code.

**Acceptance**: Graph renders, nodes/edges highlight, entity card opens, node types match the new model, and frontend no longer depends on PostgreSQL-shaped payloads.

**Checkpoint**: User visually validates graph and highlights.

### Bucket 9. S3-файлы и публикации

**Goal**: Store files without PostgreSQL while keeping publication metadata in the graph.

**Implementation**: Add S3 client/configuration, UploadedFile and Publication metadata flow, file upload/migration storage, UploadedFile-Publication relationships, and GraphChange creation for publication-from-file changes.

**Acceptance**: File binary is stored in S3-compatible storage; metadata and publication relationship are stored in Neo4j; PostgreSQL is not used for files.

**Checkpoint**: File upload/migration scenario is validated.

### Bucket 10. Удаление PostgreSQL/Prisma окончательно

**Goal**: Remove the old database and ORM from runtime.

**Implementation**: Remove Prisma client from runtime code, remove PostgreSQL service/configuration, remove `DATABASE_URL`, update env examples and README, remove Prisma schema/migrations when no longer needed for migration history, and remove or ticket REST wrappers after direct GraphQL migration.

**Acceptance**: Project builds and runs without Prisma/PostgreSQL; key regression scenarios pass; documentation reflects the new stack.

**Checkpoint**: Full PostgreSQL rejection is confirmed.

## Regression Matrix

1. Find experiment 01.
2. Compare experiment 01 and 02.
3. Find experiments by process.
4. Find experiments by material.
5. Find experiments where `effectValue > 10`.
6. Get graph for Material.
7. Get graph for Experiment.
8. Get Publication relations for Experiment.
9. Get `validated_by` Expert for Experiment.
10. Check `contradicts` between Experiment nodes.
11. Check `highlightedNodeIds`.
12. Check `highlightedEdgeIds`.
13. Check chat returns answer text as before.
14. Check graphology renders nodes and edges.
15. Check PostgreSQL is not used at runtime after Bucket 10.

## Complexity Tracking

No constitution violations remain after the Bucket 0 constitution amendment.
