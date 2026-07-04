import { Neo4jGraphQL } from "@neo4j/graphql";
import { extendSchema, parse, type GraphQLSchema } from "graphql";

import { getNeo4jDriver } from "@/lib/neo4j";
import { attachCustomMutationResolvers } from "@/graphql/resolvers/extraction-drafts";
import { attachCustomQueryResolvers } from "@/graphql/resolvers/custom-queries";
import { customTypeDefs, typeDefs } from "@/graphql/schema";

let schemaPromise: Promise<GraphQLSchema> | undefined;

export function getGraphQLSchema(): Promise<GraphQLSchema> {
  if (!schemaPromise) {
    const neoSchema = new Neo4jGraphQL({
      typeDefs,
      driver: getNeo4jDriver(),
    });

    schemaPromise = neoSchema.getSchema().then((schema) => {
      const extendedSchema = extendSchema(schema, parse(customTypeDefs));

      attachCustomQueryResolvers(extendedSchema);
      attachCustomMutationResolvers(extendedSchema);

      return extendedSchema;
    });
  }

  return schemaPromise;
}
