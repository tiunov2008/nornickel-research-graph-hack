SEARCH_ENTITIES_QUERY = """
query AgentSearchEntities($query: String!, $types: [String!], $limit: Int) {
  searchEntities(query: $query, types: $types, limit: $limit) {
    id
    type
    label
    description
    score
  }
}
"""

FIND_EXPERIMENTS_QUERY = """
query AgentFindExperiments(
  $q: String
  $material: String
  $materialId: ID
  $process: String
  $processId: ID
  $equipment: String
  $equipmentId: ID
  $property: String
  $propertyId: ID
  $publication: String
  $publicationId: ID
  $expert: String
  $expertId: ID
  $facility: String
  $facilityId: ID
  $effectMin: Float
  $effectMax: Float
  $yearFrom: Int
  $yearTo: Int
  $confidenceMin: Float
  $limit: Int
) {
  findExperiments(
    q: $q
    material: $material
    materialId: $materialId
    process: $process
    processId: $processId
    equipment: $equipment
    equipmentId: $equipmentId
    property: $property
    propertyId: $propertyId
    publication: $publication
    publicationId: $publicationId
    expert: $expert
    expertId: $expertId
    facility: $facility
    facilityId: $facilityId
    effectMin: $effectMin
    effectMax: $effectMax
    yearFrom: $yearFrom
    yearTo: $yearTo
    confidenceMin: $confidenceMin
    limit: $limit
  ) {
    experiments {
      id
      label
      title
      result
      conclusion
      valueBefore
      valueAfter
      unit
      effectValue
      effectDescription
      year
    }
    sources {
      id
      label
      url
      sourceLocator
      sourceText
    }
  }
}
"""

GET_ENTITY_GRAPH_QUERY = """
query AgentGetEntityGraph($type: String!, $id: ID!, $depth: Int) {
  getEntityGraph(type: $type, id: $id, depth: $depth) {
    entity
    highlightedNodeIds
    highlightedEdgeIds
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
    sources {
      id
      label
      url
      sourceLocator
      sourceText
    }
  }
}
"""

GET_GRAPHOLOGY_SUBGRAPH_QUERY = """
query AgentGetGraphologySubgraph($type: String!, $id: ID!, $depth: Int) {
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
"""

# ---------------------------------------------------------------------------
# Document ingestion mutations (spec 003 integration phase).
# ---------------------------------------------------------------------------

UPLOAD_FILE_MUTATION = """
mutation IngestUploadFile($input: UploadFileInput!) {
  uploadFile(input: $input) {
    id
    bucket
    objectKey
    sizeBytes
    checksum
    uploadedAt
  }
}
"""

SAVE_DOCUMENT_EXTRACTION_DRAFT_MUTATION = """
mutation IngestSaveDocumentExtractionDraft($input: SaveDocumentExtractionDraftInput!) {
  saveDocumentExtractionDraft(input: $input) {
    ingestionId
    uploadedFileId
    status
    summary
    extractedEntityCount
    extractedRelationCount
    matchedEntityCount
    newEntityCandidateCount
    warningCount
    savedAt
  }
}
"""
