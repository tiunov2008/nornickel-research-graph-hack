# Contract: GraphQL Operations

## Shared Rules

- GraphQL is the canonical graph data contract.
- All responses that can drive graph selection or highlighting must include stable node and edge identifiers.
- Errors must be controlled and must not expose credentials or raw internal stack traces.
- Relationship evidence is returned when available and omitted or null when unavailable.

## `searchEntities`

**Purpose**: Search across migrated graph entity types.

**Input**:

```graphql
query SearchEntities($query: String!, $types: [EntityType!], $limit: Int)
```

**Output fields**:

- `id`
- `type`
- `label`
- `description`
- `score`

## `findExperiments`

**Purpose**: Search experiments by graph filters.

**Filters**:

- `material`, `materialId`
- `process`, `processId`
- `equipment`, `equipmentId`
- `property`, `propertyId`
- `publication`, `publicationId`
- `expert`, `expertId`
- `facility`, `facilityId`
- `effectMin`, `effectMax`
- `yearFrom`, `yearTo`
- `confidenceMin`
- `limit`

**Output**: Matching experiments plus requested related entity context and source metadata.

## `getEntityGraph`

**Purpose**: Return entity-centered graph data for visualization and details.

**Input**:

```graphql
query GetEntityGraph($type: EntityType!, $id: ID!, $depth: Int = 1)
```

**Output fields**:

- `entity`
- `nodes`
- `edges`
- `highlightedNodeIds`
- `highlightedEdgeIds`
- `sources`

## `compareExperiments`

**Purpose**: Compare two experiments and return graph-backed comparison context.

**Output fields**:

- `experimentA`
- `experimentB`
- `commonFields`
- `differences`
- `effectDelta`
- `nodes`
- `edges`
- `highlightedNodeIds`
- `highlightedEdgeIds`
- `sources`

## `getGraphologySubgraph`

**Purpose**: Return frontend-friendly graphology payload.

**Output shape**:

```ts
type GraphologyPayload = {
  nodes: Array<{
    key: string;
    attributes: {
      id: string;
      type: string;
      label: string;
      description?: string;
      highlighted?: boolean;
      [key: string]: unknown;
    };
  }>;
  edges: Array<{
    key: string;
    source: string;
    target: string;
    attributes: {
      id: string;
      type: string;
      label: string;
      confidence?: number;
      highlighted?: boolean;
      [key: string]: unknown;
    };
  }>;
};
```
