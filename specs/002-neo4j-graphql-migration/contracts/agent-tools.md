# Contract: Python Agent Tools

## Shared Rules

- The agent remains a separate Python service.
- The agent receives `GRAPHQL_ENDPOINT`.
- The agent must not receive `NEO4J_URI`, `NEO4J_USER`, `NEO4J_PASSWORD`, or direct graph database credentials.
- Agent tools are read-only in v1.
- Tool errors are normalized before returning to the user-facing chat.

## `search_entities`

**Delegates to**: `searchEntities`

**Purpose**: Find graph entities by text and optional type filters.

**Returns**: Entity ids, types, labels, descriptions, and scores.

## `find_experiments`

**Delegates to**: `findExperiments`

**Purpose**: Find experiments by material, process, equipment, property, publication, expert, facility, year, effect, or confidence filters.

**Returns**: Matching experiments and related source context.

## `get_entity_graph`

**Delegates to**: `getEntityGraph`

**Purpose**: Retrieve entity-centered context for assistant answers and highlights.

**Returns**: Entity, graph nodes, graph edges, highlighted ids, and sources.

## `compare_experiments`

**Delegates to**: `compareExperiments`

**Purpose**: Compare two experiments for user questions.

**Returns**: Common fields, differences, effect delta, graph context, highlighted ids, and sources.

## `get_graphology_subgraph`

**Delegates to**: `getGraphologySubgraph`

**Purpose**: Retrieve frontend-friendly graph context when a tool response needs graph highlighting.

**Returns**: Graphology nodes and edges with attributes.
