# Feature Specification: Hybrid PDF/DOCX Document Ingestion via Shared GraphQL API

**Feature Branch**: `003-hybrid-document-ingestion-graphql-api-v3`

**Created**: 2026-07-03

**Status**: Draft

**Input**: User description: "Переписать `hybrid_document_ingestion_graphql_api_tz_v2.md` под новую архитектуру: Neo4j + GraphQL как основной backend-стек, Python ingestion как отдельный сервис, использующий shared GraphQL operations из `graphql_client.py`, без PostgreSQL и без обязательной внутренней БД в первой версии. Цель — одиночный конвейер PDF/DOCX → draft preview. Persistence и ingestion-сессии отложены."

---

## Контекст

Этот документ — преемник `hybrid_document_ingestion_graphql_api_tz_v2.md`. v2 был написан до миграции проекта на Neo4j + GraphQL и до решения «Python остаётся отдельным сервисом, который может использовать существующие shared GraphQL operations». Полная переписка с техническими деталями конвейера лежит в `tz.md` рядом с этим документом; этот `spec.md` — короткая управленческая спека под формат проекта (Spec Kit).

Ключевые изменения относительно v2:

```text
- Backend: Next.js Route Handler → GraphQL Yoga → @neo4j/graphql → neo4j-driver → Neo4j.
- PostgreSQL полностью удалён из проекта.
- Python ingestion остаётся отдельным сервисом и работает только через GraphQL API.
- Persistence слоя ingestion в v3 нет: одиночный конвейер, draft пишется через уже существующую shared GraphQL operation `saveDocumentExtractionDraft`.
- Используются только те GraphQL operations, которые уже описаны и реализованы в `shared/graphql/client.py`: `searchEntities`, `saveDocumentExtractionDraft`.
- В backend-схеме mutation `saveDocumentExtractionDraft` ещё НЕ реализована (`shared/client.py:142-145` raise'ит `not implemented in Bucket 1`; в `custom-queries.graphql` её нет). Поэтому v3 ingestion работает в режиме **dry-run / graceful degradation**: формирует полный payload, печатает его (или пишет в JSON), а при попытке полного save переходит в dry-run с предупреждением `DRAFT_SAVE_NOT_IMPLEMENTED`.
- Операции `startDocumentIngestion` / `failDocumentIngestion` / `getUploadedFileForIngestion` / `getDocumentIngestionResult` не входят в MVP и описаны только как каркас на будущее.
- `ingestionId` и сессии ingestion будут полноценной сущностью в БД позже (нужны для аудита/истории), но в первой версии они не требуются. В v3 это **opaque strings** (например, `local:<sha256>` для uploadedFileId), которые backend не интерпретирует.
- Узлы `UploadedFile` и `GraphChange` уже описаны в backend-схеме (`apps/web/src/graphql/schema/service.graphql`), но v3 их **активно не использует**: S3-совместимое хранилище и downloadUrl отложены, для тестов используется локальный файл.
- LLM-провайдер — Anthropic SDK через `OPENAI_API_KEY` / `OPENAI_BASE_URL` (default `claude-opus-4-8`); конфиг совпадает с уже существующим `apps/agents/agent/agent.py`.
- Dedup использует `DEDUP_MATCH_THRESHOLD = 0.7` (env-configurable); вторая близкая кандидатура вызывает `DUPLICATE_CANDIDATES` warning.
- Bucket-структура из v2 пересмотрена: часть buckets помечена как «требует БД» и отложена. Каркас ingestion build-out уже существует в `apps/agents/ingest_agent/` (Flask blueprint).
```

Подробное техническое описание конвейера, GraphQL-контрактов и acceptance criteria — в `tz.md`.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Run the ingestion pipeline against a local PDF/DOCX (Priority: P1)

A developer or researcher has a local PDF or DOCX file (article, report, presentation, patent, protocol, or reference). They run the Python ingestion pipeline against this file. The pipeline parses the document, extracts entities, relations, numeric values, and evidence, validates the extraction through Pydantic, deduplicates against existing graph entities through the shared `searchEntities` GraphQL operation, and persists the draft extraction through the shared `saveDocumentExtractionDraft` GraphQL operation. The developer receives a structured `ExtractionResult` containing summary, entities, relations, evidence, and warnings.

**Why this priority**: This is the entire MVP of v3 — a single ingestion run end-to-end. If this works, the pipeline is real; if it doesn't, nothing else matters.

**Independent Test**: Run the pipeline against a representative PDF and a representative DOCX from a `tests/fixtures/` directory. Verify the pipeline emits a valid `ExtractionResult`, calls `searchEntities` exactly once per significant entity candidate, and calls `saveDocumentExtractionDraft` exactly once with the structured payload. Verify the result is round-trippable through Pydantic.

**Acceptance Scenarios**:

1. **Given** a PDF fixture with known entities, **When** the pipeline runs, **Then** entities, relations, evidence, and numeric quotes are extracted and the result is persisted as a draft via GraphQL.
2. **Given** a DOCX fixture with tables, **When** the pipeline runs, **Then** tables are recognized as sections and their content becomes entities/relations/evidence, with `sectionTitle` populated.
3. **Given** a dedup candidate that matches an existing entity returned by `searchEntities`, **When** the pipeline builds the draft, **Then** the entity input carries `existingEntityId` pointing at that match.
4. **Given** a dedup candidate with no confident match, **When** the pipeline builds the draft, **Then** the entity input has no `existingEntityId` and remains a candidate for future creation.
5. **Given** the pipeline emits a draft, **When** the draft is saved through `saveDocumentExtractionDraft`, **Then** the backend-issued summary, counts, and preview are returned to the caller.

---

### User Story 2 - Surface extraction warnings instead of silent failures (Priority: P1)

The pipeline never silently drops questionable data. Every important parsing, extraction, validation, or persistence problem produces a structured warning attached to the draft. The Pyantic validation step runs before the GraphQL save and either keeps the questionable data with degraded confidence or blocks the draft as CRITICAL. Result quality is bounded by a min_confidence gate, not by silence.

**Why this priority**: Полнота и точность — приоритет первой версии (зафиксирован в интервью). Если спорные данные глотаются, граф портится тихо. Это второй столп вместе с P1.

**Independent Test**: Feed the pipeline a DOCX with a partially-readable table and a PDF with one OCR-incompatible page. Verify the resulting draft contains `TABLE_PARSE_WARNING` and `LOW_TEXT_PAGE_WARNING` warnings, and that the corresponding entities/relations still appear with lowered confidence rather than being dropped.

**Acceptance Scenarios**:

1. **Given** a section with low text density on a PDF page, **When** chunks are produced, **Then** a `LOW_TEXT_PAGE` warning appears in the draft payload.
2. **Given** a DOCX table parsed with partial cell coverage, **When** chunks are produced, **Then** a `TABLE_PARSE_WARNING` warning appears and the table's known cells still feed entities with evidence.
3. **Given** a numeric value where the unit is ambiguous, **When** the extractor emits it, **Then** the value is still emitted with its raw `quote`, an `AMBIGUOUS_UNIT` warning appears, and `confidence` is below the floating gate.
4. **Given** a CRITICAL issue that would corrupt downstream channels (e.g., broken graph references in relations), **When** validation runs, **Then** the draft is marked `CRITICAL` and the GraphQL save still completes with warnings attached.
5. **Given** backend stability codes (e.g., `DRAFT_SAVE_FAILED`), **When** the GraphQL save fails, **Then** the Python service retries only network/5xx errors, and `4xx`/validation errors are surfaced to the developer as a stable internal error code without leaking stack traces.

---

### User Story 3 - Bound the public API surface used by ingestion (Priority: P2)

The Python ingestion service uses only already-existing, hand-maintained GraphQL operations defined in `graphql_client.py`. New GraphQL operations are NOT generated by the LLM. New GraphQL operations are NOT introduced by ingestion as part of v3. Existing operations are wrapped as typed client methods; one place to update if a contract changes.

**Why this priority**: Stable contract is a hard project constraint. Without this, the ingestion feature leaks ad-hoc API surface into the Python service and breaks the “public API boundary” rule from migration ТЗ.

**Independent Test**: Static check that the Python ingestion code references only `searchEntities` and `saveDocumentExtractionDraft` from the shared GraphQL client and never imports `neo4j`, never writes Cypher, never includes Neo4j/PostgreSQL credentials.

**Acceptance Scenarios**:

1. **Given** the ingestion Python package, **When** static analysis runs, **Then** there is no direct import of `neo4j`, no SQL/Cypher string match, and no `NEO4J_*`/`DATABASE_URL` env-var usage.
2. **Given** the LLM extractor, **When** it is invoked, **Then** it receives only chunk text, ontology (EntityType/RelationType), and JSON schema — and never receives a GraphQL endpoint, token, or any backend credential.
3. **Given** a GraphQL contract change, **When** the shared `graphql_client.py` is updated, **Then** ingestion picks up the change without any other code edits.

---

### Edge Cases

- PDF pages with no extractable text layer (scans without OCR): how does the pipeline mark them?
- DOCX with embedded images or charts: what happens to that content?
- Identical labels in different types (`name collisions`): does dedup use `type` as a tiebreaker?
- Adversarial input: extremely large PDF (multi-hundred pages): graceful timeout / chunking limit?
- LLM JSON that fails validation twice (after one retry allowed): the Chunks become a `{status: error, errorCode: EXTRACTION_FAILED}` output rather than an unverified payload.
- graphql_client transport error vs GraphQL validation error vs 4xx/5xx: distinct handling paths?
- LLM provider unavailable: pipeline returns `LLM_UNAVAILABLE` and the draft save is skipped, but the parsed chunks are still returned?

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Python ingestion MUST accept a local PDF/DOCX file path and run the complete pipeline against it.
- **FR-002**: Python ingestion MUST parse PDF files page-by-page and DOCX files paragraph-by-paragraph with `headings` and `tables` extracted as separate sections.
- **FR-003**: Python ingestion MUST split parsed content into chunks carrying `page` (mandatory for PDF), `sectionTitle`, and `chunkIndex`.
- **FR-004**: Python ingestion MUST extract numeric values with their units via a regex pipeline and must carry the original `quote` for every numeric value.
- **FR-005**: Python ingestion MUST call the LLM only for structured JSON extraction, using the same LLM stack as the existing `apps/agents/agent/agent.py` (Anthropic SDK via `OPENAI_API_KEY` / `OPENAI_BASE_URL`, default model `claude-opus-4-8`). It MUST pass only the chunk text plus the ontology (`EntityType`, `RelationType`) plus the JSON schema, and MUST bind one retry if the first JSON fails validation.
- **FR-006**: Python ingestion MUST validate the extraction result through Pydantic before any GraphQL call. Validation must check that every entity has clientId/type/label/confidence/evidence, every relation has clientId/type/confidence/evidence and references valid IDs (clientId or existingEntityId), confidence is in [0,1], and numeric values carry raw quotes.
- **FR-007**: Python ingestion MUST call the existing shared GraphQL `searchEntities(query, types, limit)` operation for each significant entity candidate to find dedup matches.
- **FR-008**: Python ingestion MUST attach `existingEntityId` to entity inputs whose dedup candidate has a `score[0] >= DEDUP_MATCH_THRESHOLD` from `searchEntities`; default threshold is `0.7`, env-configurable via `DEDUP_MATCH_THRESHOLD`. If `score[1] >= DEDUP_MATCH_THRESHOLD - 0.1`, ingestion MUST emit a `DUPLICATE_CANDIDATES` warning. Otherwise the entity remains a candidate with no `existingEntityId`.
- **FR-009**: Python ingestion MUST build a single `SaveDocumentExtractionDraftInput` payload containing `document`, `entities`, `relations`, and `warnings`, and MUST call the existing shared GraphQL `saveDocumentExtractionDraft(input)` operation exactly once per successful run. The operation MUST run synchronously against the existing `apps/agents/shared/graphql/client.py`. If the backend currently raises `not implemented`, ingestion MUST degrade to dry-run mode (print/serialize the payload) and tag the result with status `draft_unavailable_backend_not_ready` and a `DRAFT_SAVE_NOT_IMPLEMENTED` warning.
- **FR-010**: Python ingestion MUST emit a structured `ExtractionResult` containing `summary`, `extractedEntityCount`, `extractedRelationCount`, `matchedEntityCount`, `newEntityCandidateCount`, and `warnings`, and return it to the caller.
- **FR-011**: Python ingestion MUST attach a `warnings` array to the draft payload for low-text pages, partial table parses, ambiguous units, missing evidence, and any CRITICAL issue; CRITICAL does NOT block the save, but the draft save status remains observable to the caller.
- **FR-012**: Python ingestion MUST map GraphQL error responses to stable internal error codes (`FILE_NOT_FOUND`, `UNSUPPORTED_DOCUMENT_TYPE`, `VALIDATION_FAILED`, `DRAFT_SAVE_FAILED`, `INTERNAL_ERROR`); MUST return a safe message to the developer; MUST NOT include stack traces.
- **FR-013**: Python ingestion MUST NOT import `neo4j`, MUST NOT contain SQL/Cypher strings, MUST NOT include Neo4j/PostgreSQL credentials, and MUST NOT generate new GraphQL operations at runtime.
- **FR-014**: Python ingestion MUST retry only network errors and HTTP 5xx responses; MUST NOT retry `4xx` or GraphQL validation errors.
- **FR-015**: Python ingestion MUST tokenize the existing shared `graphql_client.py`; it MUST NOT duplicate the GraphQL transport, the auth header handling, or the retry policy.

### Non-Functional Requirements

- **NFR-001**: Pipeline correctness takes priority over speed; the first version MAY be slower than a parallel batch run.
- **NFR-002**: All logs that reference identifiers or evidence MUST redact tokens or any GraphQL credential; only non-sensitive ids, counts, and operation names are logged.
- **NFR-003**: Each extraction run is reproducible by `(file_path, parserVersion, extractorVersion)`.

### Key Entities *(include if feature involves data)*

- **Document** (Python-side): the parsed PDF/DOCX as a hierarchical structure with pages/sections, from which chunks and entities are derived. Not persisted in v3.
- **Chunk**: an atomic slice of the document with `page`, `sectionTitle`, `chunkIndex`, and `text`. Carries the source locator needed for evidence.
- **ExtractedEntity**: candidate entity with `clientId`, `type`, `label`, optional `aliases`, `description`, `confidence`, `evidence`, optional `existingEntityId`, optional `attributes`. Boundary of an `EntityType` value.
- **ExtractedRelation**: candidate relation with `clientId`, `type`, `from*/to*` reference, `confidence`, `evidence`, optional `attributes`.
- **Evidence**: locator with `page`, `sectionTitle`, `chunkIndex`, `quote`, `locator`. Mandatory on every entity and relation.
- **Warning**: a structured note attached to the draft, with `code`, `message`, `severity` (`INFO|WARNING|CRITICAL`), optional `page`, `chunkIndex`.
- **ExtractionResult**: the Python-side aggregate object emitted by the pipeline; not the same as the persisted draft on the backend.
- **IngestionSession** *(deferred, future bucket)*: an audit/history entity in the backend. Mentioned for symmetry with orals but NOT implemented in v3.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of provided PDF fixtures and 100% of provided DOCX fixtures produce a valid `ExtractionResult` that round-trips through Pydantic validation.
- **SC-002**: Every emitted entity and every emitted relation in the result has a populated `evidence` object, including `quote` for any entity carrying a numeric parameter.
- **SC-003**: Every run that completes the pipeline produces exactly one successful `saveDocumentExtractionDraft` GraphQL call, and the returned summary/counts match the locally-computed counts.
- **SC-004**: For each significant entity candidate, exactly one `searchEntities` GraphQL call is observed (no duplicates, no skipped candidates).
- **SC-005**: Every ingestion-relevant CRITICAL parsing/extraction problem appears in `warnings`, never as silent data loss.
- **SC-006**: Static-check gates: zero `neo4j` imports, zero Cypher string matches, zero `NEO4J_*`/`DATABASE_URL` env-var usages in `apps/agents/agent/app/ingestion/`.
- **SC-007**: LLM-extractor calls receive only chunk text + ontology + schema; static-check confirms absence of `GRAPHQL_*` env-var references inside prompt-construction code.
- **SC-008**: When the backend's `saveDocumentExtractionDraft` mutation is not implemented, pipeline still completes: produces a valid `SaveDocumentExtractionDraftInput` payload, prints/serializes it, and emits status `draft_unavailable_backend_not_ready` plus `DRAFT_SAVE_NOT_IMPLEMENTED` warning. When the backend implements the mutation, pipeline calls it exactly once and returns the backend-reported summary.
- **SC-009**: Dedup applies `DEDUP_MATCH_THRESHOLD` (default 0.7) consistently: `existingEntityId` is set iff `score[0] >= threshold`; multi-candidate warnings appear iff `score[1] >= threshold - 0.1`; threshold changes via env without code change.

---

## Assumptions

- A local PDF or DOCX file is available for the run; the user supplies a `file_path` (test fixture or real file). True S3-backed `UploadedFile` + `downloadUrl` flow is future work.
- The shared `apps/agents/shared/graphql/client.py` exposes `searchEntities(...)` with the contract as in `tz.md` §"Используемые GraphQL operations". `saveDocumentExtractionDraft` is declared but currently raises `"not implemented in Bucket 1"` (backend mutation is not in `custom-queries.graphql` yet) — ingestion handles this via dry-run degradation.
- The Python ingestion service build-out already started: `apps/agents/ingest_agent/` has a Flask blueprint, `config.py`, `common_types.py`, `graphql_client.py`, `use_graphql_client_example.py`. v3 extends that scaffold without duplicating the GraphQL transport.
- The Python ingestion service runs alongside the existing Next.js web app that exposes `/api/graphql`, and can reach it via `GRAPHQL_ENDPOINT` (per `apps/agents/ingest_agent/config.py` and `apps/agents/shared/graphql/client.py`).
- The LLM provider is the Anthropic SDK (via `OPENAI_API_KEY` / `OPENAI_BASE_URL`, default model `claude-opus-4-8`). This matches the existing `apps/agents/agent/agent.py` config. The Ollama/lmstudio folders found on the host are NOT the production path.
- `EntityType` and `RelationType` enums are the project-wide 8 entity types and the 6 relation types defined in the migration model; ingestion does not propose new ontology members in v3.
- Persistence of `:IngestionSession`, `:ExtractionDraft` as Neo4j nodes is a separate future bucket. `UploadedFile` and `GraphChange` are already declared in schema but v3 does not write to them.
- The dedup threshold `DEDUP_MATCH_THRESHOLD = 0.7` is a reasonable default for `score ~= cosine similarity` (0–1 range). It may need tuning once a real sample of extracted entities is available.
