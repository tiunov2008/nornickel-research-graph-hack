# Tasks: Neo4j GraphQL Migration

**Input**: Design documents from `/specs/002-neo4j-graphql-migration/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Include validation tasks because the migration success criteria require regression proof before PostgreSQL/Prisma removal.

**Organization**: Tasks are grouped by setup/foundation and user stories while preserving migration bucket labels `[B0]...[B10]`.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel after dependencies are satisfied
- **[Story]**: User story label from `spec.md`
- **[B#]**: Migration bucket from `neo4j_graphql_migration_tz_v4.md`

## Phase 1: Setup (Bucket 0 Decisions)

**Purpose**: Lock migration decisions and prepare the repo for Neo4j-only implementation.

- [x] T001 [B0] Update `.specify/memory/constitution.md` to replace PostgreSQL-backed API wording with graph-backed public API wording
- [x] T002 [B0] Add migration decision record to `specs/002-neo4j-graphql-migration/research.md` if constitution wording changes during review
- [x] T003 [P] [B0] Review `neo4j_graphql_migration_tz_v4.md` against `specs/002-neo4j-graphql-migration/spec.md` and record any missing bucket requirement in `specs/002-neo4j-graphql-migration/checklists/requirements.md`
- [x] T004 [P] [B0] Add a wrapper-removal tracking note to `specs/002-neo4j-graphql-migration/plan.md`

---

## Phase 2: Foundational (Buckets 1-3)

**Purpose**: Core infrastructure and graph contract that MUST be complete before user-story migration work.

**CRITICAL**: No user story can be validated until Neo4j connectivity, GraphQL endpoint, and schema foundation exist.

- [x] T005 [B1] Add Neo4j `5.26.28-community` service and healthcheck configuration in `docker-compose.yml`
- [x] T006 [B1] Add Neo4j environment variables to `apps/web/.env.example`
- [x] T007 [B1] Add Neo4j environment variables to root `.env.example` or `README.md` if root env documentation is used
- [x] T008 [B1] Add pinned `neo4j-driver@6.2.0` dependency to `apps/web/package.json`
- [x] T009 [B1] Create shared Neo4j driver helper in `apps/web/src/lib/neo4j.ts`
- [x] T010 [P] [B1] Create Neo4j constraint script in `scripts/create-constraints.cypher`
- [x] T011 [P] [B1] Create Neo4j seed script scaffold in `scripts/seed-neo4j.ts`
- [x] T012 [P] [B1] Create Neo4j validation script scaffold in `scripts/validate-neo4j-data.ts`
- [x] T013 [B2] Add GraphQL Yoga and `@neo4j/graphql` dependencies to `apps/web/package.json`
- [x] T014 [B2] Create GraphQL route handler in `apps/web/src/app/api/graphql/route.ts`
- [x] T015 [B2] Create GraphQL context module in `apps/web/src/graphql/context.ts`
- [x] T016 [B2] Create Neo4j GraphQL schema assembly module in `apps/web/src/graphql/neo4j-graphql.ts`
- [x] T017 [P] [B3] Create shared GraphQL schema index in `apps/web/src/graphql/schema/index.ts`
- [x] T018 [P] [B3] Define relationship evidence schema in `apps/web/src/graphql/schema/service.graphql`
- [x] T019 [P] [B3] Define Material schema in `apps/web/src/graphql/schema/material.graphql`
- [x] T020 [P] [B3] Define Process schema in `apps/web/src/graphql/schema/process.graphql`
- [x] T021 [P] [B3] Define Equipment schema in `apps/web/src/graphql/schema/equipment.graphql`
- [x] T022 [P] [B3] Define Property schema in `apps/web/src/graphql/schema/property.graphql`
- [x] T023 [P] [B3] Define Experiment schema in `apps/web/src/graphql/schema/experiment.graphql`
- [x] T024 [P] [B3] Define Publication schema in `apps/web/src/graphql/schema/publication.graphql`
- [x] T025 [P] [B3] Define Expert schema in `apps/web/src/graphql/schema/expert.graphql`
- [x] T026 [P] [B3] Define Facility schema in `apps/web/src/graphql/schema/facility.graphql`
- [x] T027 [B3] Define UploadedFile and GraphChange schema in `apps/web/src/graphql/schema/service.graphql`
- [x] T028 [B3] Define custom operation contract schema in `apps/web/src/graphql/schema/custom-queries.graphql`
- [x] T029 [B3] Add GraphQL code generation config and generated output path in `apps/web/package.json`

**Checkpoint**: Neo4j starts, `/api/graphql` builds, and approved graph entity types are present.

---

## Phase 3: User Story 1 - Explore the Migrated Research Graph (Priority: P1)

**Goal**: Users can load and inspect the migrated graph with stable ids, details, relations, and highlights.

**Independent Test**: Start migrated data, open the graph, select Material and Experiment nodes, and verify details and highlights.

### Tests for User Story 1

- [ ] T030 [P] [US1] [B5] Add graph API contract test for `getEntityGraph` in `apps/web/src/app/api/graphql/getEntityGraph.test.ts`
- [x] T031 [P] [US1] [B8] Add graphology mapper unit test in `apps/web/src/features/graphology/graphology.mappers.test.ts`
- [x] T032 [P] [US1] [B8] Add frontend graph regression notes to `specs/002-neo4j-graphql-migration/quickstart.md`

### Implementation for User Story 1

- [x] T033 [US1] [B4] Implement legacy-to-graph id preservation rules in `scripts/migrate-postgres-to-neo4j.ts`
- [x] T034 [US1] [B4] Implement node and relationship creation for Material and Experiment graph context in `scripts/migrate-postgres-to-neo4j.ts`
- [x] T035 [US1] [B5] Implement `getEntityGraph` resolver/service in `apps/web/src/graphql/operations/getEntityGraph.graphql`
- [ ] T036 [US1] [B5] Implement graph source/highlight mapping in `apps/web/src/lib/apiGraph.ts`
- [x] T037 [US1] [B8] Create `GraphologyPayload` type in `apps/web/src/features/graphology/graphology.types.ts`
- [x] T038 [US1] [B8] Create GraphQL-to-graphology mapper in `apps/web/src/features/graphology/graphology.mappers.ts`
- [x] T039 [US1] [B8] Update graph data loading in `apps/web/src/components/GraphView.tsx`
- [x] T040 [US1] [B8] Update entity drawer assumptions for new entity types in `apps/web/src/components/EntityDrawer.tsx`
- [x] T041 [US1] [B8] Update graph type helpers for Material/Process/Equipment/Property/Experiment/Publication/Expert/Facility in `apps/web/src/lib/graphTypes.ts`

**Checkpoint**: Migrated graph renders and entity details work independently.

---

## Phase 4: User Story 2 - Search and Filter Research Entities (Priority: P1)

**Goal**: Users can search entities and experiments against migrated graph data.

**Independent Test**: Search by known text, material, process, and effect threshold; select a result and verify graph focus.

### Tests for User Story 2

- [ ] T042 [P] [US2] [B5] Add graph API contract test for `searchEntities` in `apps/web/src/app/api/graphql/searchEntities.test.ts`
- [ ] T043 [P] [US2] [B5] Add graph API contract test for `findExperiments` in `apps/web/src/app/api/graphql/findExperiments.test.ts`
- [ ] T044 [P] [US2] [B6] Add REST wrapper compatibility test for entity search in `apps/web/src/app/api/entities/search/route.test.ts`
- [ ] T045 [P] [US2] [B6] Add REST wrapper compatibility test for experiment search in `apps/web/src/app/api/experiments/find/route.test.ts`

### Implementation for User Story 2

- [x] T046 [US2] [B5] Implement `searchEntities` operation in `apps/web/src/graphql/operations/searchEntities.graphql`
- [x] T047 [US2] [B5] Implement `findExperiments` operation in `apps/web/src/graphql/operations/findExperiments.graphql`
- [ ] T048 [US2] [B5] Implement experiment filter mapping in `apps/web/src/lib/api.ts`
- [x] T049 [US2] [B6] Rewrite `GET /api/entities/search` wrapper in `apps/web/src/app/api/entities/search/route.ts`
- [x] T050 [US2] [B6] Rewrite `GET /api/experiments/find` wrapper in `apps/web/src/app/api/experiments/find/route.ts`
- [x] T051 [US2] [B6] Rewrite entity graph wrapper in `apps/web/src/app/api/graph/entities/[type]/[id]/route.ts`
- [x] T052 [US2] [B8] Update search result selection flow in `apps/web/src/components/SearchBar.tsx`

**Checkpoint**: Search and experiment filters work from migrated graph data.

---

## Phase 5: User Story 3 - Ask the AI Assistant Against Migrated Data (Priority: P2)

**Goal**: Assistant answers remain grounded in migrated graph data while the agent remains separate and read-only.

**Independent Test**: Ask the regression questions and verify answer text, sources, highlights, and controlled errors.

### Tests for User Story 3

- [ ] T053 [P] [US3] [B7] Add Python GraphQL client test in `apps/agents/agent/tests/test_graphql_client.py`
- [ ] T054 [P] [US3] [B7] Add agent tool contract tests in `apps/agents/agent/tests/test_graphql_tools.py`
- [ ] T055 [P] [US3] [B7] Add assistant proxy regression test in `apps/web/src/app/api/assistant/query/route.test.ts`

### Implementation for User Story 3

- [x] T056 [US3] [B7] Create target agent package layout in `apps/agents/agent/app/__init__.py`
- [x] T057 [US3] [B7] Add `GRAPHQL_ENDPOINT` config in `apps/agents/agent/app/config.py`
- [x] T058 [US3] [B7] Add shared typed GraphQL HTTP client in `apps/agents/shared/graphql/client.py`
- [x] T059 [US3] [B7] Add shared agent GraphQL payload types in `apps/agents/shared/graphql/types.py`
- [x] T060 [US3] [B7] Move existing agent entrypoint wiring from `apps/agents/agent/main.py` into `apps/agents/agent/app/main.py`
- [x] T061 [US3] [B7] Port current search behavior from `apps/agents/agent/tools/graph_search.py` to GraphQL in `apps/agents/agent/app/tools/search_entities.py`
- [x] T062 [US3] [B7] Port current entity graph behavior from `apps/agents/agent/tools/get_entity_by_id.py` and `apps/agents/agent/tools/get_entity_relations.py` to GraphQL in `apps/agents/agent/app/tools/get_entity_graph.py`
- [x] T063 [US3] [B7] Port current experiment search behavior from `apps/agents/agent/tools/experiment_search.py` to GraphQL in `apps/agents/agent/app/tools/find_experiments.py`
- [x] T065 [US3] [B7] Add graphology subgraph tool in `apps/agents/agent/app/tools/get_graphology_subgraph.py`
- [x] T066 [US3] [B7] Update agent service environment in `docker-compose.yml`
- [x] T067 [US3] [B7] Remove any Neo4j credential exposure from `apps/agents/agent/.env.example`

**Checkpoint**: Agent question set passes without direct graph database access.

---

## Phase 6: User Story 4 - Use Public Data Interfaces During Migration (Priority: P2)

**Goal**: Developers and tools can rely on the central graph contract while wrappers remain temporary.

**Independent Test**: Call GraphQL operations and wrappers and verify wrapper outputs are compatibility mappings over GraphQL.

### Tests for User Story 4

- [ ] T069 [P] [US4] [B5] Add `getGraphologySubgraph` contract test in `apps/web/src/app/api/graphql/getGraphologySubgraph.test.ts`
- [ ] T070 [P] [US4] [B4] Add migration validation test fixture in `scripts/validate-neo4j-data.test.ts`

### Implementation for User Story 4

- [x] T072 [US4] [B5] Implement `getGraphologySubgraph` operation in `apps/web/src/graphql/operations/getGraphologySubgraph.graphql`
- [x] T073 [US4] [B5] Implement shared source mapping in `apps/web/src/lib/relations.ts`
- [x] T074 [US4] [B4] Complete migration validation report output in `scripts/validate-neo4j-data.ts`
- [x] T075 [US4] [B4] Add migration GraphChange creation in `scripts/migrate-postgres-to-neo4j.ts`
- [x] T076 [US4] [B6] Add wrapper removal TODO references in `apps/web/src/app/api/entities/search/route.ts`
- [x] T077 [US4] [B6] Add wrapper removal TODO references in `apps/web/src/app/api/experiments/find/route.ts`
- [x] T078 [US4] [B6] Add wrapper removal TODO references in `apps/web/src/app/api/graph/entities/[type]/[id]/route.ts`

**Checkpoint**: Public graph interfaces and wrapper compatibility are validated.

---

## Deferred: Todo Later

**Purpose**: Explicitly parked work that is still part of the migration scope but not part of the current bucket pass.

- [ ] T068 [P] [US4] [TODO-LATER] Add `compareExperiments` contract test in `apps/web/src/app/api/graphql/compareExperiments.test.ts`
- [ ] T071 [US4] [TODO-LATER] Implement `compareExperiments` operation in `apps/web/src/graphql/operations/compareExperiments.graphql`
- [ ] T064 [US3] [TODO-LATER] Add compare experiments tool in `apps/agents/agent/app/tools/compare_experiments.py`

---

## Phase 7: User Story 5 - Manage Files, Publications, and Graph Change History (Priority: P3)

**Goal**: Publication files and graph change history work without PostgreSQL.

**Independent Test**: Upload or migrate a publication file and verify binary storage, graph metadata, publication relation, and graph change record.

### Tests for User Story 5

- [ ] T079 [P] [US5] [B9] Add S3 metadata service test in `apps/web/src/lib/s3.test.ts`
- [ ] T080 [P] [US5] [B9] Add UploadedFile-Publication graph test in `apps/web/src/app/api/graphql/uploadedFilePublication.test.ts`

### Implementation for User Story 5

- [ ] T081 [US5] [B9] Add S3-compatible client helper in `apps/web/src/lib/s3.ts`
- [ ] T082 [US5] [B9] Add S3 environment variables to `apps/web/.env.example`
- [ ] T083 [US5] [B9] Implement UploadedFile metadata persistence in `apps/web/src/graphql/schema/service.graphql`
- [ ] T084 [US5] [B9] Implement Publication file metadata fields in `apps/web/src/graphql/schema/publication.graphql`
- [ ] T085 [US5] [B9] Implement UploadedFile to Publication relationship flow in `apps/web/src/lib/apiGraph.ts`
- [ ] T086 [US5] [B9] Add GraphChange creation for publication-from-file mutations in `apps/web/src/lib/apiGraph.ts`

**Checkpoint**: File upload or migration scenario is validated without PostgreSQL.

---

## Phase 8: Final Removal and Cross-Cutting Validation (Bucket 10)

**Purpose**: Remove PostgreSQL/Prisma runtime dependencies only after all required regression checks pass.

- [ ] T087 [B10] Remove Prisma runtime imports from `apps/web/src/lib/db.ts`
- [ ] T088 [B10] Remove Prisma runtime imports from `packages/db/index.ts`
- [ ] T089 [B10] Remove PostgreSQL service from `docker-compose.yml`
- [ ] T090 [B10] Remove `DATABASE_URL` from `apps/web/.env.example`
- [ ] T091 [B10] Remove `DATABASE_URL` from `packages/db/.env.example`
- [ ] T092 [B10] Update root `README.md` to document Neo4j/S3/agent runtime
- [ ] T093 [B10] Update `apps/web/README.md` to document GraphQL and Neo4j configuration
- [ ] T094 [B10] Update `apps/agents/agent/README.md` to document `GRAPHQL_ENDPOINT` and no direct Neo4j credentials
- [ ] T095 [B10] Remove or archive Prisma schema and migrations in `packages/db/prisma/schema.prisma`
- [ ] T096 [B10] Remove or archive Prisma migrations under `packages/db/prisma/migrations/`
- [ ] T097 [B10] Add final runtime removal script in `scripts/remove-postgres-runtime.ts`
- [ ] T098 [B10] Run the full validation flow from `specs/002-neo4j-graphql-migration/quickstart.md`
- [ ] T099 [B10] Record final regression results in `specs/002-neo4j-graphql-migration/checklists/requirements.md`

**Checkpoint**: Project builds and runs without PostgreSQL/Prisma runtime dependencies.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 Setup**: Starts immediately.
- **Phase 2 Foundational**: Depends on Phase 1 decisions and blocks all user stories.
- **US1 and US2**: Start after Phase 2; both are P1 and may proceed in parallel after shared schema is stable.
- **US3 and US4**: Start after GraphQL operations from US1/US2 exist.
- **US5**: Starts after core graph schema and GraphChange model are stable.
- **Phase 8 Final Removal**: Starts only after US1-US5 checkpoints and regression matrix pass.

### Bucket Dependencies

- **B0** precedes all buckets.
- **B1 -> B2 -> B3** are foundational and sequential.
- **B4** depends on B3 and feeds B5/B8/B10 validation.
- **B5** depends on B2-B4.
- **B6** depends on B5.
- **B7** depends on B5.
- **B8** depends on B5.
- **B9** depends on B3 and B5.
- **B10** depends on all prior buckets.

### Parallel Opportunities

- Schema files T019-T026 can be drafted in parallel after T017-T018.
- Graphology tests T030-T032 can start while graph operations are implemented.
- Search and experiment tests T042-T045 can start after operation contracts are stable.
- Agent client and tool tests T053-T055 can start after GraphQL operation contracts are stable.
- S3 tests T077-T078 can start after service graph schema is drafted.

## Parallel Example: Foundation Schema

```text
Task: "Define Material schema in apps/web/src/graphql/schema/material.graphql"
Task: "Define Process schema in apps/web/src/graphql/schema/process.graphql"
Task: "Define Equipment schema in apps/web/src/graphql/schema/equipment.graphql"
Task: "Define Property schema in apps/web/src/graphql/schema/property.graphql"
Task: "Define Experiment schema in apps/web/src/graphql/schema/experiment.graphql"
Task: "Define Publication schema in apps/web/src/graphql/schema/publication.graphql"
```

## Implementation Strategy

### MVP First

1. Complete B0-B3 foundation.
2. Complete enough B4 migration/seed data for Material and Experiment.
3. Complete US1 graph exploration.
4. Validate graph render, entity drawer, stable ids, and highlights.

### Incremental Delivery

1. Add US2 search/filter flows.
2. Add US4 public GraphQL operations and wrappers.
3. Add US3 agent read tools over GraphQL.
4. Add US5 files/publications/history.
5. Remove PostgreSQL/Prisma in B10 only after regression validation.

### Stop Conditions

- Stop before B10 if any regression scenario still depends on PostgreSQL.
- Stop before exposing agent tools if agent config includes Neo4j credentials.
- Stop before accepting wrappers if they contain direct database access or business logic.
