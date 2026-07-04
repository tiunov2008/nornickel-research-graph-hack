import {
  mapGraphologyPayload,
} from "@/features/graphology/graphology.mappers";
import { applyGraphDisplayMode } from "@/lib/graphLayouts";
import type { GraphData } from "@/lib/graphTypes";

const GET_GRAPHOLOGY_OVERVIEW_QUERY = /* GraphQL */ `
  query LegacyGraphOverview($limit: Int) {
    getGraphologyOverview(limit: $limit) {
      nodes {
        key
        attributes {
          id
          type
          label
          description
          highlighted
        }
      }
      edges {
        key
        source
        target
        attributes {
          id
          type
          label
          confidence
          highlighted
        }
      }
    }
  }
`;

type GraphologyData = {
  getGraphologyOverview?: Parameters<typeof mapGraphologyPayload>[0] | null;
};

async function fetchFromGraphQL<TData>(
  query: string,
  variables: Record<string, unknown>,
): Promise<TData> {
  const response = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error("GraphQL request failed");
  }

  const payload = (await response.json()) as {
    data?: TData;
    errors?: Array<{ message?: string }>;
  };

  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message ?? "GraphQL error");
  }

  if (!payload.data) {
    throw new Error("GraphQL returned no data");
  }

  return payload.data;
}

export async function GET(): Promise<Response> {
  const data = await fetchFromGraphQL<GraphologyData>(
    GET_GRAPHOLOGY_OVERVIEW_QUERY,
    { limit: 100 },
  );
  const payload = data.getGraphologyOverview;
  if (!payload) {
    return Response.json(
      { error: { code: "NOT_FOUND", message: "Graph is empty" } },
      { status: 404 },
    );
  }
  const mapped = mapGraphologyPayload(payload);
  const result: GraphData = applyGraphDisplayMode(
    mapped.nodes,
    mapped.edges,
    undefined,
  );
  return Response.json({ data: result });
}
