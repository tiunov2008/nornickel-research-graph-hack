# Contract: Temporary REST Wrappers

## Shared Rules

- Wrappers are temporary compatibility endpoints.
- Each wrapper calls one GraphQL operation.
- Wrappers may map request parameters and response shape for current clients.
- Wrappers must not contain Cypher, Neo4j driver access, database credentials, or business logic.
- Wrappers must have a removal path after frontend/tools move to GraphQL directly.

## Entity Search Wrapper

**Current route**: `GET /api/entities/search`

**Delegates to**: `searchEntities`

**Behavior**:

- Accept current query parameters used by the frontend/agent.
- Return current search result shape where needed for compatibility.
- Preserve `id`, `type`, `label`, and `description`.

## Entity Graph Wrapper

**Current route**: `GET /api/graph/entities/:type/:id`

**Delegates to**: `getEntityGraph`

**Behavior**:

- Accept current entity type/id route params.
- Return entity, relations, graph nodes/edges, sources, and highlights in the compatible shape.

## Experiment Find Wrapper

**Current route**: `GET /api/experiments/find`

**Delegates to**: `findExperiments`

**Behavior**:

- Accept current experiment filter query parameters.
- Return compatible experiment search results backed by migrated graph data.

## Removal Criteria

- Frontend graph/search code calls GraphQL operations or generated clients directly.
- Agent tools call GraphQL through the Python GraphQL client.
- No wrapper contains business logic needed by any active workflow.
