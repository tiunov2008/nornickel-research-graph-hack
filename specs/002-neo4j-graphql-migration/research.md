# Research: Neo4j GraphQL Migration

## Decision: One Spec Kit feature with bucket traceability

**Rationale**: The migration is one coherent architectural change with strongly ordered dependencies. Splitting each bucket into a separate feature would make the central graph contract, migration data model, and PostgreSQL removal harder to validate as one release.

**Alternatives considered**: One feature per bucket; rejected because it would duplicate shared decisions and weaken end-to-end regression tracking. Umbrella spec with bucket child specs; rejected as heavier than needed for the current repository.

## Decision: Amend constitution from PostgreSQL-backed to graph-backed grounding

**Rationale**: The previous constitution correctly required all assistant-visible facts to come from public APIs, but it named PostgreSQL-backed graph APIs as the source. Bucket 0 updates the wording to graph-backed public APIs so the same governance rule remains valid after Neo4j replaces PostgreSQL.

**Alternatives considered**: Leave the constitution unchanged; rejected because the Neo4j migration would appear to violate the data-grounding principle. Remove the grounding principle; rejected because assistant answers must remain data-grounded.

## Decision: GraphQL is the central backend contract

**Rationale**: The approved brief states that all current and future graph data access should converge on one graph contract. Temporary REST wrappers exist only for compatibility and must delegate to this contract.

**Alternatives considered**: Keep REST as primary API; rejected because it would preserve the old architecture and encourage business logic in wrappers. Direct Neo4j calls from frontend/agent; rejected because it violates the public API boundary.

## Decision: Pin compatible Neo4j and GraphQL package versions

**Rationale**: As of the compatibility check on 2026-07-03, the local runtime is Node.js 24.14.1 and PNPM 11.9.0. Use `neo4j-driver@6.2.0`, `@neo4j/graphql@7.5.4`, `graphql-yoga@5.21.2`, and `graphql@16.14.2`. `@neo4j/graphql@7.5.4` requires Node `>=20`, `graphql@^16.0.0`, and `neo4j-driver@^5.8.0 || ^6.0.0`; `graphql-yoga@5.21.2` supports Node `>=18` and `graphql@^15.2.0 || ^16.0.0`. Do not install `graphql@17` for this migration because it does not satisfy those peer ranges.

**Alternatives considered**: Use floating latest versions; rejected because `graphql@17.0.1` is latest but incompatible with the selected Neo4j GraphQL/Yoga peer ranges. Use Neo4j GraphQL v5 LTS; rejected because the brief targets a fresh migration and current v7 is compatible with the local Node runtime.

## Decision: Pin Neo4j Docker image to 5.26.28 Community

**Rationale**: Docker Hub shows `neo4j:5.26.28-community` as the current concrete community tag behind the July 2026 image refresh. Pinning the patch tag avoids the risk of `latest` or `community` changing unexpectedly between migrations.

**Alternatives considered**: Use `neo4j:latest` or `neo4j:community`; rejected because mutable tags make local validation less reproducible.

## Decision: Neo4j is the only runtime graph/service metadata store

**Rationale**: The migration goal is complete runtime removal of PostgreSQL and Prisma. Neo4j stores domain entities, relationships, relationship evidence, file metadata, and graph change records.

**Alternatives considered**: Hybrid PostgreSQL plus Neo4j; rejected for v1 because the brief explicitly requires Neo4j-only runtime. APOC-based migration/query helpers; rejected because APOC is explicitly out of scope.

## Decision: Preserve stable graph identity

**Rationale**: UI selection, search focusing, entity details, assistant highlights, and old regression scenarios depend on stable node and edge identifiers.

**Alternatives considered**: Generate new opaque identifiers for all migrated data; rejected because it would break highlight and selection continuity unless every consumer changed at once.

## Decision: Agent remains a separate read-only Python service

**Rationale**: The brief fixes the agent as a separate Python service. It reads through tool functions over the public graph API and does not receive Neo4j credentials or write tools in v1.

**Alternatives considered**: Move agent into Next.js/backend; rejected because it changes deployment and boundary assumptions. Give agent direct Neo4j access; rejected for safety and consistency.

## Decision: One shared evidence property model for relationships

**Rationale**: All approved domain relationships need confidence/source metadata, but separate property models per relationship type would add complexity before real divergence appears.

**Alternatives considered**: No relationship properties; rejected because confidence/source-level evidence is required. Per-relationship property types; deferred until domain needs justify it.

## Decision: S3-compatible binary storage with graph metadata

**Rationale**: Binary files do not belong in Neo4j. The graph stores UploadedFile and Publication metadata plus relationships; S3-compatible storage holds file bytes.

**Alternatives considered**: Keep files in PostgreSQL; rejected by Neo4j-only runtime requirement. Store binaries in Neo4j; rejected because it would bloat the graph and complicate graph queries.
