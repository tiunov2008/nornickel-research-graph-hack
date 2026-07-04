import neo4j, { type Driver } from "neo4j-driver";

const globalForNeo4j = globalThis as unknown as {
  neo4jDriver?: Driver;
};

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not configured`);
  }

  return value;
}

function createNeo4jDriver(): Driver {
  const uri = requireEnv("NEO4J_URI");
  const user = requireEnv("NEO4J_USER");
  const password = requireEnv("NEO4J_PASSWORD");

  return neo4j.driver(uri, neo4j.auth.basic(user, password));
}

export function getNeo4jDriver(): Driver {
  if (!globalForNeo4j.neo4jDriver) {
    globalForNeo4j.neo4jDriver = createNeo4jDriver();
  }

  return globalForNeo4j.neo4jDriver;
}

export async function verifyNeo4jConnectivity(): Promise<void> {
  await getNeo4jDriver().verifyConnectivity();
}

export async function closeNeo4jDriver(): Promise<void> {
  if (globalForNeo4j.neo4jDriver) {
    await globalForNeo4j.neo4jDriver.close();
    globalForNeo4j.neo4jDriver = undefined;
  }
}
