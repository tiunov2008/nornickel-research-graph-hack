# Feature Specification: Current MVP Baseline

**Feature Branch**: `001-current-mvp-baseline`

**Created**: 2026-07-02

**Status**: Baseline

**Input**: User description: "Create Spec Kit artifacts from the implemented state only."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explore the Research Graph (Priority: P1)

A researcher opens the application and sees the current research graph with materials, experiments, regimes, properties, labs, and equipment. The user can switch graph layout mode, select nodes, inspect entity details, and reset the graph selection.

**Why this priority**: This is the core MVP experience and the main entry point for all other workflows.

**Independent Test**: Load the application with seeded data and verify the graph renders with nodes and edges, node selection opens details, and layout mode changes redraw the graph.

**Acceptance Scenarios**:

1. **Given** graph data exists, **When** the user opens the application, **Then** the graph is loaded from the graph API and rendered interactively.
2. **Given** a graph node is visible, **When** the user selects it, **Then** the UI records the selected node and displays its details panel.
3. **Given** the user changes layout mode, **When** the graph reloads, **Then** the same domain graph is displayed with the selected layout algorithm.

---

### User Story 2 - Search Graph Entities (Priority: P1)

A researcher searches for graph entities by text, receives matching materials, experiments, regimes, properties, labs, or equipment, and can select a result to focus the corresponding graph node.

**Why this priority**: Search is the fastest way to navigate a dense graph and validate that graph data is reachable through the public API.

**Independent Test**: Search for a known seeded entity, select it from results, and verify that the corresponding graph node becomes selected.

**Acceptance Scenarios**:

1. **Given** matching entities exist, **When** the user searches by name or description, **Then** matching entities are returned with type, id, label, and optional description.
2. **Given** multiple searches are submitted quickly, **When** an older request finishes after a newer one, **Then** stale results do not replace the latest search results.
3. **Given** a search result is selected, **When** the matching graph node exists in the loaded graph, **Then** the graph selection moves to that node.

---

### User Story 3 - Ask the AI Assistant About Graph Data (Priority: P2)

A researcher asks the right-side AI assistant questions about graph entities, experiments, comparisons, or paths. The assistant calls the Python agent through the web proxy, returns a Russian answer, optional comparison table, and optional graph highlights.

**Why this priority**: Assistant answers provide a natural-language layer over the same graph data while preserving graph highlights as the visual output.

**Independent Test**: Ask a known question that the seeded graph can answer and verify that the chat displays the answer and the returned graph node or edge ids are highlighted.

**Acceptance Scenarios**:

1. **Given** the agent is available, **When** the user submits a question, **Then** the chat displays the agent answer and applies highlight ids for `answer` responses.
2. **Given** the agent response contains a table, **When** the message is rendered, **Then** the table is shown below the answer text inside the chat message.
3. **Given** the agent returns `no_data`, `clarification`, or `error`, **When** the UI receives the response, **Then** stale graph highlights are cleared.
4. **Given** the agent is slow or unavailable, **When** the proxy reaches its timeout or connection fails, **Then** the UI receives a controlled error response instead of hanging indefinitely.

---

### User Story 4 - Inspect Graph Data Through APIs (Priority: P2)

A developer or agent tool can read graph data, search entities, fetch full entity context, fetch related entities, and find experiments by graph entity filters through web API endpoints.

**Why this priority**: The agent and UI depend on stable read APIs to remain data-grounded.

**Independent Test**: Call the read endpoints against seeded data and verify response shapes contain graph identifiers, entity data, and filtered experiment results without timestamp fields in entity payloads where stripped by the API.

**Acceptance Scenarios**:

1. **Given** graph data exists, **When** `/api/graph` is requested, **Then** the response contains graph nodes using `type:id` ids and edges using relation ids.
2. **Given** an entity type and id exist, **When** full graph entity data is requested, **Then** the response includes the entity, graph node id, direct relations, and normalized related graph entities.
3. **Given** experiment filter parameters are supplied, **When** experiments are searched, **Then** matching experiments and their related material, regime, property, lab, equipment, and source metadata are returned.

### Edge Cases

- If graph relations reference missing source or target entities, graph and relation read APIs omit those broken relations from outward responses.
- If the assistant returns text around a JSON object, the agent normalizer extracts the first valid assistant response object before returning to the web proxy.
- If the assistant returns no JSON object, the agent returns a controlled error object.
- If an unsupported entity type is requested, entity APIs return a bad request response.
- If an entity id is not found, entity APIs return a not found response.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST render the research graph from persisted graph data using stable graph node and edge identifiers.
- **FR-002**: The system MUST support graph layout modes for force-directed and clustered graph display.
- **FR-003**: Users MUST be able to search graph entities and select returned entities in the graph.
- **FR-004**: Users MUST be able to inspect selected graph node details in the UI.
- **FR-005**: Users MUST be able to ask the assistant questions from the right-side chat panel.
- **FR-006**: The assistant response MUST include a status, answer text, highlight node ids, highlight edge ids, sources, and optional table data.
- **FR-007**: The UI MUST apply assistant highlights only for successful answer responses and clear stale highlights for non-answer responses.
- **FR-008**: The web proxy MUST enforce a request timeout when calling the Python agent and return a controlled error on timeout or unavailable agent.
- **FR-009**: The Python agent MUST use graph tools that call the web application's public read APIs rather than accessing the database directly.
- **FR-010**: The Python agent MUST log request, LLM, tool, normalization, and error events as JSON Lines with a request id.
- **FR-011**: The database model MUST represent materials, experiments, regimes, properties, labs, equipment, sources, and typed relations between graph entities.
- **FR-012**: The system MUST provide deterministic seed data for local development and demo validation.

### Key Entities

- **Material**: A research material that can be connected to experiments.
- **Experiment**: A research experiment with title, result, before/after values, effect metadata, conclusion, and optional links to material, regime, property, lab, equipment, and source.
- **Regime**: A processing or experimental regime with optional temperature, pressure, duration, atmosphere, and description.
- **Property**: A measured property with optional unit and description.
- **Lab**: A laboratory or site with optional location and description.
- **Equipment**: Equipment used in experiments with optional model and description.
- **Source**: Bibliographic or metadata source attached to experiments.
- **Relation**: A typed graph edge between graph entities, using source and target entity type/id plus a relation type.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can load the local application and see graph data without manual data entry after database seed completes.
- **SC-002**: A user can find a known seeded entity through search and select it in the graph in one workflow.
- **SC-003**: A user can ask the assistant a known graph question and receive a non-placeholder response with graph highlight arrays.
- **SC-004**: A developer can verify the graph, entity search, entity details, related entities, experiment search, and assistant proxy endpoints through manual HTTP calls.
- **SC-005**: Agent logs for a single assistant request can be correlated by one request id from request start through tool calls and request finish.

## Assumptions

- This baseline records only behavior already present in the repository at the time of creation.
- The application is intended for local MVP/demo use with trusted local services.
- The Python agent runs as a separate local or Dockerized service and is reached by the web application through `AGENT_BASE_URL`.
- The graph data source for the web application is PostgreSQL through the existing Prisma schema and seed workflow.
