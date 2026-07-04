import { createYoga } from "graphql-yoga";

import { createGraphQLContext } from "@/graphql/context";
import { getGraphQLSchema } from "@/graphql/neo4j-graphql";

export const runtime = "nodejs";

async function handleGraphQL(request: Request) {
  const yoga = createYoga({
    schema: await getGraphQLSchema(),
    graphqlEndpoint: "/api/graphql",
    context: createGraphQLContext,
  });

  return yoga.handleRequest(request, {});
}

export async function GET(request: Request) {
  return handleGraphQL(request);
}

export async function POST(request: Request) {
  return handleGraphQL(request);
}
