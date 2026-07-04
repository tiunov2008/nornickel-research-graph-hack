import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const schemaDirectory = join(process.cwd(), "src", "graphql", "schema");

function readSchemaFile(fileName: string) {
  return readFileSync(join(schemaDirectory, fileName), "utf8");
}

export const typeDefs = readdirSync(schemaDirectory)
  .filter(
    (fileName) =>
      fileName.endsWith(".graphql") && fileName !== "custom-queries.graphql",
  )
  .sort()
  .map(readSchemaFile)
  .join("\n");

export const customTypeDefs = readSchemaFile("custom-queries.graphql");
