import {
  mapGraphologyPayload,
  toGraphQLNodeType,
} from "@/features/graphology/graphology.mappers";
import type { GraphologyPayload } from "@/features/graphology/graphology.types";
import { applyGraphDisplayMode } from "@/lib/graphLayouts";
import type { GraphDisplayMode } from "@/lib/graphLayouts";
import type { GraphData, GraphNodeType } from "@/lib/graphTypes";

type GraphCenter = {
  type: GraphNodeType;
  id: string;
};

type GraphQLGraphologyData = {
  getGraphologyOverview?: GraphologyPayload | null;
  getGraphologySubgraph?: GraphologyPayload | null;
};

const GET_GRAPHOLOGY_OVERVIEW_QUERY = /* GraphQL */ `
  query FrontendGetGraphologyOverview($limit: Int) {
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

const GET_GRAPHOLOGY_SUBGRAPH_QUERY = /* GraphQL */ `
  query FrontendGetGraphologySubgraph($type: String!, $id: ID!, $depth: Int) {
    getGraphologySubgraph(type: $type, id: $id, depth: $depth) {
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

async function executeGraphQL<TData>(
  query: string,
  variables: Record<string, unknown>,
) {
  const response = await fetch("/api/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error("Failed to load graph");
  }

  const payload = (await response.json()) as {
    data?: TData;
    errors?: Array<{ message?: string }>;
  };

  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message ?? "Failed to load graph");
  }

  if (!payload.data) {
    throw new Error("Graph response did not contain data");
  }

  return payload.data;
}

export async function fetchGraph(
  displayMode?: GraphDisplayMode,
  center?: GraphCenter,
): Promise<GraphData> {
  const data = center
    ? await executeGraphQL<GraphQLGraphologyData>(GET_GRAPHOLOGY_SUBGRAPH_QUERY, {
        type: toGraphQLNodeType(center.type),
        id: center.id,
        depth: 1,
      })
    : await executeGraphQL<GraphQLGraphologyData>(GET_GRAPHOLOGY_OVERVIEW_QUERY, {
        limit: 100,
      });
  const payload = center
    ? data.getGraphologySubgraph
    : data.getGraphologyOverview;

  if (!payload) {
    throw new Error("Graph is empty");
  }

  const mapped = mapGraphologyPayload(payload);

  return applyGraphDisplayMode(mapped.nodes, mapped.edges, displayMode);
}

// ---------------------------------------------------------------------------
// B9: UploadedFile↔Publication relation flow and GraphChange creation.
//
// `attachUploadedFileToPublication` is the runtime side of T085: it accepts
// already-uploaded file metadata (produced by `apps/web/src/lib/s3.ts`),
// creates an `UploadedFile` graph node, links it to the publication via
// `DESCRIBED_IN`, and writes a `GraphChange` row whose `affected_entity`
// edges point back to the publication (T086).
// ---------------------------------------------------------------------------

export type AttachUploadedFileInput = {
  publicationId: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  s3Bucket: string;
  s3ObjectKey: string;
  checksum?: string;
  actor?: string;
  source?: string;
};

export type AttachUploadedFileResult = {
  uploadedFileId: string;
  publicationId: string;
  graphChangeId: string;
  uploadedAt: string;
};

const CREATE_UPLOADED_FILE_AND_LINK_MUTATION = /* GraphQL */ `
  mutation AttachUploadedFileToPublication(
    $publicationId: ID!
    $uploadedFileId: ID!
    $fileName: String!
    $contentType: String!
    $sizeBytes: BigInt!
    $s3Bucket: String!
    $s3ObjectKey: String!
    $checksum: String
  ) {
    createUploadedFiles(
      input: [
        {
          id: $uploadedFileId
          fileName: $fileName
          mimeType: $contentType
          sizeBytes: $sizeBytes
          s3Bucket: $s3Bucket
          s3ObjectKey: $s3ObjectKey
          checksum: $checksum
          uploadedAt: "datetime"
        }
      ]
    ) {
      uploadedFiles {
        id
      }
    }
    createPublicationFileRelation(
      publicationId: $publicationId
      uploadedFileId: $uploadedFileId
    ) {
      id
    }
  }
`;

const CREATE_GRAPH_CHANGE_MUTATION = /* GraphQL */ `
  mutation RecordPublicationGraphChange(
    $graphChangeId: ID!
    $action: String!
    $entityType: String!
    $entityId: ID!
    $summary: String!
    $details: String
    $actor: String
    $source: String
    $createdAt: DateTime!
  ) {
    createGraphChanges(
      input: [
        {
          id: $graphChangeId
          action: $action
          entityType: $entityType
          entityId: $entityId
          summary: $summary
          details: $details
          createdAt: $createdAt
          createdBy: $actor
          source: $source
        }
      ]
    ) {
      graphChanges {
        id
      }
    }
  }
`;

const LINK_GRAPH_CHANGE_AFFECTED_ENTITY_MUTATION = /* GraphQL */ `
  mutation LinkGraphChangeToAffectedEntity(
    $graphChangeId: ID!
    $publicationId: ID!
  ) {
    createAffectedEntityRelation(
      graphChangeId: $graphChangeId
      publicationId: $publicationId
    ) {
      id
    }
  }
`;

function generatePrefixedId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36);
  return `${prefix}-${time}-${random}`;
}

export async function attachUploadedFileToPublication(
  input: AttachUploadedFileInput,
): Promise<AttachUploadedFileResult> {
  const uploadedFileId = generatePrefixedId("uploadedfile");
  const graphChangeId = generatePrefixedId("graphchange");
  const uploadedAt = new Date().toISOString();

  await executeGraphQL(CREATE_UPLOADED_FILE_AND_LINK_MUTATION, {
    publicationId: input.publicationId,
    uploadedFileId,
    fileName: input.fileName,
    contentType: input.contentType,
    sizeBytes: BigInt(input.sizeBytes),
    s3Bucket: input.s3Bucket,
    s3ObjectKey: input.s3ObjectKey,
    checksum: input.checksum ?? null,
  });

  await recordGraphChange({
    graphChangeId,
    action: "ATTACH_FILE",
    entityType: "Publication",
    entityId: input.publicationId,
    summary: `Uploaded ${input.fileName} to publication ${input.publicationId}`,
    details: JSON.stringify({
      uploadedFileId,
      s3Bucket: input.s3Bucket,
      s3ObjectKey: input.s3ObjectKey,
      sizeBytes: input.sizeBytes,
      contentType: input.contentType,
    }),
    actor: input.actor ?? "nornickel-web",
    source: input.source ?? "attachUploadedFileToPublication",
    createdAt: uploadedAt,
  });

  return {
    uploadedFileId,
    publicationId: input.publicationId,
    graphChangeId,
    uploadedAt,
  };
}

export type GraphChangeInput = {
  graphChangeId?: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  details?: string;
  actor?: string;
  source?: string;
  createdAt?: string;
};

export type GraphChangeResult = {
  graphChangeId: string;
  createdAt: string;
};

export async function recordGraphChange(
  input: GraphChangeInput,
): Promise<GraphChangeResult> {
  const graphChangeId = input.graphChangeId ?? generatePrefixedId("graphchange");
  const createdAt = input.createdAt ?? new Date().toISOString();

  await executeGraphQL(CREATE_GRAPH_CHANGE_MUTATION, {
    graphChangeId,
    action: input.action,
    entityType: input.entityType,
    entityId: input.entityId,
    summary: input.summary,
    details: input.details ?? null,
    actor: input.actor ?? null,
    source: input.source ?? null,
    createdAt,
  });

  // Link the GraphChange to its affected publication when applicable. The
  // first version of the migration only records publication-level changes;
  // extending to other entity types happens when wrappers support it.
  if (input.entityType === "Publication") {
    await executeGraphQL(LINK_GRAPH_CHANGE_AFFECTED_ENTITY_MUTATION, {
      graphChangeId,
      publicationId: input.entityId,
    });
  }

  return { graphChangeId, createdAt };
}
