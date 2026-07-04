# Quickstart: Validate Neo4j GraphQL Migration

## Prerequisites

- Local dependencies installed with the repository package manager.
- Neo4j and the web app configured with the new graph environment variables.
- Python agent configured with only the public graph endpoint, not Neo4j credentials.
- Migrated or seeded graph data available.

## Validation Flow

### 1. Start local services

Run the repository local stack with the migrated configuration. Confirm:

- Web app starts.
- Neo4j healthcheck passes.
- Agent starts separately.
- No runtime startup step requires Prisma generation.

### 2. Validate graph API

Run graph API checks for:

- entity search by known material or experiment text;
- experiment search by material;
- experiment search by process;
- experiment search where `effectValue > 10`;
- entity graph for a Material;
- entity graph for an Experiment;
- experiment comparison for experiment 01 and 02;
- graphology payload for a known subgraph.

Expected result: each response is graph-backed, includes stable ids, and returns controlled errors for missing entities.

### 3. Validate temporary wrappers

Call the existing read endpoints that the current frontend or agent still uses:

- entity search endpoint;
- entity graph endpoint;
- experiment find endpoint;
- assistant proxy endpoint.

Expected result: wrappers return compatible payloads and delegate to the central graph contract.

### 4. Validate frontend graph

Open the application and verify:

- graph renders nodes and edges from `/api/graphql` (`getGraphologyOverview`), not from `/api/graph`;
- selecting Material, Process, Equipment, Property, Experiment, Publication, Expert, or Facility nodes opens the entity drawer with the canonical type label;
- searching from the graph page calls `searchEntities` through `/api/graphql` and selecting a result loads `getGraphologySubgraph` for that entity;
- graph layout modes still work if present in the baseline UI;
- highlighted node ids and edge ids are visually applied; both `Material:<id>` and `material:<id>` node id formats normalize to the same graph node;
- graph node and edge types match the migrated domain model: `Material`, `Process`, `Equipment`, `Property`, `Experiment`, `Publication`, `Expert`, `Facility` and `uses_material`, `operates_at_condition`, `produces_output`, `described_in`, `validated_by`, `contradicts`.

Regression commands:

```powershell
pnpm --filter web test:graphology
pnpm --filter web lint
pnpm --filter web build
```

### 5. Validate agent

Ask the assistant:

1. "Найди эксперимент 01."
2. "Сравни эксперимент 01 и 02."
3. "Найди эксперименты с конкретным process."
4. "Найди эксперименты с конкретным material."
5. "Получи связанные Publication для Experiment."

Expected result: Russian answer text is returned with sources and graph highlights where data exists. The agent has no Neo4j credentials and no write tools.

### 6. Validate files and publications

Upload or migrate a publication file and confirm:

- binary object is stored in S3-compatible storage;
- UploadedFile metadata exists in the graph;
- Publication metadata exists in the graph;
- UploadedFile is related to Publication;
- GraphChange is created for meaningful publication-from-file mutation.

### 7. Validate final PostgreSQL/Prisma removal

After Bucket 10 only:

- Start the project without PostgreSQL service.
- Confirm runtime code does not import Prisma client.
- Confirm `.env.example` and README no longer require `DATABASE_URL`.
- Re-run graph, search, assistant, graphology, and wrapper/removal checks.

Expected result: all core regression scenarios pass without PostgreSQL/Prisma runtime dependencies.
