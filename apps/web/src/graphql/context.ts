import type { Driver } from "neo4j-driver";

import { getNeo4jDriver } from "@/lib/neo4j";

export type GraphQLContext = {
  driver: Driver;
};

export function createGraphQLContext(): GraphQLContext {
  return {
    driver: getNeo4jDriver(),
  };
}
