import { graphql, type ExecutionResult } from "graphql";

import { createGraphQLContext } from "@/graphql/context";
import { getGraphQLSchema } from "@/graphql/neo4j-graphql";

export class GraphQLRequestError extends Error {
  constructor(readonly errors: NonNullable<ExecutionResult["errors"]>) {
    super(errors.map((error) => error.message).join("; "));
    this.name = "GraphQLRequestError";
  }
}

export async function executeGraphQL<TData>(
  source: string,
  variableValues: Record<string, unknown>,
) {
  const result = await graphql({
    schema: await getGraphQLSchema(),
    source,
    contextValue: createGraphQLContext(),
    variableValues,
  });

  if (result.errors?.length) {
    throw new GraphQLRequestError(result.errors);
  }

  return result.data as TData;
}
