import neo4j from "neo4j-driver";

const uri = process.env.NEO4J_URI ?? "bolt://localhost:7687";
const user = process.env.NEO4J_USER ?? "neo4j";
const password = process.env.NEO4J_PASSWORD ?? "nornickel";

async function main() {
  const driver = neo4j.driver(uri, neo4j.auth.basic(user, password));
  const session = driver.session();

  try {
    await session.executeWrite((tx) =>
      tx.run(`
        MERGE (m:Material {id: "material:demo-01"})
        SET m.name = "Demo Material",
            m.description = "Neo4j migration smoke-test material",
            m.updatedAt = datetime()
        MERGE (e:Experiment {id: "experiment:demo-01"})
        SET e.label = "Experiment 01",
            e.title = "Neo4j migration smoke test",
            e.effectValue = 12.5,
            e.updatedAt = datetime()
        MERGE (e)-[r:USES_MATERIAL {id: "uses_material:demo-01"}]->(m)
        SET r.confidence = 1.0,
            r.sourceLocator = "seed",
            r.updatedAt = datetime()
      `),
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
