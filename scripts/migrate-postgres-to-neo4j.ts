import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type GraphEdgeType, type GraphNodeType } from "@prisma/client";
import neo4j, { type Driver, type ManagedTransaction, type Session } from "neo4j-driver";

const databaseUrl = process.env.DATABASE_URL;
const neo4jUri = process.env.NEO4J_URI ?? "bolt://localhost:7687";
const neo4jUser = process.env.NEO4J_USER ?? "neo4j";
const neo4jPassword = process.env.NEO4J_PASSWORD ?? "nornickel";

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not configured");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

type MigrationStats = {
  nodes: Record<string, number>;
  relationships: Record<string, number>;
  skippedRelations: Array<{
    id: string;
    type: string;
    reason: string;
  }>;
};

type LegacyNodeType = GraphNodeType;

type Neo4jNodeRef = {
  label: string;
  id: string;
};

const stats: MigrationStats = {
  nodes: {},
  relationships: {},
  skippedRelations: [],
};

function countNode(label: string) {
  stats.nodes[label] = (stats.nodes[label] ?? 0) + 1;
}

function countRelationship(type: string) {
  stats.relationships[type] = (stats.relationships[type] ?? 0) + 1;
}

function toIso(value: Date | null | undefined) {
  return value?.toISOString() ?? null;
}

function legacyNodeRef(type: LegacyNodeType, id: string): Neo4jNodeRef {
  switch (type) {
    case "material":
      return { label: "Material", id };
    case "experiment":
      return { label: "Experiment", id };
    case "regime":
      return { label: "Process", id };
    case "property":
      return { label: "Property", id };
    case "lab":
      return { label: "Facility", id };
    case "equipment":
      return { label: "Equipment", id };
  }
}

function relationMapping(type: GraphEdgeType) {
  switch (type) {
    case "material_to_experiment":
      return {
        relationshipType: "USES_MATERIAL",
        direction: "reverse" as const,
      };
    case "experiment_to_regime":
      return {
        relationshipType: "OPERATES_AT_CONDITION",
        direction: "forward" as const,
      };
    case "experiment_to_property":
      return {
        relationshipType: "PRODUCES_OUTPUT",
        direction: "forward" as const,
      };
    case "experiment_to_lab":
      return {
        relationshipType: "OPERATES_AT_CONDITION",
        direction: "forward" as const,
      };
    case "experiment_to_equipment":
      return {
        relationshipType: "OPERATES_AT_CONDITION",
        direction: "reverse" as const,
      };
  }
}

async function nodeExists(tx: ManagedTransaction, ref: Neo4jNodeRef) {
  const result = await tx.run(
    `MATCH (n:${ref.label} {id: $id}) RETURN count(n) AS count`,
    { id: ref.id },
  );

  return result.records[0].get("count").toNumber() > 0;
}

async function runWrite(session: Session, query: string, params: Record<string, unknown>) {
  await session.executeWrite((tx) => tx.run(query, params));
}

async function migrateNodes(session: Session) {
  const [
    materials,
    regimes,
    properties,
    labs,
    equipment,
    sources,
    experiments,
  ] = await Promise.all([
    prisma.material.findMany(),
    prisma.regime.findMany(),
    prisma.property.findMany(),
    prisma.lab.findMany(),
    prisma.equipment.findMany(),
    prisma.source.findMany(),
    prisma.experiment.findMany({ include: { source: true } }),
  ]);

  for (const item of materials) {
    await runWrite(
      session,
      `
      MERGE (n:Material {id: $id})
      SET n.name = $name,
          n.description = $description,
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        name: item.name,
        description: item.description,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Material");
  }

  for (const item of regimes) {
    await runWrite(
      session,
      `
      MERGE (n:Process {id: $id})
      SET n.name = $name,
          n.description = $description,
          n.processType = "legacy_regime",
          n.temperature = $temperature,
          n.pressure = $pressure,
          n.duration = $duration,
          n.medium = $medium,
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        name: item.name,
        description: item.description,
        temperature: item.temperature,
        pressure: item.pressure,
        duration: item.duration,
        medium: item.atmosphere,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Process");
  }

  for (const item of properties) {
    await runWrite(
      session,
      `
      MERGE (n:Property {id: $id})
      SET n.name = $name,
          n.description = $description,
          n.unit = $unit,
          n.propertyType = "legacy_property",
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        name: item.name,
        description: item.description,
        unit: item.unit,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Property");
  }

  for (const item of labs) {
    await runWrite(
      session,
      `
      MERGE (n:Facility {id: $id})
      SET n.name = $name,
          n.description = $description,
          n.location = $location,
          n.facilityType = "legacy_lab",
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        name: item.name,
        description: item.description,
        location: item.location,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Facility");
  }

  for (const item of equipment) {
    await runWrite(
      session,
      `
      MERGE (n:Equipment {id: $id})
      SET n.name = $name,
          n.description = $description,
          n.equipmentType = $equipmentType,
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        name: item.name,
        description: item.description,
        equipmentType: item.model,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Equipment");
  }

  for (const item of sources) {
    await runWrite(
      session,
      `
      MERGE (n:Publication {id: $id})
      SET n.title = $title,
          n.authors = $authors,
          n.year = $year,
          n.doi = $doi,
          n.url = $url,
          n.sourceType = "legacy_source",
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        title: item.title,
        authors: item.authors ? [item.authors] : [],
        year: item.year,
        doi: item.doi,
        url: item.url,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Publication");
  }

  for (const item of experiments) {
    await runWrite(
      session,
      `
      MERGE (n:Experiment {id: $id})
      SET n.label = $label,
          n.title = $title,
          n.result = $result,
          n.conclusion = $conclusion,
          n.valueBefore = $valueBefore,
          n.valueAfter = $valueAfter,
          n.effectValue = $effectValue,
          n.effectDescription = $effectDescription,
          n.unit = $unit,
          n.year = $year,
          n.status = "migrated",
          n.createdAt = datetime($createdAt),
          n.updatedAt = datetime($updatedAt)
      `,
      {
        id: item.id,
        label: item.title,
        title: item.title,
        result: item.result,
        conclusion: item.conclusion,
        valueBefore: item.valueBefore,
        valueAfter: item.valueAfter,
        effectValue: item.effectValue,
        effectDescription: item.effectDescription,
        unit: item.unit,
        year: item.source?.year ?? null,
        createdAt: toIso(item.createdAt),
        updatedAt: toIso(item.updatedAt),
      },
    );
    countNode("Experiment");
  }
}

async function createRelationship(
  session: Session,
  relationshipType: string,
  from: Neo4jNodeRef,
  to: Neo4jNodeRef,
  properties: Record<string, unknown>,
) {
  await runWrite(
    session,
    `
    MATCH (from:${from.label} {id: $fromId})
    MATCH (to:${to.label} {id: $toId})
    MERGE (from)-[r:${relationshipType} {id: $id}]->(to)
    SET r.confidence = $confidence,
        r.sourceText = $sourceText,
        r.sourcePage = $sourcePage,
        r.sourceLocator = $sourceLocator,
        r.createdAt = datetime($createdAt),
        r.updatedAt = datetime($updatedAt),
        r.createdBy = $createdBy
    `,
    {
      ...properties,
      fromId: from.id,
      toId: to.id,
    },
  );
  countRelationship(relationshipType);
}

async function migrateLegacyRelations(session: Session) {
  const relations = await prisma.relation.findMany();

  for (const relation of relations) {
    const mapping = relationMapping(relation.type);
    const source = legacyNodeRef(relation.sourceType, relation.sourceId);
    const target = legacyNodeRef(relation.targetType, relation.targetId);
    const from = mapping.direction === "forward" ? source : target;
    const to = mapping.direction === "forward" ? target : source;

    const canCreate = await session.executeRead(async (tx) => {
      const [fromExists, toExists] = await Promise.all([
        nodeExists(tx, from),
        nodeExists(tx, to),
      ]);
      return fromExists && toExists;
    });

    if (!canCreate) {
      stats.skippedRelations.push({
        id: relation.id,
        type: relation.type,
        reason: "source_or_target_missing",
      });
      continue;
    }

    await createRelationship(session, mapping.relationshipType, from, to, {
      id: relation.id,
      confidence: null,
      sourceText:
        relation.type === "experiment_to_lab"
          ? "Legacy experiment_to_lab migrated as Experiment -> Facility"
          : null,
      sourcePage: null,
      sourceLocator: `legacy:Relation:${relation.id}`,
      createdAt: toIso(relation.createdAt),
      updatedAt: toIso(relation.updatedAt),
      createdBy: "postgres-migration",
    });
  }
}

async function migrateExperimentForeignKeys(session: Session) {
  const experiments = await prisma.experiment.findMany();

  for (const experiment of experiments) {
    const createdAt = toIso(experiment.createdAt);
    const updatedAt = toIso(experiment.updatedAt);

    if (experiment.sourceId) {
      await createRelationship(
        session,
        "DESCRIBED_IN",
        { label: "Experiment", id: experiment.id },
        { label: "Publication", id: experiment.sourceId },
        {
          id: `legacy:${experiment.id}:DESCRIBED_IN:${experiment.sourceId}`,
          confidence: null,
          sourceText: null,
          sourcePage: null,
          sourceLocator: `legacy:Experiment.sourceId:${experiment.id}`,
          createdAt,
          updatedAt,
          createdBy: "postgres-migration",
        },
      );
    }
  }
}

async function createMigrationChange(session: Session) {
  const changeId = `migration:${new Date().toISOString()}`;

  await runWrite(
    session,
    `
    MERGE (change:GraphChange {id: $id})
    SET change.action = "postgres_to_neo4j_migration",
        change.summary = "Migrated PostgreSQL MVP data into Neo4j graph model",
        change.details = $details,
        change.createdAt = datetime($createdAt),
        change.createdBy = "scripts/migrate-postgres-to-neo4j.ts",
        change.source = "postgres"
    `,
    {
      id: changeId,
      details: JSON.stringify(stats),
      createdAt: new Date().toISOString(),
    },
  );
  countNode("GraphChange");

  const targetLabels = [
    "Material",
    "Process",
    "Equipment",
    "Property",
    "Experiment",
    "Publication",
    "Facility",
  ];

  for (const label of targetLabels) {
    await runWrite(
      session,
      `
      MATCH (change:GraphChange {id: $changeId})
      MATCH (entity:${label})
      MERGE (change)-[r:AFFECTED_ENTITY {id: $relationshipPrefix + entity.id}]->(entity)
      SET r.sourceLocator = "migration",
          r.createdAt = datetime($createdAt),
          r.updatedAt = datetime($createdAt),
          r.createdBy = "postgres-migration"
      `,
      {
        changeId,
        relationshipPrefix: `migration:${changeId}:${label}:`,
        createdAt: new Date().toISOString(),
      },
    );
  }
}

async function main() {
  const driver: Driver = neo4j.driver(
    neo4jUri,
    neo4j.auth.basic(neo4jUser, neo4jPassword),
  );
  const session = driver.session();

  try {
    await migrateNodes(session);
    await migrateLegacyRelations(session);
    await migrateExperimentForeignKeys(session);
    await createMigrationChange(session);
    console.log(JSON.stringify(stats, null, 2));
  } finally {
    await session.close();
    await driver.close();
    await prisma.$disconnect();
  }
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exitCode = 1;
});
