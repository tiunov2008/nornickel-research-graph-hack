import type { GraphQLSchema } from "graphql";
import { int, isInt, type Driver, type Record as Neo4jRecord } from "neo4j-driver";
import {
  sourceReferenceFromEvidence,
  uniqueSourceReferences,
} from "@/lib/relations";

type EntityType =
  | "MATERIAL"
  | "PROCESS"
  | "EQUIPMENT"
  | "PROPERTY"
  | "EXPERIMENT"
  | "PUBLICATION"
  | "EXPERT"
  | "FACILITY";

type GraphQLContext = {
  driver: Driver;
};

type Neo4jNode = {
  labels: string[];
  properties: Record<string, unknown>;
};

type Neo4jRelationship = {
  type: string;
  properties: Record<string, unknown>;
};

type EntityConfig = {
  entityType: EntityType;
  label: string;
  labelExpression: string;
  descriptionExpression: string;
  searchProperties: string[];
};

type SearchEntitiesArgs = {
  query: string;
  types?: string[] | null;
  limit?: number | null;
};

type FindExperimentsArgs = {
  q?: string | null;
  material?: string | null;
  materialId?: string | null;
  process?: string | null;
  processId?: string | null;
  equipment?: string | null;
  equipmentId?: string | null;
  property?: string | null;
  propertyId?: string | null;
  publication?: string | null;
  publicationId?: string | null;
  expert?: string | null;
  expertId?: string | null;
  facility?: string | null;
  facilityId?: string | null;
  effectMin?: number | null;
  effectMax?: number | null;
  yearFrom?: number | null;
  yearTo?: number | null;
  confidenceMin?: number | null;
  limit?: number | null;
};

type GetEntityGraphArgs = {
  type: string;
  id: string;
  depth?: number | null;
};

const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 100;

const ENTITY_CONFIGS: Record<EntityType, EntityConfig> = {
  MATERIAL: {
    entityType: "MATERIAL",
    label: "Material",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "n.description",
    searchProperties: ["name", "description", "composition", "category"],
  },
  PROCESS: {
    entityType: "PROCESS",
    label: "Process",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "n.description",
    searchProperties: ["name", "description", "processType", "medium"],
  },
  EQUIPMENT: {
    entityType: "EQUIPMENT",
    label: "Equipment",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "n.description",
    searchProperties: ["name", "description", "equipmentType", "manufacturer"],
  },
  PROPERTY: {
    entityType: "PROPERTY",
    label: "Property",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "n.propertyType",
    searchProperties: ["name", "unit", "propertyType"],
  },
  EXPERIMENT: {
    entityType: "EXPERIMENT",
    label: "Experiment",
    labelExpression: "coalesce(n.label, n.title, n.id)",
    descriptionExpression: "coalesce(n.result, n.conclusion, n.status)",
    searchProperties: ["label", "title", "result", "conclusion", "status"],
  },
  PUBLICATION: {
    entityType: "PUBLICATION",
    label: "Publication",
    labelExpression: "coalesce(n.title, n.id)",
    descriptionExpression: "n.sourceType",
    searchProperties: ["title", "doi", "url", "sourceType"],
  },
  EXPERT: {
    entityType: "EXPERT",
    label: "Expert",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "coalesce(n.organization, n.role, n.description)",
    searchProperties: ["name", "organization", "role", "description"],
  },
  FACILITY: {
    entityType: "FACILITY",
    label: "Facility",
    labelExpression: "coalesce(n.name, n.id)",
    descriptionExpression: "coalesce(n.description, n.location, n.facilityType)",
    searchProperties: ["name", "description", "location", "facilityType"],
  },
};

const LABEL_TO_ENTITY_TYPE = Object.values(ENTITY_CONFIGS).reduce<
  Record<string, EntityType>
>((accumulator, config) => {
  accumulator[config.label] = config.entityType;
  return accumulator;
}, {});

function isEntityType(value: string): value is EntityType {
  return value in ENTITY_CONFIGS;
}

function clampLimit(value: number | null | undefined) {
  if (!value || !Number.isInteger(value) || value < 1) {
    return DEFAULT_LIMIT;
  }

  return Math.min(value, MAX_LIMIT);
}

function asString(value: unknown) {
  return typeof value === "string" ? value : null;
}

function asNumber(value: unknown) {
  if (isInt(value)) {
    return value.toNumber();
  }

  if (typeof value === "number") {
    return value;
  }

  if (
    value &&
    typeof value === "object" &&
    "toNumber" in value &&
    typeof value.toNumber === "function"
  ) {
    return value.toNumber() as number;
  }

  return null;
}

function nodeProperties(value: unknown) {
  return (value as Neo4jNode).properties;
}

function relationshipProperties(value: unknown) {
  return (value as Neo4jRelationship).properties;
}

function graphNodeKey(entityType: EntityType, id: string) {
  return `${entityType.toLowerCase()}:${id}`;
}

function getNodeEntityType(node: Neo4jNode) {
  const label = node.labels.find((candidate) => LABEL_TO_ENTITY_TYPE[candidate]);

  return label ? LABEL_TO_ENTITY_TYPE[label] : null;
}

function getNodeLabel(entityType: EntityType, properties: Record<string, unknown>) {
  if (entityType === "EXPERIMENT") {
    return (
      asString(properties.label) ??
      asString(properties.title) ??
      asString(properties.id) ??
      "Experiment"
    );
  }

  if (entityType === "PUBLICATION") {
    return asString(properties.title) ?? asString(properties.id) ?? "Publication";
  }

  return asString(properties.name) ?? asString(properties.id) ?? entityType;
}

function getNodeDescription(
  entityType: EntityType,
  properties: Record<string, unknown>,
) {
  switch (entityType) {
    case "EXPERIMENT":
      return asString(properties.result) ?? asString(properties.conclusion);
    case "PROCESS":
      return asString(properties.description) ?? asString(properties.processType);
    case "EQUIPMENT":
      return asString(properties.description) ?? asString(properties.equipmentType);
    case "PROPERTY":
      return asString(properties.propertyType) ?? asString(properties.unit);
    case "PUBLICATION":
      return asString(properties.sourceType) ?? asString(properties.url);
    case "EXPERT":
      return (
        asString(properties.organization) ??
        asString(properties.role) ??
        asString(properties.description)
      );
    case "FACILITY":
      return (
        asString(properties.description) ??
        asString(properties.location) ??
        asString(properties.facilityType)
      );
    case "MATERIAL":
      return asString(properties.description) ?? asString(properties.category);
  }
}

function plainNode(node: Neo4jNode) {
  return Object.fromEntries(
    Object.entries(node.properties).map(([key, value]) => [
      key,
      normalizeNeo4jValue(value),
    ]),
  );
}

function normalizeNeo4jValue(value: unknown): unknown {
  if (isInt(value)) {
    return value.toNumber();
  }

  if (Array.isArray(value)) {
    return value.map(normalizeNeo4jValue);
  }

  return value;
}

async function runCypher(
  driver: Driver,
  cypher: string,
  params: Record<string, unknown> = {},
) {
  const session = driver.session();

  try {
    const result = await session.run(cypher, params);
    return result.records;
  } finally {
    await session.close();
  }
}

function buildTextPredicate(config: EntityConfig) {
  return config.searchProperties
    .map((property) => `toLower(coalesce(toString(n.${property}), "")) CONTAINS $query`)
    .join(" OR ");
}

async function searchEntityType(
  driver: Driver,
  config: EntityConfig,
  query: string,
  limit: number,
) {
  const cypher = `
    MATCH (n:${config.label})
    WHERE ${buildTextPredicate(config)}
    RETURN
      n.id AS id,
      ${config.labelExpression} AS label,
      ${config.descriptionExpression} AS description
    ORDER BY toLower(label)
    LIMIT $limit
  `;

  const records = await runCypher(driver, cypher, { query, limit: int(limit) });

  return records.map((record) => {
    const label = String(record.get("label"));
    const description = asString(record.get("description"));
    const score = label.toLowerCase().includes(query) ? 1 : 0.5;

    return {
      id: String(record.get("id")),
      type: config.entityType,
      label,
      description,
      score,
    };
  });
}

async function searchEntities(
  _source: unknown,
  args: SearchEntitiesArgs,
  context: GraphQLContext,
) {
  const query = args.query.trim().toLowerCase();

  if (!query) {
    return [];
  }

  const limit = clampLimit(args.limit);
  const requestedTypes = args.types?.length
    ? args.types.filter(isEntityType)
    : (Object.keys(ENTITY_CONFIGS) as EntityType[]);

  const results = await Promise.all(
    requestedTypes.map((type) =>
      searchEntityType(context.driver, ENTITY_CONFIGS[type], query, limit),
    ),
  );

  return results
    .flat()
    .sort((left, right) => left.label.localeCompare(right.label))
    .slice(0, limit);
}

function addTextFilter(
  filters: string[],
  params: Record<string, unknown>,
  property: string,
  value: string | null | undefined,
  pattern: string,
) {
  if (!value) {
    return;
  }

  params[property] = value.toLowerCase();
  filters.push(pattern);
}

function buildExperimentFilters(args: FindExperimentsArgs) {
  const filters: string[] = [];
  const params: Record<string, unknown> = {};

  addTextFilter(
    filters,
    params,
    "q",
    args.q,
    `(
      toLower(coalesce(e.label, "")) CONTAINS $q OR
      toLower(coalesce(e.title, "")) CONTAINS $q OR
      toLower(coalesce(e.result, "")) CONTAINS $q OR
      toLower(coalesce(e.conclusion, "")) CONTAINS $q
    )`,
  );

  if (args.materialId) {
    params.materialId = args.materialId;
    filters.push("EXISTS { MATCH (e)-[:USES_MATERIAL]->(:Material {id: $materialId}) }");
  }
  addTextFilter(
    filters,
    params,
    "material",
    args.material,
    `EXISTS {
      MATCH (e)-[:USES_MATERIAL]->(m:Material)
      WHERE toLower(coalesce(m.name, "")) CONTAINS $material
    }`,
  );

  if (args.processId) {
    params.processId = args.processId;
    filters.push(
      "EXISTS { MATCH (e)-[:OPERATES_AT_CONDITION]->(:Process {id: $processId}) }",
    );
  }
  addTextFilter(
    filters,
    params,
    "process",
    args.process,
    `EXISTS {
      MATCH (e)-[:OPERATES_AT_CONDITION]->(p:Process)
      WHERE toLower(coalesce(p.name, "")) CONTAINS $process
    }`,
  );

  if (args.equipmentId) {
    params.equipmentId = args.equipmentId;
    filters.push(
      "EXISTS { MATCH (:Equipment {id: $equipmentId})-[:OPERATES_AT_CONDITION]->(e) }",
    );
  }
  addTextFilter(
    filters,
    params,
    "equipment",
    args.equipment,
    `EXISTS {
      MATCH (eq:Equipment)-[:OPERATES_AT_CONDITION]->(e)
      WHERE toLower(coalesce(eq.name, "")) CONTAINS $equipment
    }`,
  );

  if (args.propertyId) {
    params.propertyId = args.propertyId;
    filters.push("EXISTS { MATCH (e)-[:PRODUCES_OUTPUT]->(:Property {id: $propertyId}) }");
  }
  addTextFilter(
    filters,
    params,
    "property",
    args.property,
    `EXISTS {
      MATCH (e)-[:PRODUCES_OUTPUT]->(p:Property)
      WHERE toLower(coalesce(p.name, "")) CONTAINS $property
    }`,
  );

  if (args.publicationId) {
    params.publicationId = args.publicationId;
    filters.push(
      "EXISTS { MATCH (e)-[:DESCRIBED_IN]->(:Publication {id: $publicationId}) }",
    );
  }
  addTextFilter(
    filters,
    params,
    "publication",
    args.publication,
    `EXISTS {
      MATCH (e)-[:DESCRIBED_IN]->(p:Publication)
      WHERE toLower(coalesce(p.title, "")) CONTAINS $publication
    }`,
  );

  if (args.expertId) {
    params.expertId = args.expertId;
    filters.push("EXISTS { MATCH (e)-[:VALIDATED_BY]->(:Expert {id: $expertId}) }");
  }
  addTextFilter(
    filters,
    params,
    "expert",
    args.expert,
    `EXISTS {
      MATCH (e)-[:VALIDATED_BY]->(ex:Expert)
      WHERE toLower(coalesce(ex.name, "")) CONTAINS $expert
    }`,
  );

  if (args.facilityId) {
    params.facilityId = args.facilityId;
    filters.push(
      "EXISTS { MATCH (e)-[:OPERATES_AT_CONDITION]->(:Facility {id: $facilityId}) }",
    );
  }
  addTextFilter(
    filters,
    params,
    "facility",
    args.facility,
    `EXISTS {
      MATCH (e)-[:OPERATES_AT_CONDITION]->(f:Facility)
      WHERE toLower(coalesce(f.name, "")) CONTAINS $facility
    }`,
  );

  if (typeof args.effectMin === "number") {
    params.effectMin = args.effectMin;
    filters.push("e.effectValue >= $effectMin");
  }

  if (typeof args.effectMax === "number") {
    params.effectMax = args.effectMax;
    filters.push("e.effectValue <= $effectMax");
  }

  if (typeof args.yearFrom === "number") {
    params.yearFrom = args.yearFrom;
    filters.push("e.year >= $yearFrom");
  }

  if (typeof args.yearTo === "number") {
    params.yearTo = args.yearTo;
    filters.push("e.year <= $yearTo");
  }

  if (typeof args.confidenceMin === "number") {
    params.confidenceMin = args.confidenceMin;
    filters.push("EXISTS { MATCH (e)-[r]-() WHERE r.confidence >= $confidenceMin }");
  }

  return {
    whereClause: filters.length ? `WHERE ${filters.join("\n      AND ")}` : "",
    params,
  };
}

function sourceReferenceFromRecord(record: Neo4jRecord) {
  const publication = nodeProperties(record.get("publication"));
  const relationship = relationshipProperties(record.get("relationship"));

  return sourceReferenceFromEvidence(relationship, publication);
}

async function findExperimentSources(driver: Driver, experimentIds: string[]) {
  if (experimentIds.length === 0) {
    return [];
  }

  const records = await runCypher(
    driver,
    `
      MATCH (experiment:Experiment)-[relationship:DESCRIBED_IN]->(publication:Publication)
      WHERE experiment.id IN $experimentIds
        AND (relationship.sourceLocator IS NOT NULL OR publication.id IS NOT NULL)
      WITH publication, relationship
      ORDER BY publication.title
      RETURN DISTINCT publication, relationship
    `,
    { experimentIds },
  );

  return uniqueSourceReferences(records.map(sourceReferenceFromRecord));
}

async function findExperiments(
  _source: unknown,
  args: FindExperimentsArgs,
  context: GraphQLContext,
) {
  const limit = clampLimit(args.limit);
  const { whereClause, params } = buildExperimentFilters(args);

  const records = await runCypher(
    context.driver,
    `
      MATCH (e:Experiment)
      ${whereClause}
      RETURN e
      ORDER BY toLower(coalesce(e.label, e.title, e.id))
      LIMIT $limit
    `,
    { ...params, limit: int(limit) },
  );

  const experiments = records.map((record) =>
    plainNode(record.get("e") as Neo4jNode),
  );
  const experimentIds = experiments
    .map((experiment) => asString(experiment.id))
    .filter((id): id is string => Boolean(id));

  return {
    experiments,
    sources: await findExperimentSources(context.driver, experimentIds),
  };
}

function graphNodeFromNeo4jNode(node: Neo4jNode, highlightedNodeIds: Set<string>) {
  const entityType = getNodeEntityType(node);

  if (!entityType) {
    return null;
  }

  const properties = node.properties;
  const id = asString(properties.id);

  if (!id) {
    return null;
  }

  const key = graphNodeKey(entityType, id);

  return {
    key,
    attributes: {
      id,
      type: entityType,
      label: getNodeLabel(entityType, properties),
      description: getNodeDescription(entityType, properties),
      highlighted: highlightedNodeIds.has(key),
    },
  };
}

function graphEdgeFromRelationship(
  relationship: Neo4jRelationship,
  source: Neo4jNode,
  target: Neo4jNode,
  highlightedEdgeIds: Set<string>,
) {
  const sourceEntityType = getNodeEntityType(source);
  const targetEntityType = getNodeEntityType(target);
  const sourceId = asString(source.properties.id);
  const targetId = asString(target.properties.id);

  if (!sourceEntityType || !targetEntityType || !sourceId || !targetId) {
    return null;
  }

  const sourceKey = graphNodeKey(sourceEntityType, sourceId);
  const targetKey = graphNodeKey(targetEntityType, targetId);
  const relationshipId =
    asString(relationship.properties.id) ??
    `${sourceKey}:${relationship.type}:${targetKey}`;

  return {
    key: relationshipId,
    source: sourceKey,
    target: targetKey,
    attributes: {
      id: relationshipId,
      type: relationship.type,
      label: relationship.type,
      confidence: asNumber(relationship.properties.confidence),
      highlighted: highlightedEdgeIds.has(relationshipId),
    },
  };
}

async function getEntityGraph(
  _source: unknown,
  args: GetEntityGraphArgs,
  context: GraphQLContext,
) {
  if (!isEntityType(args.type)) {
    return {
      entity: null,
      nodes: [],
      edges: [],
      highlightedNodeIds: [],
      highlightedEdgeIds: [],
      sources: [],
    };
  }

  const config = ENTITY_CONFIGS[args.type];
  const depth = Math.max(1, Math.min(args.depth ?? 1, 1));

  const records = await runCypher(
    context.driver,
    `
      MATCH (center:${config.label} {id: $id})
      OPTIONAL MATCH (center)-[relationship]-(neighbor)
      WITH center, collect({
        relationship: relationship,
        source: startNode(relationship),
        target: endNode(relationship)
      }) AS relationRows
      RETURN center, [row IN relationRows WHERE row.relationship IS NOT NULL] AS relationRows
    `,
    { id: args.id, depth },
  );

  if (records.length === 0) {
    return {
      entity: null,
      nodes: [],
      edges: [],
      highlightedNodeIds: [],
      highlightedEdgeIds: [],
      sources: [],
    };
  }

  const center = records[0].get("center") as Neo4jNode;
  const centerId = asString(center.properties.id) ?? args.id;
  const centerKey = graphNodeKey(args.type, centerId);
  const relationRows = records[0].get("relationRows") as Array<{
    relationship: Neo4jRelationship;
    source: Neo4jNode;
    target: Neo4jNode;
  }>;
  const highlightedNodeIds = new Set([centerKey]);
  const highlightedEdgeIds = new Set<string>();
  const nodeMap = new Map<string, ReturnType<typeof graphNodeFromNeo4jNode>>();
  const edgeMap = new Map<string, NonNullable<ReturnType<typeof graphEdgeFromRelationship>>>();
  const sources: ReturnType<typeof sourceReferenceFromEvidence>[] = [];

  const centerGraphNode = graphNodeFromNeo4jNode(center, highlightedNodeIds);

  if (centerGraphNode) {
    nodeMap.set(centerGraphNode.key, centerGraphNode);
  }

  for (const row of relationRows) {
    const sourceNode = graphNodeFromNeo4jNode(row.source, highlightedNodeIds);
    const targetNode = graphNodeFromNeo4jNode(row.target, highlightedNodeIds);
    const edge = graphEdgeFromRelationship(
      row.relationship,
      row.source,
      row.target,
      highlightedEdgeIds,
    );

    if (sourceNode) {
      nodeMap.set(sourceNode.key, sourceNode);
    }

    if (targetNode) {
      nodeMap.set(targetNode.key, targetNode);
    }

    if (edge) {
      highlightedEdgeIds.add(edge.key);
      edge.attributes.highlighted = true;
      edgeMap.set(edge.key, edge);

      sources.push(sourceReferenceFromEvidence(row.relationship.properties));
    }
  }

  return {
    entity: centerKey,
    nodes: [...nodeMap.values()].filter(Boolean),
    edges: [...edgeMap.values()],
    highlightedNodeIds: [...highlightedNodeIds],
    highlightedEdgeIds: [...highlightedEdgeIds],
    sources: uniqueSourceReferences(sources),
  };
}

async function getGraphologySubgraph(
  source: unknown,
  args: GetEntityGraphArgs,
  context: GraphQLContext,
) {
  const graph = await getEntityGraph(source, args, context);

  return {
    nodes: graph.nodes,
    edges: graph.edges,
  };
}

async function getGraphologyOverview(
  _source: unknown,
  args: { limit?: number | null },
  context: GraphQLContext,
) {
  const limit = clampLimit(args.limit);
  const highlightedNodeIds = new Set<string>();
  const highlightedEdgeIds = new Set<string>();
  const nodeMap = new Map<string, ReturnType<typeof graphNodeFromNeo4jNode>>();
  const edgeMap = new Map<string, NonNullable<ReturnType<typeof graphEdgeFromRelationship>>>();
  const records = await runCypher(
    context.driver,
    `
      MATCH (source)-[relationship]->(target)
      WHERE type(relationship) IN [
        "USES_MATERIAL",
        "OPERATES_AT_CONDITION",
        "PRODUCES_OUTPUT",
        "DESCRIBED_IN",
        "VALIDATED_BY",
        "CONTRADICTS"
      ]
      RETURN source, relationship, target
      ORDER BY coalesce(relationship.createdAt, relationship.id, "")
      LIMIT $limit
    `,
    { limit: int(limit) },
  );

  for (const record of records) {
    const source = record.get("source") as Neo4jNode;
    const target = record.get("target") as Neo4jNode;
    const relationship = record.get("relationship") as Neo4jRelationship;
    const sourceNode = graphNodeFromNeo4jNode(source, highlightedNodeIds);
    const targetNode = graphNodeFromNeo4jNode(target, highlightedNodeIds);
    const edge = graphEdgeFromRelationship(
      relationship,
      source,
      target,
      highlightedEdgeIds,
    );

    if (sourceNode) {
      nodeMap.set(sourceNode.key, sourceNode);
    }

    if (targetNode) {
      nodeMap.set(targetNode.key, targetNode);
    }

    if (edge) {
      edgeMap.set(edge.key, edge);
    }
  }

  return {
    nodes: [...nodeMap.values()].filter(Boolean),
    edges: [...edgeMap.values()],
  };
}

export function attachCustomQueryResolvers(schema: GraphQLSchema) {
  const fields = schema.getQueryType()?.getFields();

  if (!fields) {
    throw new Error("GraphQL schema does not define Query");
  }

  fields.searchEntities.resolve = searchEntities;
  fields.findExperiments.resolve = findExperiments;
  fields.getEntityGraph.resolve = getEntityGraph;
  fields.getGraphologyOverview.resolve = getGraphologyOverview;
  fields.getGraphologySubgraph.resolve = getGraphologySubgraph;
}
