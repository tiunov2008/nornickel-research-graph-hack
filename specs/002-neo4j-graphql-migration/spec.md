# Feature Specification: Neo4j GraphQL Migration

**Feature Branch**: `002-neo4j-graphql-migration`

**Created**: 2026-07-03

**Status**: Draft

**Input**: User description: "Перевести проект на новую БД согласно `neo4j_graphql_migration_tz_v4.md`, подготовив Spec Kit артефакты и сохранив bucket-структуру."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explore the Migrated Research Graph (Priority: P1)

A researcher opens the application after migration and continues to explore the research graph with materials, processes, equipment, properties, experiments, publications, experts, and facilities. The user can select nodes, inspect entity details, see graph edges, and use highlights without noticing a loss of existing MVP behavior.

**Why this priority**: Graph exploration is the core product experience and the main regression boundary for the migration.

**Independent Test**: Start the migrated application with migrated or seeded data, open the graph, select Material and Experiment nodes, and verify details, relations, and highlights are preserved.

**Acceptance Scenarios**:

1. **Given** migrated graph data exists, **When** the user opens the application, **Then** the graph renders domain nodes and edges from the new graph-backed data source.
2. **Given** a Material, Process, Equipment, Property, Experiment, Publication, Expert, or Facility node is visible, **When** the user selects it, **Then** the entity details panel shows the correct identity, label, type, description, and directly related entities.
3. **Given** highlighted node or edge identifiers are returned for an answer or graph query, **When** the graph is rendered, **Then** the corresponding nodes and edges are highlighted using stable graph identifiers.

---

### User Story 2 - Search and Filter Research Entities (Priority: P1)

A researcher searches for entities and experiments using the current workflows. Search results continue to include identifiers, types, labels, descriptions, and enough context to focus the graph or inspect an entity.

**Why this priority**: Search is the fastest navigation path through the graph and validates that old user workflows still reach the migrated data.

**Independent Test**: Search for known migrated entities and experiments by text, material, process, effect value, year, and confidence boundaries; verify results match the migrated graph data.

**Acceptance Scenarios**:

1. **Given** matching entities exist, **When** the user searches by text, **Then** matching graph entities are returned with stable id, type, label, optional description, and relevance information.
2. **Given** experiment filters are supplied, **When** the user searches experiments, **Then** matching experiments are returned with their related materials, processes, properties, publications, experts, equipment, and facilities where present.
3. **Given** a search result points to a graph node, **When** the result is selected, **Then** the graph focuses or selects the same stable graph identity.

---

### User Story 3 - Ask the AI Assistant Against Migrated Data (Priority: P2)

A researcher asks the AI assistant questions about graph entities, experiments, comparisons, and relations. The assistant remains a separate service and returns Russian answers, sources, optional tables, and graph highlights grounded in migrated graph data.

**Why this priority**: The assistant is a primary product layer, but it must stay behind the public application API boundary and must not gain uncontrolled write access.

**Independent Test**: Ask the assistant the regression questions from the migration brief and verify answer text, sources, highlighted node ids, highlighted edge ids, and controlled errors behave as before.

**Acceptance Scenarios**:

1. **Given** the assistant is available, **When** the user asks for a known experiment, **Then** the assistant returns a grounded answer with sources and graph highlights.
2. **Given** the user asks to compare two experiments, **When** both experiments exist, **Then** the assistant returns comparison output and highlight identifiers for the relevant nodes and edges.
3. **Given** the assistant cannot reach graph data, **When** a question is submitted, **Then** the user receives a controlled error response and stale highlights are cleared.
4. **Given** the assistant is running, **When** it serves read tools, **Then** it does not create entities, create relationships, change ontology, or access the graph database directly.

---

### User Story 4 - Use Public Data Interfaces During Migration (Priority: P2)

A developer, frontend client, or agent tool can continue to read graph data through stable public interfaces while the old REST endpoints remain as temporary thin compatibility wrappers during migration.

**Why this priority**: The migration must avoid breaking existing clients while making the new graph contract the central backend boundary.

**Independent Test**: Call the current read endpoints and the new graph operations for search, entity graph, experiment search, comparison, and graphology payload; verify data comes from the migrated graph and response shapes support current clients.

**Acceptance Scenarios**:

1. **Given** current REST consumers still exist, **When** they call existing read endpoints, **Then** the endpoints return compatible responses by delegating to the new central graph contract.
2. **Given** a new client calls the central graph contract directly, **When** it requests graph data, **Then** it receives the canonical migrated data without relying on legacy persistence assumptions.
3. **Given** temporary wrappers are reviewed, **When** their implementation is inspected, **Then** they contain no graph query language, no database credentials, and no business logic beyond request/response mapping.

---

### User Story 5 - Manage Files, Publications, and Graph Change History (Priority: P3)

A researcher or operator can upload or migrate publication files without using the old relational database. File metadata, publication links, and meaningful graph changes remain queryable from the graph data model.

**Why this priority**: File metadata and graph history are needed for the complete migration, but they can follow the core graph and assistant read flows.

**Independent Test**: Upload or migrate a publication file, verify file metadata and publication relationships are recorded, and verify a meaningful graph change record exists.

**Acceptance Scenarios**:

1. **Given** a publication file is accepted, **When** it is stored, **Then** binary file storage and graph metadata are both available without the old relational database.
2. **Given** a file describes a publication, **When** metadata is created, **Then** the uploaded file is connected to the corresponding publication.
3. **Given** a significant migration or publication change occurs, **When** the change is recorded, **Then** graph change history identifies the affected entity, action, timestamp, and actor/source where available.

### Edge Cases

- If migrated relationships reference missing source or target entities, outward graph responses omit broken edges and migration reporting records the gaps.
- If two legacy records map to the same target entity, the migration records the conflict and preserves stable identifiers for current UI and assistant workflows.
- If relationship evidence is unavailable, relationship source/confidence fields remain nullable rather than fabricated.
- If graph data is temporarily unavailable, graph, search, assistant, and wrapper responses return controlled errors instead of leaking internal errors.
- If legacy REST wrappers are still present, new feature behavior must not be implemented inside them.
- If file metadata is present but the binary object is missing, publication metadata remains readable and the missing object is surfaced as a recoverable validation issue.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001 [B0]**: The migration MUST preserve the current MVP user workflows for graph exploration, entity search, entity details, experiment search, assistant answers, sources, and graph highlights.
- **FR-002 [B0]**: The system MUST treat the migration brief as the baseline migration specification unless later superseded by a newer approved Spec Kit artifact.
- **FR-003 [B0]**: The first migrated version MUST exclude PostgreSQL, Prisma, APOC, agent-created entities, agent-created relationships, agent ontology changes, and long-term compatibility expansion of legacy REST APIs.
- **FR-004 [B1]**: The application MUST start and serve graph-backed runtime behavior without requiring the old relational database or ORM generation.
- **FR-005 [B1]**: The application MUST expose health and configuration checks that make graph database connectivity observable during local operation.
- **FR-006 [B2]**: The web application MUST provide one central graph API contract that becomes the primary backend boundary for graph data reads and writes.
- **FR-007 [B2]**: Graph API errors MUST be logged and returned as controlled client responses without exposing raw credentials or low-level internal details.
- **FR-008 [B3]**: The graph domain MUST represent Material, Process, Equipment, Property, Experiment, Publication, Expert, Facility, UploadedFile, and GraphChange entities.
- **FR-009 [B3]**: The graph domain MUST represent the approved relationship types: uses material, operates at condition, produces output, described in, validated by, contradicts, and affected entity.
- **FR-010 [B3]**: Relationships MUST support evidence metadata including confidence and source locator/text/page when available.
- **FR-011 [B3]**: The migrated graph model MUST avoid one-to-one copying of old relational tables when the approved graph entity model provides a clearer domain representation.
- **FR-012 [B4]**: Existing data MUST be migrated or reseeded into the new graph model with stable identifiers preserved where current graph selection, highlighting, APIs, or agent tools depend on them.
- **FR-013 [B4]**: The migration MUST produce a validation report with node counts, relationship counts, skipped records, conflicts, and broken references.
- **FR-014 [B5]**: The system MUST support graph operations for entity search, experiment search, entity graph retrieval, experiment comparison, graphology payloads, highlights, and sources.
- **FR-015 [B5]**: Graph responses MUST preserve stable node identifiers and edge identifiers for UI selection and assistant highlighting.
- **FR-016 [B6]**: Existing REST read endpoints MAY remain temporarily only as thin wrappers over the central graph contract.
- **FR-017 [B6]**: Temporary wrappers MUST NOT contain database credentials, direct graph queries, or business logic beyond request and response mapping.
- **FR-018 [B7]**: The AI assistant MUST remain a separate Python service reached by the web application or tool calls through the public graph API boundary.
- **FR-019 [B7]**: The AI assistant MUST NOT receive graph database credentials or direct database access in the first migrated version.
- **FR-020 [B7]**: The AI assistant MUST retain answer status, answer text, highlighted node ids, highlighted edge ids, sources, and optional table response behavior.
- **FR-021 [B8]**: The frontend graph visualization MUST consume the migrated graph payload and render nodes, edges, selection, entity details, and highlights without depending on old relational response assumptions.
- **FR-022 [B9]**: Publication files MUST be stored outside the graph while file metadata and publication relationships are stored in the graph model.
- **FR-023 [B9]**: Significant graph mutations and migration-created changes MUST be represented as graph change history records.
- **FR-024 [B10]**: After migration validation passes, runtime code, environment examples, Docker configuration, and documentation MUST no longer require PostgreSQL or Prisma.
- **FR-025 [B10]**: Legacy wrappers MUST either be removed after clients use the central graph contract directly or have explicit follow-up tasks proving they are temporary.

### Key Entities *(include if feature involves data)*

- **Material**: A research material with name, description, composition, and category; can be used by experiments and processes.
- **Process**: A research or operating process/condition with type, temperature, pressure, duration, and medium; can be connected to experiments, materials, and facilities.
- **Equipment**: Equipment used in research workflows with type, manufacturer, description, and facility relation.
- **Property**: A measured or produced property with value, unit, and property type.
- **Experiment**: A research experiment with label/title, result, conclusion, before/after values, effect metadata, status, year, confidence, and links to materials, processes, outputs, publications, experts, and contradictory experiments.
- **Publication**: A publication or source record with title, authors, year, DOI/URL, source type, and optional file metadata.
- **Expert**: A person or organization role that can validate experiments or publications.
- **Facility**: A lab, production site, or research facility with name, location, type, and description.
- **UploadedFile**: Metadata for a stored publication or source file, connected to publication records.
- **GraphChange**: A meaningful graph history record that identifies the action, affected entity, actor/source, timestamp, and optional details.
- **Evidence Relationship**: A graph edge with type, stable identity, confidence, source text/page/locator, timestamps, and creator metadata where known.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 15 regression scenarios from the migration brief pass against migrated graph-backed data.
- **SC-002**: A user can load the local application, search for a known migrated entity, select it, and inspect its graph details in one workflow without using the old relational runtime.
- **SC-003**: A user can ask the assistant a known graph question and receive a non-placeholder answer with sources plus highlight node and edge arrays.
- **SC-004**: Entity search, experiment search, entity graph retrieval, experiment comparison, and graphology payload validation each succeed for at least one known migrated data example.
- **SC-005**: Migration validation reports node counts, relationship counts, skipped records, conflicts, and broken references before PostgreSQL/Prisma removal is accepted.
- **SC-006**: Runtime startup, documented local run flow, and environment examples work without PostgreSQL/Prisma requirements after final removal.

## Assumptions

- The existing baseline spec `001-current-mvp-baseline` remains the behavioral regression reference for old MVP behavior.
- The migration is tracked as one feature with bucket-tagged requirements, plan sections, and tasks rather than one independent feature per bucket.
- The first migrated version prioritizes behavior preservation and clean graph architecture over adding new research workflows.
- Temporary REST wrappers are allowed only to avoid breaking current frontend, chat, and agent consumers during the migration.
- Relationship type names exposed to users can be human-readable even if physical storage uses implementation-specific naming conventions.
- The constitution will need a follow-up amendment because it currently names PostgreSQL-backed APIs as the data-grounding source.
