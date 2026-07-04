import neo4j from "neo4j-driver";

const uri = process.env.NEO4J_URI ?? "bolt://localhost:7687";
const user = process.env.NEO4J_USER ?? "neo4j";
const password = process.env.NEO4J_PASSWORD ?? "nornickel";

const nodeLabels = [
  "Material",
  "Process",
  "Equipment",
  "Property",
  "Experiment",
  "Publication",
  "Expert",
  "Facility",
  "UploadedFile",
  "GraphChange",
];

const relationshipTypes = [
  "USES_MATERIAL",
  "OPERATES_AT_CONDITION",
  "PRODUCES_OUTPUT",
  "DESCRIBED_IN",
  "VALIDATED_BY",
  "CONTRADICTS",
  "AFFECTED_ENTITY",
];

async function main() {
  const driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  const session = driver.session();

  try {
    const nodeCounts: Record<string, number> = {};
    const relationshipCounts: Record<string, number> = {};

    for (const label of nodeLabels) {
      const result = await session.executeRead((tx) =>
        tx.run(`MATCH (n:${label}) RETURN count(n) AS count`),
      );
      nodeCounts[label] = result.records[0].get("count").toNumber();
    }

    for (const type of relationshipTypes) {
      const result = await session.executeRead((tx) =>
        tx.run(`MATCH ()-[r:${type}]->() RETURN count(r) AS count`),
      );
      relationshipCounts[type] = result.records[0].get("count").toNumber();
    }

    const brokenRelationshipResult = await session.executeRead((tx) =>
      tx.run(`
        MATCH ()-[r]->()
        WHERE r.id IS NULL
        RETURN count(r) AS count
      `),
    );

    const duplicateRelationshipIdResult = await session.executeRead((tx) =>
      tx.run(`
        MATCH ()-[r]->()
        WHERE r.id IS NOT NULL
        WITH r.id AS id, count(r) AS count
        WHERE count > 1
        RETURN collect({id: id, count: count}) AS duplicates
      `),
    );

    const duplicateNodeIdResult = await session.executeRead((tx) =>
      tx.run(`
        MATCH (n)
        WHERE n.id IS NOT NULL
        WITH labels(n) AS labels, n.id AS id, count(n) AS count
        WHERE count > 1
        RETURN collect({labels: labels, id: id, count: count}) AS duplicates
      `),
    );

    console.log(
      JSON.stringify(
        {
          nodeCounts,
          relationshipCounts,
          integrity: {
            relationshipsWithoutId:
              brokenRelationshipResult.records[0].get("count").toNumber(),
            duplicateRelationshipIds:
              duplicateRelationshipIdResult.records[0].get("duplicates"),
            duplicateNodeIds: duplicateNodeIdResult.records[0].get("duplicates"),
          },
        },
        null,
        2,
      ),
    );
  } finally {
    await session.close();
    await driver.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
