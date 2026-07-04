# Specification Quality Checklist: Neo4j GraphQL Migration

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-07-03
**Feature**: [spec.md](../spec.md)

## Content Quality

- [x] No implementation tasks are embedded in the specification
- [x] Focused on user value, migration outcomes, and regression preservation
- [x] Written so stakeholders can validate behavior while retaining explicit migration decisions from the approved brief
- [x] All mandatory sections completed

## Requirement Completeness

- [x] No [NEEDS CLARIFICATION] markers remain
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria describe verifiable outcomes rather than task completion
- [x] All acceptance scenarios are defined
- [x] Edge cases are identified
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified
- [x] Bucket traceability from B0 through B10 is preserved

## Feature Readiness

- [x] Functional requirements have clear acceptance criteria through user stories and success criteria
- [x] User scenarios cover graph exploration, search, assistant, public interfaces, files, and graph history
- [x] Feature meets measurable outcomes defined in Success Criteria
- [x] Out-of-scope items are explicitly captured

## Notes

- Technical implementation details from the migration brief are intentionally moved to `plan.md`, `data-model.md`, `contracts/`, and `tasks.md`.
- The specification keeps technology names only where they are part of the approved migration decision and acceptance boundary.
- Bucket 0 review completed: constitution wording was updated for graph-backed public APIs, and no missing bucket requirements were found in `spec.md`.
- Bucket 4 migration validation completed for the MVP seed dataset: Material 10, Process 10, Equipment 8, Property 10, Experiment 24, Publication 1, Facility 5, GraphChange 1; `Lab` is represented only as `Facility` with `facilityType = "legacy_lab"`.
- Bucket 5 initial operation validation completed for `searchEntities`, `findExperiments`, and `getEntityGraph`: runtime data queries passed against Neo4j on `localhost:7687`, GraphQL codegen passed, and web lint/typecheck/build passed.
- Bucket 5 graphology operation validation completed for `getGraphologySubgraph`: runtime query returned graphology-shaped nodes/edges from Neo4j, GraphQL codegen/lint/typecheck passed; `compareExperiments` is explicitly deferred to `Todo Later`.
- Bucket 6 REST wrapper validation completed for `/api/entities/search`, `/api/experiments/find`, and `/api/graph/entities/:type/:id`: wrappers delegate to GraphQL operations, preserve legacy `regime -> Process` and `lab -> Facility` mappings, and web lint/typecheck/build passed.
- Bucket 7 initial agent GraphQL slice completed: `apps/agents/agent/app` package, config, shared `apps/agents/shared/graphql` SDK, canonical ontology, and read-only tools for entity search, experiment search, entity graph, and graphology subgraph compile and pass runtime smoke checks against `/api/graphql`; `compareExperiments` remains deferred to `Todo Later`.
- Bucket 7 agent registry switch completed: existing LLM tool names `graph_search`, `experiment_search`, `get_entity_by_id`, and `get_entity_relations` now resolve to GraphQL-backed implementations and pass registered-tool runtime smoke checks against `/api/graphql`.
- Bucket 7 agent entrypoint migration completed: Flask wiring now lives in `apps/agents/agent/app/main.py`, legacy `apps/agents/agent/main.py` remains a thin compatibility wrapper, Docker starts `python -m app.main`, and `/health` passed locally.
- Bucket 8 frontend graphology migration completed for the main graph path: GraphPage now loads graphology data through `/api/graphql`, SearchBar calls `searchEntities` directly, graphology payloads are mapped through `apps/web/src/features/graphology`, canonical entity/relationship types are used in active graph UI, and lint/build/runtime GraphQL smoke checks passed.
- Bucket 8 validation completed: graphology mapper unit test covers canonical type normalization, node id normalization, edge filtering, and search result mapping; quickstart frontend regression notes were updated.
- Bucket 9 file storage completed: S3-compatible client (`apps/web/src/lib/s3.ts`), `InMemoryFileStorage` for unit tests, `apps/web/.env.example` S3 variables, `Upload↔Publication` relation helpers and `GraphChange` recording in `apps/web/src/lib/apiGraph.ts`. Tests: `apps/web/src/lib/s3.test.ts` and `apps/web/src/app/api/graphql/uploadedFilePublication.test.ts` (13/13 passing).
- Bucket 10 runtime removal completed: `apps/web/src/lib/db.ts` deleted, `packages/db/` directory removed, `@prisma/client`/`@prisma/adapter-pg`/`pg` dependencies dropped, root `db:*` scripts removed, `docker compose` no longer defines `postgres`/`adminer` services, `apps/web/.env.example` no longer references `DATABASE_URL`. Wrapper routes under `/api/graph/...` and `/api/entities/...` now delegate to GraphQL. Drift sentinel: `scripts/remove-postgres-runtime.ts` (run after every B10-touched change).
