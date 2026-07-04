/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: unknown; output: unknown; }
  DateTime: { input: unknown; output: unknown; }
};

export type BigIntAggregateSelection = {
  readonly __typename?: 'BigIntAggregateSelection';
  readonly average: Maybe<Scalars['BigInt']['output']>;
  readonly max: Maybe<Scalars['BigInt']['output']>;
  readonly min: Maybe<Scalars['BigInt']['output']>;
  readonly sum: Maybe<Scalars['BigInt']['output']>;
};

/** Filters for an aggregation of an BigInt field */
export type BigIntScalarAggregationFilters = {
  readonly average: InputMaybe<BigIntScalarFilters>;
  readonly max: InputMaybe<BigIntScalarFilters>;
  readonly min: InputMaybe<BigIntScalarFilters>;
  readonly sum: InputMaybe<BigIntScalarFilters>;
};

/** BigInt filters */
export type BigIntScalarFilters = {
  readonly eq: InputMaybe<Scalars['BigInt']['input']>;
  readonly gt: InputMaybe<Scalars['BigInt']['input']>;
  readonly gte: InputMaybe<Scalars['BigInt']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['BigInt']['input']>>;
  readonly lt: InputMaybe<Scalars['BigInt']['input']>;
  readonly lte: InputMaybe<Scalars['BigInt']['input']>;
};

/** BigInt mutations */
export type BigIntScalarMutations = {
  readonly add: InputMaybe<Scalars['BigInt']['input']>;
  readonly set: InputMaybe<Scalars['BigInt']['input']>;
  readonly subtract: InputMaybe<Scalars['BigInt']['input']>;
};

export type ConnectionAggregationCountFilterInput = {
  readonly edges: InputMaybe<IntScalarFilters>;
  readonly nodes: InputMaybe<IntScalarFilters>;
};

export type Count = {
  readonly __typename?: 'Count';
  readonly nodes: Scalars['Int']['output'];
};

export type CountConnection = {
  readonly __typename?: 'CountConnection';
  readonly edges: Scalars['Int']['output'];
  readonly nodes: Scalars['Int']['output'];
};

export type CreateEquipmentMutationResponse = {
  readonly __typename?: 'CreateEquipmentMutationResponse';
  readonly equipment: ReadonlyArray<Equipment>;
  readonly info: CreateInfo;
};

export type CreateExperimentsMutationResponse = {
  readonly __typename?: 'CreateExperimentsMutationResponse';
  readonly experiments: ReadonlyArray<Experiment>;
  readonly info: CreateInfo;
};

export type CreateExpertsMutationResponse = {
  readonly __typename?: 'CreateExpertsMutationResponse';
  readonly experts: ReadonlyArray<Expert>;
  readonly info: CreateInfo;
};

export type CreateFacilitiesMutationResponse = {
  readonly __typename?: 'CreateFacilitiesMutationResponse';
  readonly facilities: ReadonlyArray<Facility>;
  readonly info: CreateInfo;
};

export type CreateGraphChangesMutationResponse = {
  readonly __typename?: 'CreateGraphChangesMutationResponse';
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly info: CreateInfo;
};

/** Information about the number of nodes and relationships created during a create mutation */
export type CreateInfo = {
  readonly __typename?: 'CreateInfo';
  readonly nodesCreated: Scalars['Int']['output'];
  readonly relationshipsCreated: Scalars['Int']['output'];
};

export type CreateMaterialsMutationResponse = {
  readonly __typename?: 'CreateMaterialsMutationResponse';
  readonly info: CreateInfo;
  readonly materials: ReadonlyArray<Material>;
};

export type CreateProcessesMutationResponse = {
  readonly __typename?: 'CreateProcessesMutationResponse';
  readonly info: CreateInfo;
  readonly processes: ReadonlyArray<Process>;
};

export type CreatePropertiesMutationResponse = {
  readonly __typename?: 'CreatePropertiesMutationResponse';
  readonly info: CreateInfo;
  readonly properties: ReadonlyArray<Property>;
};

export type CreatePublicationsMutationResponse = {
  readonly __typename?: 'CreatePublicationsMutationResponse';
  readonly info: CreateInfo;
  readonly publications: ReadonlyArray<Publication>;
};

export type CreateUploadedFilesMutationResponse = {
  readonly __typename?: 'CreateUploadedFilesMutationResponse';
  readonly info: CreateInfo;
  readonly uploadedFiles: ReadonlyArray<UploadedFile>;
};

export type DateTimeAggregateSelection = {
  readonly __typename?: 'DateTimeAggregateSelection';
  readonly max: Maybe<Scalars['DateTime']['output']>;
  readonly min: Maybe<Scalars['DateTime']['output']>;
};

/** Filters for an aggregation of an DateTime input field */
export type DateTimeScalarAggregationFilters = {
  readonly max: InputMaybe<DateTimeScalarFilters>;
  readonly min: InputMaybe<DateTimeScalarFilters>;
};

/** DateTime filters */
export type DateTimeScalarFilters = {
  readonly eq: InputMaybe<Scalars['DateTime']['input']>;
  readonly gt: InputMaybe<Scalars['DateTime']['input']>;
  readonly gte: InputMaybe<Scalars['DateTime']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['DateTime']['input']>>;
  readonly lt: InputMaybe<Scalars['DateTime']['input']>;
  readonly lte: InputMaybe<Scalars['DateTime']['input']>;
};

/** DateTime mutations */
export type DateTimeScalarMutations = {
  readonly set: InputMaybe<Scalars['DateTime']['input']>;
};

/** Information about the number of nodes and relationships deleted during a delete mutation */
export type DeleteInfo = {
  readonly __typename?: 'DeleteInfo';
  readonly nodesDeleted: Scalars['Int']['output'];
  readonly relationshipsDeleted: Scalars['Int']['output'];
};

export type EntityGraphPayload = {
  readonly __typename?: 'EntityGraphPayload';
  readonly edges: Maybe<ReadonlyArray<GraphologyEdge>>;
  readonly entity: Maybe<Scalars['String']['output']>;
  readonly highlightedEdgeIds: Maybe<ReadonlyArray<Scalars['ID']['output']>>;
  readonly highlightedNodeIds: Maybe<ReadonlyArray<Scalars['ID']['output']>>;
  readonly nodes: Maybe<ReadonlyArray<GraphologyNode>>;
  readonly sources: Maybe<ReadonlyArray<SourceReference>>;
};

export type EntitySearchResult = {
  readonly __typename?: 'EntitySearchResult';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly label: Scalars['String']['output'];
  readonly score: Maybe<Scalars['Float']['output']>;
  readonly type: Scalars['String']['output'];
};

export type Equipment = {
  readonly __typename?: 'Equipment';
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly equipmentType: Maybe<Scalars['String']['output']>;
  readonly facilities: ReadonlyArray<Facility>;
  readonly facilitiesConnection: EquipmentFacilitiesConnection;
  readonly facilityName: Maybe<Scalars['String']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: EquipmentGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly manufacturer: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
};


export type EquipmentFacilitiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilitySort>>;
  where: InputMaybe<FacilityWhere>;
};


export type EquipmentFacilitiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectionSort>>;
  where: InputMaybe<EquipmentFacilitiesConnectionWhere>;
};


export type EquipmentGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type EquipmentGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectionSort>>;
  where: InputMaybe<EquipmentGraphChangesConnectionWhere>;
};

export type EquipmentAggregate = {
  readonly __typename?: 'EquipmentAggregate';
  readonly count: Count;
  readonly node: EquipmentAggregateNode;
};

export type EquipmentAggregateNode = {
  readonly __typename?: 'EquipmentAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly equipmentType: StringAggregateSelection;
  readonly facilityName: StringAggregateSelection;
  readonly manufacturer: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type EquipmentConnectInput = {
  readonly facilities: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectFieldInput>>;
};

export type EquipmentConnectWhere = {
  readonly node: EquipmentWhere;
};

export type EquipmentConnection = {
  readonly __typename?: 'EquipmentConnection';
  readonly aggregate: EquipmentAggregate;
  readonly edges: ReadonlyArray<EquipmentEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type EquipmentCreateInput = {
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly description: InputMaybe<Scalars['String']['input']>;
  readonly equipmentType: InputMaybe<Scalars['String']['input']>;
  readonly facilities: InputMaybe<EquipmentFacilitiesFieldInput>;
  readonly facilityName: InputMaybe<Scalars['String']['input']>;
  readonly graphChanges: InputMaybe<EquipmentGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly manufacturer: InputMaybe<Scalars['String']['input']>;
  readonly name: Scalars['String']['input'];
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
};

export type EquipmentDeleteInput = {
  readonly facilities: InputMaybe<ReadonlyArray<EquipmentFacilitiesDeleteFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<EquipmentGraphChangesDeleteFieldInput>>;
};

export type EquipmentDisconnectInput = {
  readonly facilities: InputMaybe<ReadonlyArray<EquipmentFacilitiesDisconnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<EquipmentGraphChangesDisconnectFieldInput>>;
};

export type EquipmentEdge = {
  readonly __typename?: 'EquipmentEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Equipment;
};

export type EquipmentFacilitiesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentFacilitiesAggregateInput>>;
  readonly NOT: InputMaybe<EquipmentFacilitiesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentFacilitiesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<EquipmentFacilitiesNodeAggregationWhereInput>;
};

export type EquipmentFacilitiesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<FacilityConnectWhere>;
};

export type EquipmentFacilitiesConnection = {
  readonly __typename?: 'EquipmentFacilitiesConnection';
  readonly aggregate: EquipmentFacilityFacilitiesAggregateSelection;
  readonly edges: ReadonlyArray<EquipmentFacilitiesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type EquipmentFacilitiesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<EquipmentFacilitiesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<EquipmentFacilitiesNodeAggregationWhereInput>;
};

export type EquipmentFacilitiesConnectionFilters = {
  /** Filter Equipment by aggregating results on related EquipmentFacilitiesConnections */
  readonly aggregate: InputMaybe<EquipmentFacilitiesConnectionAggregateInput>;
  /** Return Equipment where all of the related EquipmentFacilitiesConnections match this filter */
  readonly all: InputMaybe<EquipmentFacilitiesConnectionWhere>;
  /** Return Equipment where none of the related EquipmentFacilitiesConnections match this filter */
  readonly none: InputMaybe<EquipmentFacilitiesConnectionWhere>;
  /** Return Equipment where one of the related EquipmentFacilitiesConnections match this filter */
  readonly single: InputMaybe<EquipmentFacilitiesConnectionWhere>;
  /** Return Equipment where some of the related EquipmentFacilitiesConnections match this filter */
  readonly some: InputMaybe<EquipmentFacilitiesConnectionWhere>;
};

export type EquipmentFacilitiesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<FacilitySort>;
};

export type EquipmentFacilitiesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectionWhere>>;
  readonly NOT: InputMaybe<EquipmentFacilitiesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<FacilityWhere>;
};

export type EquipmentFacilitiesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: FacilityCreateInput;
};

export type EquipmentFacilitiesDeleteFieldInput = {
  readonly delete: InputMaybe<FacilityDeleteInput>;
  readonly where: InputMaybe<EquipmentFacilitiesConnectionWhere>;
};

export type EquipmentFacilitiesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<FacilityDisconnectInput>;
  readonly where: InputMaybe<EquipmentFacilitiesConnectionWhere>;
};

export type EquipmentFacilitiesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<EquipmentFacilitiesCreateFieldInput>>;
};

export type EquipmentFacilitiesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentFacilitiesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<EquipmentFacilitiesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentFacilitiesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly facilityType: InputMaybe<StringScalarAggregationFilters>;
  readonly location: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type EquipmentFacilitiesRelationship = {
  readonly __typename?: 'EquipmentFacilitiesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Facility;
  readonly properties: EvidenceProperties;
};

export type EquipmentFacilitiesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<FacilityUpdateInput>;
  readonly where: InputMaybe<EquipmentFacilitiesConnectionWhere>;
};

export type EquipmentFacilitiesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<EquipmentFacilitiesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<EquipmentFacilitiesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<EquipmentFacilitiesDisconnectFieldInput>>;
  readonly update: InputMaybe<EquipmentFacilitiesUpdateConnectionInput>;
};

export type EquipmentFacilityFacilitiesAggregateSelection = {
  readonly __typename?: 'EquipmentFacilityFacilitiesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<EquipmentFacilityFacilitiesEdgeAggregateSelection>;
  readonly node: Maybe<EquipmentFacilityFacilitiesNodeAggregateSelection>;
};

export type EquipmentFacilityFacilitiesEdgeAggregateSelection = {
  readonly __typename?: 'EquipmentFacilityFacilitiesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type EquipmentFacilityFacilitiesNodeAggregateSelection = {
  readonly __typename?: 'EquipmentFacilityFacilitiesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly facilityType: StringAggregateSelection;
  readonly location: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type EquipmentGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'EquipmentGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<EquipmentGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<EquipmentGraphChangeGraphChangesNodeAggregateSelection>;
};

export type EquipmentGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'EquipmentGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type EquipmentGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'EquipmentGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type EquipmentGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<EquipmentGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<EquipmentGraphChangesNodeAggregationWhereInput>;
};

export type EquipmentGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type EquipmentGraphChangesConnection = {
  readonly __typename?: 'EquipmentGraphChangesConnection';
  readonly aggregate: EquipmentGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<EquipmentGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type EquipmentGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<EquipmentGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<EquipmentGraphChangesNodeAggregationWhereInput>;
};

export type EquipmentGraphChangesConnectionFilters = {
  /** Filter Equipment by aggregating results on related EquipmentGraphChangesConnections */
  readonly aggregate: InputMaybe<EquipmentGraphChangesConnectionAggregateInput>;
  /** Return Equipment where all of the related EquipmentGraphChangesConnections match this filter */
  readonly all: InputMaybe<EquipmentGraphChangesConnectionWhere>;
  /** Return Equipment where none of the related EquipmentGraphChangesConnections match this filter */
  readonly none: InputMaybe<EquipmentGraphChangesConnectionWhere>;
  /** Return Equipment where one of the related EquipmentGraphChangesConnections match this filter */
  readonly single: InputMaybe<EquipmentGraphChangesConnectionWhere>;
  /** Return Equipment where some of the related EquipmentGraphChangesConnections match this filter */
  readonly some: InputMaybe<EquipmentGraphChangesConnectionWhere>;
};

export type EquipmentGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type EquipmentGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<EquipmentGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type EquipmentGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type EquipmentGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<EquipmentGraphChangesConnectionWhere>;
};

export type EquipmentGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<EquipmentGraphChangesConnectionWhere>;
};

export type EquipmentGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<EquipmentGraphChangesCreateFieldInput>>;
};

export type EquipmentGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<EquipmentGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type EquipmentGraphChangesRelationship = {
  readonly __typename?: 'EquipmentGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type EquipmentGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<EquipmentGraphChangesConnectionWhere>;
};

export type EquipmentGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<EquipmentGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<EquipmentGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<EquipmentGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<EquipmentGraphChangesUpdateConnectionInput>;
};

export type EquipmentRelationshipFilters = {
  /** Filter type where all of the related Equipment match this filter */
  readonly all: InputMaybe<EquipmentWhere>;
  /** Filter type where none of the related Equipment match this filter */
  readonly none: InputMaybe<EquipmentWhere>;
  /** Filter type where one of the related Equipment match this filter */
  readonly single: InputMaybe<EquipmentWhere>;
  /** Filter type where some of the related Equipment match this filter */
  readonly some: InputMaybe<EquipmentWhere>;
};

/** Fields to sort Equipment by. The order in which sorts are applied is not guaranteed when specifying many fields in one EquipmentSort object. */
export type EquipmentSort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly description: InputMaybe<SortDirection>;
  readonly equipmentType: InputMaybe<SortDirection>;
  readonly facilityName: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly manufacturer: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type EquipmentUpdateInput = {
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly description: InputMaybe<StringScalarMutations>;
  readonly equipmentType: InputMaybe<StringScalarMutations>;
  readonly facilities: InputMaybe<ReadonlyArray<EquipmentFacilitiesUpdateFieldInput>>;
  readonly facilityName: InputMaybe<StringScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<EquipmentGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly manufacturer: InputMaybe<StringScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
};

export type EquipmentWhere = {
  readonly AND: InputMaybe<ReadonlyArray<EquipmentWhere>>;
  readonly NOT: InputMaybe<EquipmentWhere>;
  readonly OR: InputMaybe<ReadonlyArray<EquipmentWhere>>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly description: InputMaybe<StringScalarFilters>;
  readonly equipmentType: InputMaybe<StringScalarFilters>;
  readonly facilities: InputMaybe<FacilityRelationshipFilters>;
  readonly facilitiesConnection: InputMaybe<EquipmentFacilitiesConnectionFilters>;
  readonly facilityName: InputMaybe<StringScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<EquipmentGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly manufacturer: InputMaybe<StringScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
};

/**
 * The edge properties for the following fields:
 * * Equipment.facilities
 * * Equipment.graphChanges
 * * Experiment.materials
 * * Experiment.processes
 * * Experiment.outputs
 * * Experiment.publications
 * * Experiment.validators
 * * Experiment.contradicts
 * * Experiment.contradictedBy
 * * Experiment.graphChanges
 * * Expert.validatedExperiments
 * * Expert.validatedPublications
 * * Expert.graphChanges
 * * Facility.processes
 * * Facility.equipment
 * * Facility.graphChanges
 * * Material.usedByExperiments
 * * Material.usedByProcesses
 * * Material.graphChanges
 * * Process.experiments
 * * Process.materials
 * * Process.facilities
 * * Process.graphChanges
 * * Property.producedByExperiments
 * * Property.graphChanges
 * * Publication.describedExperiments
 * * Publication.uploadedFiles
 * * Publication.validators
 * * Publication.graphChanges
 * * UploadedFile.publications
 * * GraphChange.affectedMaterials
 * * GraphChange.affectedProcesses
 * * GraphChange.affectedEquipment
 * * GraphChange.affectedProperties
 * * GraphChange.affectedExperiments
 * * GraphChange.affectedPublications
 * * GraphChange.affectedExperts
 * * GraphChange.affectedFacilities
 */
export type EvidenceProperties = {
  readonly __typename?: 'EvidenceProperties';
  readonly confidence: Maybe<Scalars['Float']['output']>;
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly createdBy: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly sourceLocator: Maybe<Scalars['String']['output']>;
  readonly sourcePage: Maybe<Scalars['Int']['output']>;
  readonly sourceText: Maybe<Scalars['String']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
};

export type EvidencePropertiesAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<EvidencePropertiesAggregationWhereInput>>;
  readonly NOT: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<EvidencePropertiesAggregationWhereInput>>;
  readonly confidence: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly sourceLocator: InputMaybe<StringScalarAggregationFilters>;
  readonly sourcePage: InputMaybe<IntScalarAggregationFilters>;
  readonly sourceText: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type EvidencePropertiesCreateInput = {
  readonly confidence: InputMaybe<Scalars['Float']['input']>;
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly createdBy: InputMaybe<Scalars['String']['input']>;
  readonly id: Scalars['ID']['input'];
  readonly sourceLocator: InputMaybe<Scalars['String']['input']>;
  readonly sourcePage: InputMaybe<Scalars['Int']['input']>;
  readonly sourceText: InputMaybe<Scalars['String']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
};

export type EvidencePropertiesSort = {
  readonly confidence: InputMaybe<SortDirection>;
  readonly createdAt: InputMaybe<SortDirection>;
  readonly createdBy: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly sourceLocator: InputMaybe<SortDirection>;
  readonly sourcePage: InputMaybe<SortDirection>;
  readonly sourceText: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type EvidencePropertiesUpdateInput = {
  readonly confidence: InputMaybe<FloatScalarMutations>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly createdBy: InputMaybe<StringScalarMutations>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly sourceLocator: InputMaybe<StringScalarMutations>;
  readonly sourcePage: InputMaybe<IntScalarMutations>;
  readonly sourceText: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
};

export type EvidencePropertiesWhere = {
  readonly AND: InputMaybe<ReadonlyArray<EvidencePropertiesWhere>>;
  readonly NOT: InputMaybe<EvidencePropertiesWhere>;
  readonly OR: InputMaybe<ReadonlyArray<EvidencePropertiesWhere>>;
  readonly confidence: InputMaybe<FloatScalarFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly createdBy: InputMaybe<StringScalarFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly sourceLocator: InputMaybe<StringScalarFilters>;
  readonly sourcePage: InputMaybe<IntScalarFilters>;
  readonly sourceText: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
};

export type Experiment = {
  readonly __typename?: 'Experiment';
  readonly conclusion: Maybe<Scalars['String']['output']>;
  readonly confidenceLevel: Maybe<Scalars['Float']['output']>;
  readonly contradictedBy: ReadonlyArray<Experiment>;
  readonly contradictedByConnection: ExperimentContradictedByConnection;
  readonly contradicts: ReadonlyArray<Experiment>;
  readonly contradictsConnection: ExperimentContradictsConnection;
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly effectDescription: Maybe<Scalars['String']['output']>;
  readonly effectValue: Maybe<Scalars['Float']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: ExperimentGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly label: Scalars['String']['output'];
  readonly materials: ReadonlyArray<Material>;
  readonly materialsConnection: ExperimentMaterialsConnection;
  readonly outputs: ReadonlyArray<Property>;
  readonly outputsConnection: ExperimentOutputsConnection;
  readonly processes: ReadonlyArray<Process>;
  readonly processesConnection: ExperimentProcessesConnection;
  readonly publications: ReadonlyArray<Publication>;
  readonly publicationsConnection: ExperimentPublicationsConnection;
  readonly result: Maybe<Scalars['String']['output']>;
  readonly status: Maybe<Scalars['String']['output']>;
  readonly title: Maybe<Scalars['String']['output']>;
  readonly unit: Maybe<Scalars['String']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly validators: ReadonlyArray<Expert>;
  readonly validatorsConnection: ExperimentValidatorsConnection;
  readonly valueAfter: Maybe<Scalars['Float']['output']>;
  readonly valueBefore: Maybe<Scalars['Float']['output']>;
  readonly year: Maybe<Scalars['Int']['output']>;
};


export type ExperimentContradictedByArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type ExperimentContradictedByConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectionSort>>;
  where: InputMaybe<ExperimentContradictedByConnectionWhere>;
};


export type ExperimentContradictsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type ExperimentContradictsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentContradictsConnectionSort>>;
  where: InputMaybe<ExperimentContradictsConnectionWhere>;
};


export type ExperimentGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type ExperimentGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectionSort>>;
  where: InputMaybe<ExperimentGraphChangesConnectionWhere>;
};


export type ExperimentMaterialsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialSort>>;
  where: InputMaybe<MaterialWhere>;
};


export type ExperimentMaterialsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectionSort>>;
  where: InputMaybe<ExperimentMaterialsConnectionWhere>;
};


export type ExperimentOutputsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertySort>>;
  where: InputMaybe<PropertyWhere>;
};


export type ExperimentOutputsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentOutputsConnectionSort>>;
  where: InputMaybe<ExperimentOutputsConnectionWhere>;
};


export type ExperimentProcessesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type ExperimentProcessesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentProcessesConnectionSort>>;
  where: InputMaybe<ExperimentProcessesConnectionWhere>;
};


export type ExperimentPublicationsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type ExperimentPublicationsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectionSort>>;
  where: InputMaybe<ExperimentPublicationsConnectionWhere>;
};


export type ExperimentValidatorsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertSort>>;
  where: InputMaybe<ExpertWhere>;
};


export type ExperimentValidatorsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectionSort>>;
  where: InputMaybe<ExperimentValidatorsConnectionWhere>;
};

export type ExperimentAggregate = {
  readonly __typename?: 'ExperimentAggregate';
  readonly count: Count;
  readonly node: ExperimentAggregateNode;
};

export type ExperimentAggregateNode = {
  readonly __typename?: 'ExperimentAggregateNode';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExperimentComparisonPayload = {
  readonly __typename?: 'ExperimentComparisonPayload';
  readonly commonFields: Maybe<ReadonlyArray<Scalars['String']['output']>>;
  readonly differences: Maybe<ReadonlyArray<Scalars['String']['output']>>;
  readonly edges: Maybe<ReadonlyArray<GraphologyEdge>>;
  readonly effectDelta: Maybe<Scalars['Float']['output']>;
  readonly experimentA: Maybe<Experiment>;
  readonly experimentB: Maybe<Experiment>;
  readonly highlightedEdgeIds: Maybe<ReadonlyArray<Scalars['ID']['output']>>;
  readonly highlightedNodeIds: Maybe<ReadonlyArray<Scalars['ID']['output']>>;
  readonly nodes: Maybe<ReadonlyArray<GraphologyNode>>;
  readonly sources: Maybe<ReadonlyArray<SourceReference>>;
};

export type ExperimentConnectInput = {
  readonly contradictedBy: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectFieldInput>>;
  readonly contradicts: InputMaybe<ReadonlyArray<ExperimentContradictsConnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectFieldInput>>;
  readonly outputs: InputMaybe<ReadonlyArray<ExperimentOutputsConnectFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<ExperimentProcessesConnectFieldInput>>;
  readonly publications: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectFieldInput>>;
};

export type ExperimentConnectWhere = {
  readonly node: ExperimentWhere;
};

export type ExperimentContradictedByAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictedByAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentContradictedByAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictedByAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentContradictedByNodeAggregationWhereInput>;
};

export type ExperimentContradictedByConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type ExperimentContradictedByConnection = {
  readonly __typename?: 'ExperimentContradictedByConnection';
  readonly aggregate: ExperimentExperimentContradictedByAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentContradictedByRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentContradictedByConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentContradictedByConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentContradictedByNodeAggregationWhereInput>;
};

export type ExperimentContradictedByConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentContradictedByConnections */
  readonly aggregate: InputMaybe<ExperimentContradictedByConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentContradictedByConnections match this filter */
  readonly all: InputMaybe<ExperimentContradictedByConnectionWhere>;
  /** Return Experiments where none of the related ExperimentContradictedByConnections match this filter */
  readonly none: InputMaybe<ExperimentContradictedByConnectionWhere>;
  /** Return Experiments where one of the related ExperimentContradictedByConnections match this filter */
  readonly single: InputMaybe<ExperimentContradictedByConnectionWhere>;
  /** Return Experiments where some of the related ExperimentContradictedByConnections match this filter */
  readonly some: InputMaybe<ExperimentContradictedByConnectionWhere>;
};

export type ExperimentContradictedByConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type ExperimentContradictedByConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentContradictedByConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type ExperimentContradictedByCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type ExperimentContradictedByDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<ExperimentContradictedByConnectionWhere>;
};

export type ExperimentContradictedByDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<ExperimentContradictedByConnectionWhere>;
};

export type ExperimentContradictedByFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentContradictedByCreateFieldInput>>;
};

export type ExperimentContradictedByNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictedByNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentContradictedByNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictedByNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ExperimentContradictedByRelationship = {
  readonly __typename?: 'ExperimentContradictedByRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type ExperimentContradictedByUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<ExperimentContradictedByConnectionWhere>;
};

export type ExperimentContradictedByUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentContradictedByConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentContradictedByCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentContradictedByDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentContradictedByDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentContradictedByUpdateConnectionInput>;
};

export type ExperimentContradictsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictsAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentContradictsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentContradictsNodeAggregationWhereInput>;
};

export type ExperimentContradictsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type ExperimentContradictsConnection = {
  readonly __typename?: 'ExperimentContradictsConnection';
  readonly aggregate: ExperimentExperimentContradictsAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentContradictsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentContradictsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentContradictsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentContradictsNodeAggregationWhereInput>;
};

export type ExperimentContradictsConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentContradictsConnections */
  readonly aggregate: InputMaybe<ExperimentContradictsConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentContradictsConnections match this filter */
  readonly all: InputMaybe<ExperimentContradictsConnectionWhere>;
  /** Return Experiments where none of the related ExperimentContradictsConnections match this filter */
  readonly none: InputMaybe<ExperimentContradictsConnectionWhere>;
  /** Return Experiments where one of the related ExperimentContradictsConnections match this filter */
  readonly single: InputMaybe<ExperimentContradictsConnectionWhere>;
  /** Return Experiments where some of the related ExperimentContradictsConnections match this filter */
  readonly some: InputMaybe<ExperimentContradictsConnectionWhere>;
};

export type ExperimentContradictsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type ExperimentContradictsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictsConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentContradictsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type ExperimentContradictsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type ExperimentContradictsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<ExperimentContradictsConnectionWhere>;
};

export type ExperimentContradictsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<ExperimentContradictsConnectionWhere>;
};

export type ExperimentContradictsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentContradictsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentContradictsCreateFieldInput>>;
};

export type ExperimentContradictsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentContradictsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentContradictsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentContradictsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ExperimentContradictsRelationship = {
  readonly __typename?: 'ExperimentContradictsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type ExperimentContradictsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<ExperimentContradictsConnectionWhere>;
};

export type ExperimentContradictsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentContradictsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentContradictsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentContradictsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentContradictsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentContradictsUpdateConnectionInput>;
};

export type ExperimentCreateInput = {
  readonly conclusion: InputMaybe<Scalars['String']['input']>;
  readonly confidenceLevel: InputMaybe<Scalars['Float']['input']>;
  readonly contradictedBy: InputMaybe<ExperimentContradictedByFieldInput>;
  readonly contradicts: InputMaybe<ExperimentContradictsFieldInput>;
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly effectDescription: InputMaybe<Scalars['String']['input']>;
  readonly effectValue: InputMaybe<Scalars['Float']['input']>;
  readonly graphChanges: InputMaybe<ExperimentGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly label: Scalars['String']['input'];
  readonly materials: InputMaybe<ExperimentMaterialsFieldInput>;
  readonly outputs: InputMaybe<ExperimentOutputsFieldInput>;
  readonly processes: InputMaybe<ExperimentProcessesFieldInput>;
  readonly publications: InputMaybe<ExperimentPublicationsFieldInput>;
  readonly result: InputMaybe<Scalars['String']['input']>;
  readonly status: InputMaybe<Scalars['String']['input']>;
  readonly title: InputMaybe<Scalars['String']['input']>;
  readonly unit: InputMaybe<Scalars['String']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly validators: InputMaybe<ExperimentValidatorsFieldInput>;
  readonly valueAfter: InputMaybe<Scalars['Float']['input']>;
  readonly valueBefore: InputMaybe<Scalars['Float']['input']>;
  readonly year: InputMaybe<Scalars['Int']['input']>;
};

export type ExperimentDeleteInput = {
  readonly contradictedBy: InputMaybe<ReadonlyArray<ExperimentContradictedByDeleteFieldInput>>;
  readonly contradicts: InputMaybe<ReadonlyArray<ExperimentContradictsDeleteFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ExperimentGraphChangesDeleteFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ExperimentMaterialsDeleteFieldInput>>;
  readonly outputs: InputMaybe<ReadonlyArray<ExperimentOutputsDeleteFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<ExperimentProcessesDeleteFieldInput>>;
  readonly publications: InputMaybe<ReadonlyArray<ExperimentPublicationsDeleteFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<ExperimentValidatorsDeleteFieldInput>>;
};

export type ExperimentDisconnectInput = {
  readonly contradictedBy: InputMaybe<ReadonlyArray<ExperimentContradictedByDisconnectFieldInput>>;
  readonly contradicts: InputMaybe<ReadonlyArray<ExperimentContradictsDisconnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ExperimentGraphChangesDisconnectFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ExperimentMaterialsDisconnectFieldInput>>;
  readonly outputs: InputMaybe<ReadonlyArray<ExperimentOutputsDisconnectFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<ExperimentProcessesDisconnectFieldInput>>;
  readonly publications: InputMaybe<ReadonlyArray<ExperimentPublicationsDisconnectFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<ExperimentValidatorsDisconnectFieldInput>>;
};

export type ExperimentEdge = {
  readonly __typename?: 'ExperimentEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
};

export type ExperimentExperimentContradictedByAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictedByAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentExperimentContradictedByEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentExperimentContradictedByNodeAggregateSelection>;
};

export type ExperimentExperimentContradictedByEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictedByEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentExperimentContradictedByNodeAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictedByNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExperimentExperimentContradictsAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentExperimentContradictsEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentExperimentContradictsNodeAggregateSelection>;
};

export type ExperimentExperimentContradictsEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentExperimentContradictsNodeAggregateSelection = {
  readonly __typename?: 'ExperimentExperimentContradictsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExperimentExpertValidatorsAggregateSelection = {
  readonly __typename?: 'ExperimentExpertValidatorsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentExpertValidatorsEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentExpertValidatorsNodeAggregateSelection>;
};

export type ExperimentExpertValidatorsEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentExpertValidatorsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentExpertValidatorsNodeAggregateSelection = {
  readonly __typename?: 'ExperimentExpertValidatorsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly organization: StringAggregateSelection;
  readonly role: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'ExperimentGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentGraphChangeGraphChangesNodeAggregateSelection>;
};

export type ExperimentGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'ExperimentGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type ExperimentGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentGraphChangesNodeAggregationWhereInput>;
};

export type ExperimentGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type ExperimentGraphChangesConnection = {
  readonly __typename?: 'ExperimentGraphChangesConnection';
  readonly aggregate: ExperimentGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentGraphChangesNodeAggregationWhereInput>;
};

export type ExperimentGraphChangesConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentGraphChangesConnections */
  readonly aggregate: InputMaybe<ExperimentGraphChangesConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentGraphChangesConnections match this filter */
  readonly all: InputMaybe<ExperimentGraphChangesConnectionWhere>;
  /** Return Experiments where none of the related ExperimentGraphChangesConnections match this filter */
  readonly none: InputMaybe<ExperimentGraphChangesConnectionWhere>;
  /** Return Experiments where one of the related ExperimentGraphChangesConnections match this filter */
  readonly single: InputMaybe<ExperimentGraphChangesConnectionWhere>;
  /** Return Experiments where some of the related ExperimentGraphChangesConnections match this filter */
  readonly some: InputMaybe<ExperimentGraphChangesConnectionWhere>;
};

export type ExperimentGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type ExperimentGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type ExperimentGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type ExperimentGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<ExperimentGraphChangesConnectionWhere>;
};

export type ExperimentGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<ExperimentGraphChangesConnectionWhere>;
};

export type ExperimentGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentGraphChangesCreateFieldInput>>;
};

export type ExperimentGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type ExperimentGraphChangesRelationship = {
  readonly __typename?: 'ExperimentGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type ExperimentGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<ExperimentGraphChangesConnectionWhere>;
};

export type ExperimentGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentGraphChangesUpdateConnectionInput>;
};

export type ExperimentMaterialMaterialsAggregateSelection = {
  readonly __typename?: 'ExperimentMaterialMaterialsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentMaterialMaterialsEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentMaterialMaterialsNodeAggregateSelection>;
};

export type ExperimentMaterialMaterialsEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentMaterialMaterialsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentMaterialMaterialsNodeAggregateSelection = {
  readonly __typename?: 'ExperimentMaterialMaterialsNodeAggregateSelection';
  readonly category: StringAggregateSelection;
  readonly composition: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentMaterialsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentMaterialsAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentMaterialsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentMaterialsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentMaterialsNodeAggregationWhereInput>;
};

export type ExperimentMaterialsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<MaterialConnectWhere>;
};

export type ExperimentMaterialsConnection = {
  readonly __typename?: 'ExperimentMaterialsConnection';
  readonly aggregate: ExperimentMaterialMaterialsAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentMaterialsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentMaterialsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentMaterialsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentMaterialsNodeAggregationWhereInput>;
};

export type ExperimentMaterialsConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentMaterialsConnections */
  readonly aggregate: InputMaybe<ExperimentMaterialsConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentMaterialsConnections match this filter */
  readonly all: InputMaybe<ExperimentMaterialsConnectionWhere>;
  /** Return Experiments where none of the related ExperimentMaterialsConnections match this filter */
  readonly none: InputMaybe<ExperimentMaterialsConnectionWhere>;
  /** Return Experiments where one of the related ExperimentMaterialsConnections match this filter */
  readonly single: InputMaybe<ExperimentMaterialsConnectionWhere>;
  /** Return Experiments where some of the related ExperimentMaterialsConnections match this filter */
  readonly some: InputMaybe<ExperimentMaterialsConnectionWhere>;
};

export type ExperimentMaterialsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<MaterialSort>;
};

export type ExperimentMaterialsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentMaterialsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<MaterialWhere>;
};

export type ExperimentMaterialsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: MaterialCreateInput;
};

export type ExperimentMaterialsDeleteFieldInput = {
  readonly delete: InputMaybe<MaterialDeleteInput>;
  readonly where: InputMaybe<ExperimentMaterialsConnectionWhere>;
};

export type ExperimentMaterialsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<MaterialDisconnectInput>;
  readonly where: InputMaybe<ExperimentMaterialsConnectionWhere>;
};

export type ExperimentMaterialsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentMaterialsCreateFieldInput>>;
};

export type ExperimentMaterialsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentMaterialsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentMaterialsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentMaterialsNodeAggregationWhereInput>>;
  readonly category: InputMaybe<StringScalarAggregationFilters>;
  readonly composition: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type ExperimentMaterialsRelationship = {
  readonly __typename?: 'ExperimentMaterialsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Material;
  readonly properties: EvidenceProperties;
};

export type ExperimentMaterialsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<MaterialUpdateInput>;
  readonly where: InputMaybe<ExperimentMaterialsConnectionWhere>;
};

export type ExperimentMaterialsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentMaterialsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentMaterialsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentMaterialsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentMaterialsUpdateConnectionInput>;
};

export type ExperimentOutputsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentOutputsAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentOutputsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentOutputsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentOutputsNodeAggregationWhereInput>;
};

export type ExperimentOutputsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PropertyConnectWhere>;
};

export type ExperimentOutputsConnection = {
  readonly __typename?: 'ExperimentOutputsConnection';
  readonly aggregate: ExperimentPropertyOutputsAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentOutputsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentOutputsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentOutputsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentOutputsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentOutputsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentOutputsNodeAggregationWhereInput>;
};

export type ExperimentOutputsConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentOutputsConnections */
  readonly aggregate: InputMaybe<ExperimentOutputsConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentOutputsConnections match this filter */
  readonly all: InputMaybe<ExperimentOutputsConnectionWhere>;
  /** Return Experiments where none of the related ExperimentOutputsConnections match this filter */
  readonly none: InputMaybe<ExperimentOutputsConnectionWhere>;
  /** Return Experiments where one of the related ExperimentOutputsConnections match this filter */
  readonly single: InputMaybe<ExperimentOutputsConnectionWhere>;
  /** Return Experiments where some of the related ExperimentOutputsConnections match this filter */
  readonly some: InputMaybe<ExperimentOutputsConnectionWhere>;
};

export type ExperimentOutputsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PropertySort>;
};

export type ExperimentOutputsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentOutputsConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentOutputsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentOutputsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PropertyWhere>;
};

export type ExperimentOutputsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PropertyCreateInput;
};

export type ExperimentOutputsDeleteFieldInput = {
  readonly delete: InputMaybe<PropertyDeleteInput>;
  readonly where: InputMaybe<ExperimentOutputsConnectionWhere>;
};

export type ExperimentOutputsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PropertyDisconnectInput>;
  readonly where: InputMaybe<ExperimentOutputsConnectionWhere>;
};

export type ExperimentOutputsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentOutputsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentOutputsCreateFieldInput>>;
};

export type ExperimentOutputsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentOutputsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentOutputsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentOutputsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly propertyType: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly value: InputMaybe<FloatScalarAggregationFilters>;
};

export type ExperimentOutputsRelationship = {
  readonly __typename?: 'ExperimentOutputsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Property;
  readonly properties: EvidenceProperties;
};

export type ExperimentOutputsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PropertyUpdateInput>;
  readonly where: InputMaybe<ExperimentOutputsConnectionWhere>;
};

export type ExperimentOutputsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentOutputsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentOutputsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentOutputsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentOutputsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentOutputsUpdateConnectionInput>;
};

export type ExperimentProcessProcessesAggregateSelection = {
  readonly __typename?: 'ExperimentProcessProcessesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentProcessProcessesEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentProcessProcessesNodeAggregateSelection>;
};

export type ExperimentProcessProcessesEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentProcessProcessesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentProcessProcessesNodeAggregateSelection = {
  readonly __typename?: 'ExperimentProcessProcessesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly duration: FloatAggregateSelection;
  readonly medium: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly pressure: FloatAggregateSelection;
  readonly processType: StringAggregateSelection;
  readonly temperature: FloatAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentProcessesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentProcessesAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentProcessesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentProcessesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentProcessesNodeAggregationWhereInput>;
};

export type ExperimentProcessesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ProcessConnectWhere>;
};

export type ExperimentProcessesConnection = {
  readonly __typename?: 'ExperimentProcessesConnection';
  readonly aggregate: ExperimentProcessProcessesAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentProcessesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentProcessesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentProcessesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentProcessesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentProcessesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentProcessesNodeAggregationWhereInput>;
};

export type ExperimentProcessesConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentProcessesConnections */
  readonly aggregate: InputMaybe<ExperimentProcessesConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentProcessesConnections match this filter */
  readonly all: InputMaybe<ExperimentProcessesConnectionWhere>;
  /** Return Experiments where none of the related ExperimentProcessesConnections match this filter */
  readonly none: InputMaybe<ExperimentProcessesConnectionWhere>;
  /** Return Experiments where one of the related ExperimentProcessesConnections match this filter */
  readonly single: InputMaybe<ExperimentProcessesConnectionWhere>;
  /** Return Experiments where some of the related ExperimentProcessesConnections match this filter */
  readonly some: InputMaybe<ExperimentProcessesConnectionWhere>;
};

export type ExperimentProcessesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ProcessSort>;
};

export type ExperimentProcessesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentProcessesConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentProcessesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentProcessesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ProcessWhere>;
};

export type ExperimentProcessesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ProcessCreateInput;
};

export type ExperimentProcessesDeleteFieldInput = {
  readonly delete: InputMaybe<ProcessDeleteInput>;
  readonly where: InputMaybe<ExperimentProcessesConnectionWhere>;
};

export type ExperimentProcessesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ProcessDisconnectInput>;
  readonly where: InputMaybe<ExperimentProcessesConnectionWhere>;
};

export type ExperimentProcessesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentProcessesCreateFieldInput>>;
};

export type ExperimentProcessesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentProcessesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentProcessesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentProcessesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly duration: InputMaybe<FloatScalarAggregationFilters>;
  readonly medium: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly pressure: InputMaybe<FloatScalarAggregationFilters>;
  readonly processType: InputMaybe<StringScalarAggregationFilters>;
  readonly temperature: InputMaybe<FloatScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type ExperimentProcessesRelationship = {
  readonly __typename?: 'ExperimentProcessesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Process;
  readonly properties: EvidenceProperties;
};

export type ExperimentProcessesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ProcessUpdateInput>;
  readonly where: InputMaybe<ExperimentProcessesConnectionWhere>;
};

export type ExperimentProcessesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentProcessesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentProcessesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentProcessesDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentProcessesUpdateConnectionInput>;
};

export type ExperimentPropertyOutputsAggregateSelection = {
  readonly __typename?: 'ExperimentPropertyOutputsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentPropertyOutputsEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentPropertyOutputsNodeAggregateSelection>;
};

export type ExperimentPropertyOutputsEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentPropertyOutputsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentPropertyOutputsNodeAggregateSelection = {
  readonly __typename?: 'ExperimentPropertyOutputsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly propertyType: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly value: FloatAggregateSelection;
};

export type ExperimentPublicationPublicationsAggregateSelection = {
  readonly __typename?: 'ExperimentPublicationPublicationsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExperimentPublicationPublicationsEdgeAggregateSelection>;
  readonly node: Maybe<ExperimentPublicationPublicationsNodeAggregateSelection>;
};

export type ExperimentPublicationPublicationsEdgeAggregateSelection = {
  readonly __typename?: 'ExperimentPublicationPublicationsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExperimentPublicationPublicationsNodeAggregateSelection = {
  readonly __typename?: 'ExperimentPublicationPublicationsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly doi: StringAggregateSelection;
  readonly fileKey: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sourceType: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly url: StringAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExperimentPublicationsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentPublicationsAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentPublicationsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentPublicationsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentPublicationsNodeAggregationWhereInput>;
};

export type ExperimentPublicationsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PublicationConnectWhere>;
};

export type ExperimentPublicationsConnection = {
  readonly __typename?: 'ExperimentPublicationsConnection';
  readonly aggregate: ExperimentPublicationPublicationsAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentPublicationsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentPublicationsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentPublicationsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentPublicationsNodeAggregationWhereInput>;
};

export type ExperimentPublicationsConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentPublicationsConnections */
  readonly aggregate: InputMaybe<ExperimentPublicationsConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentPublicationsConnections match this filter */
  readonly all: InputMaybe<ExperimentPublicationsConnectionWhere>;
  /** Return Experiments where none of the related ExperimentPublicationsConnections match this filter */
  readonly none: InputMaybe<ExperimentPublicationsConnectionWhere>;
  /** Return Experiments where one of the related ExperimentPublicationsConnections match this filter */
  readonly single: InputMaybe<ExperimentPublicationsConnectionWhere>;
  /** Return Experiments where some of the related ExperimentPublicationsConnections match this filter */
  readonly some: InputMaybe<ExperimentPublicationsConnectionWhere>;
};

export type ExperimentPublicationsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PublicationSort>;
};

export type ExperimentPublicationsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentPublicationsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PublicationWhere>;
};

export type ExperimentPublicationsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PublicationCreateInput;
};

export type ExperimentPublicationsDeleteFieldInput = {
  readonly delete: InputMaybe<PublicationDeleteInput>;
  readonly where: InputMaybe<ExperimentPublicationsConnectionWhere>;
};

export type ExperimentPublicationsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PublicationDisconnectInput>;
  readonly where: InputMaybe<ExperimentPublicationsConnectionWhere>;
};

export type ExperimentPublicationsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentPublicationsCreateFieldInput>>;
};

export type ExperimentPublicationsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentPublicationsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentPublicationsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentPublicationsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly doi: InputMaybe<StringScalarAggregationFilters>;
  readonly fileKey: InputMaybe<StringScalarAggregationFilters>;
  readonly s3Bucket: InputMaybe<StringScalarAggregationFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarAggregationFilters>;
  readonly sourceType: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly url: InputMaybe<StringScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ExperimentPublicationsRelationship = {
  readonly __typename?: 'ExperimentPublicationsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Publication;
  readonly properties: EvidenceProperties;
};

export type ExperimentPublicationsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PublicationUpdateInput>;
  readonly where: InputMaybe<ExperimentPublicationsConnectionWhere>;
};

export type ExperimentPublicationsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentPublicationsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentPublicationsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentPublicationsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentPublicationsUpdateConnectionInput>;
};

export type ExperimentRelationshipFilters = {
  /** Filter type where all of the related Experiments match this filter */
  readonly all: InputMaybe<ExperimentWhere>;
  /** Filter type where none of the related Experiments match this filter */
  readonly none: InputMaybe<ExperimentWhere>;
  /** Filter type where one of the related Experiments match this filter */
  readonly single: InputMaybe<ExperimentWhere>;
  /** Filter type where some of the related Experiments match this filter */
  readonly some: InputMaybe<ExperimentWhere>;
};

export type ExperimentSearchPayload = {
  readonly __typename?: 'ExperimentSearchPayload';
  readonly experiments: Maybe<ReadonlyArray<Experiment>>;
  readonly sources: Maybe<ReadonlyArray<SourceReference>>;
};

/** Fields to sort Experiments by. The order in which sorts are applied is not guaranteed when specifying many fields in one ExperimentSort object. */
export type ExperimentSort = {
  readonly conclusion: InputMaybe<SortDirection>;
  readonly confidenceLevel: InputMaybe<SortDirection>;
  readonly createdAt: InputMaybe<SortDirection>;
  readonly effectDescription: InputMaybe<SortDirection>;
  readonly effectValue: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly label: InputMaybe<SortDirection>;
  readonly result: InputMaybe<SortDirection>;
  readonly status: InputMaybe<SortDirection>;
  readonly title: InputMaybe<SortDirection>;
  readonly unit: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
  readonly valueAfter: InputMaybe<SortDirection>;
  readonly valueBefore: InputMaybe<SortDirection>;
  readonly year: InputMaybe<SortDirection>;
};

export type ExperimentUpdateInput = {
  readonly conclusion: InputMaybe<StringScalarMutations>;
  readonly confidenceLevel: InputMaybe<FloatScalarMutations>;
  readonly contradictedBy: InputMaybe<ReadonlyArray<ExperimentContradictedByUpdateFieldInput>>;
  readonly contradicts: InputMaybe<ReadonlyArray<ExperimentContradictsUpdateFieldInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly effectDescription: InputMaybe<StringScalarMutations>;
  readonly effectValue: InputMaybe<FloatScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ExperimentGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly label: InputMaybe<StringScalarMutations>;
  readonly materials: InputMaybe<ReadonlyArray<ExperimentMaterialsUpdateFieldInput>>;
  readonly outputs: InputMaybe<ReadonlyArray<ExperimentOutputsUpdateFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<ExperimentProcessesUpdateFieldInput>>;
  readonly publications: InputMaybe<ReadonlyArray<ExperimentPublicationsUpdateFieldInput>>;
  readonly result: InputMaybe<StringScalarMutations>;
  readonly status: InputMaybe<StringScalarMutations>;
  readonly title: InputMaybe<StringScalarMutations>;
  readonly unit: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly validators: InputMaybe<ReadonlyArray<ExperimentValidatorsUpdateFieldInput>>;
  readonly valueAfter: InputMaybe<FloatScalarMutations>;
  readonly valueBefore: InputMaybe<FloatScalarMutations>;
  readonly year: InputMaybe<IntScalarMutations>;
};

export type ExperimentValidatorsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentValidatorsAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentValidatorsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentValidatorsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentValidatorsNodeAggregationWhereInput>;
};

export type ExperimentValidatorsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExpertConnectWhere>;
};

export type ExperimentValidatorsConnection = {
  readonly __typename?: 'ExperimentValidatorsConnection';
  readonly aggregate: ExperimentExpertValidatorsAggregateSelection;
  readonly edges: ReadonlyArray<ExperimentValidatorsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExperimentValidatorsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExperimentValidatorsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExperimentValidatorsNodeAggregationWhereInput>;
};

export type ExperimentValidatorsConnectionFilters = {
  /** Filter Experiments by aggregating results on related ExperimentValidatorsConnections */
  readonly aggregate: InputMaybe<ExperimentValidatorsConnectionAggregateInput>;
  /** Return Experiments where all of the related ExperimentValidatorsConnections match this filter */
  readonly all: InputMaybe<ExperimentValidatorsConnectionWhere>;
  /** Return Experiments where none of the related ExperimentValidatorsConnections match this filter */
  readonly none: InputMaybe<ExperimentValidatorsConnectionWhere>;
  /** Return Experiments where one of the related ExperimentValidatorsConnections match this filter */
  readonly single: InputMaybe<ExperimentValidatorsConnectionWhere>;
  /** Return Experiments where some of the related ExperimentValidatorsConnections match this filter */
  readonly some: InputMaybe<ExperimentValidatorsConnectionWhere>;
};

export type ExperimentValidatorsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExpertSort>;
};

export type ExperimentValidatorsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectionWhere>>;
  readonly NOT: InputMaybe<ExperimentValidatorsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExpertWhere>;
};

export type ExperimentValidatorsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExpertCreateInput;
};

export type ExperimentValidatorsDeleteFieldInput = {
  readonly delete: InputMaybe<ExpertDeleteInput>;
  readonly where: InputMaybe<ExperimentValidatorsConnectionWhere>;
};

export type ExperimentValidatorsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExpertDisconnectInput>;
  readonly where: InputMaybe<ExperimentValidatorsConnectionWhere>;
};

export type ExperimentValidatorsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentValidatorsCreateFieldInput>>;
};

export type ExperimentValidatorsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentValidatorsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExperimentValidatorsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentValidatorsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly organization: InputMaybe<StringScalarAggregationFilters>;
  readonly role: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type ExperimentValidatorsRelationship = {
  readonly __typename?: 'ExperimentValidatorsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Expert;
  readonly properties: EvidenceProperties;
};

export type ExperimentValidatorsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExpertUpdateInput>;
  readonly where: InputMaybe<ExperimentValidatorsConnectionWhere>;
};

export type ExperimentValidatorsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentValidatorsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExperimentValidatorsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExperimentValidatorsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExperimentValidatorsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExperimentValidatorsUpdateConnectionInput>;
};

export type ExperimentWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExperimentWhere>>;
  readonly NOT: InputMaybe<ExperimentWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExperimentWhere>>;
  readonly conclusion: InputMaybe<StringScalarFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarFilters>;
  readonly contradictedBy: InputMaybe<ExperimentRelationshipFilters>;
  readonly contradictedByConnection: InputMaybe<ExperimentContradictedByConnectionFilters>;
  readonly contradicts: InputMaybe<ExperimentRelationshipFilters>;
  readonly contradictsConnection: InputMaybe<ExperimentContradictsConnectionFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly effectDescription: InputMaybe<StringScalarFilters>;
  readonly effectValue: InputMaybe<FloatScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<ExperimentGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly label: InputMaybe<StringScalarFilters>;
  readonly materials: InputMaybe<MaterialRelationshipFilters>;
  readonly materialsConnection: InputMaybe<ExperimentMaterialsConnectionFilters>;
  readonly outputs: InputMaybe<PropertyRelationshipFilters>;
  readonly outputsConnection: InputMaybe<ExperimentOutputsConnectionFilters>;
  readonly processes: InputMaybe<ProcessRelationshipFilters>;
  readonly processesConnection: InputMaybe<ExperimentProcessesConnectionFilters>;
  readonly publications: InputMaybe<PublicationRelationshipFilters>;
  readonly publicationsConnection: InputMaybe<ExperimentPublicationsConnectionFilters>;
  readonly result: InputMaybe<StringScalarFilters>;
  readonly status: InputMaybe<StringScalarFilters>;
  readonly title: InputMaybe<StringScalarFilters>;
  readonly unit: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly validators: InputMaybe<ExpertRelationshipFilters>;
  readonly validatorsConnection: InputMaybe<ExperimentValidatorsConnectionFilters>;
  readonly valueAfter: InputMaybe<FloatScalarFilters>;
  readonly valueBefore: InputMaybe<FloatScalarFilters>;
  readonly year: InputMaybe<IntScalarFilters>;
};

export type ExperimentsConnection = {
  readonly __typename?: 'ExperimentsConnection';
  readonly aggregate: ExperimentAggregate;
  readonly edges: ReadonlyArray<ExperimentEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type Expert = {
  readonly __typename?: 'Expert';
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly expertise: Maybe<ReadonlyArray<Scalars['String']['output']>>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: ExpertGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly organization: Maybe<Scalars['String']['output']>;
  readonly role: Maybe<Scalars['String']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly validatedExperiments: ReadonlyArray<Experiment>;
  readonly validatedExperimentsConnection: ExpertValidatedExperimentsConnection;
  readonly validatedPublications: ReadonlyArray<Publication>;
  readonly validatedPublicationsConnection: ExpertValidatedPublicationsConnection;
};


export type ExpertGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type ExpertGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectionSort>>;
  where: InputMaybe<ExpertGraphChangesConnectionWhere>;
};


export type ExpertValidatedExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type ExpertValidatedExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectionSort>>;
  where: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
};


export type ExpertValidatedPublicationsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type ExpertValidatedPublicationsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectionSort>>;
  where: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
};

export type ExpertAggregate = {
  readonly __typename?: 'ExpertAggregate';
  readonly count: Count;
  readonly node: ExpertAggregateNode;
};

export type ExpertAggregateNode = {
  readonly __typename?: 'ExpertAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly organization: StringAggregateSelection;
  readonly role: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExpertConnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectFieldInput>>;
  readonly validatedExperiments: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectFieldInput>>;
  readonly validatedPublications: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectFieldInput>>;
};

export type ExpertConnectWhere = {
  readonly node: ExpertWhere;
};

export type ExpertCreateInput = {
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly description: InputMaybe<Scalars['String']['input']>;
  readonly expertise: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly graphChanges: InputMaybe<ExpertGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly name: Scalars['String']['input'];
  readonly organization: InputMaybe<Scalars['String']['input']>;
  readonly role: InputMaybe<Scalars['String']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly validatedExperiments: InputMaybe<ExpertValidatedExperimentsFieldInput>;
  readonly validatedPublications: InputMaybe<ExpertValidatedPublicationsFieldInput>;
};

export type ExpertDeleteInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<ExpertGraphChangesDeleteFieldInput>>;
  readonly validatedExperiments: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsDeleteFieldInput>>;
  readonly validatedPublications: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsDeleteFieldInput>>;
};

export type ExpertDisconnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<ExpertGraphChangesDisconnectFieldInput>>;
  readonly validatedExperiments: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsDisconnectFieldInput>>;
  readonly validatedPublications: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsDisconnectFieldInput>>;
};

export type ExpertEdge = {
  readonly __typename?: 'ExpertEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Expert;
};

export type ExpertExperimentValidatedExperimentsAggregateSelection = {
  readonly __typename?: 'ExpertExperimentValidatedExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExpertExperimentValidatedExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<ExpertExperimentValidatedExperimentsNodeAggregateSelection>;
};

export type ExpertExperimentValidatedExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'ExpertExperimentValidatedExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExpertExperimentValidatedExperimentsNodeAggregateSelection = {
  readonly __typename?: 'ExpertExperimentValidatedExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExpertGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'ExpertGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExpertGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<ExpertGraphChangeGraphChangesNodeAggregateSelection>;
};

export type ExpertGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'ExpertGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExpertGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'ExpertGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type ExpertGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<ExpertGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertGraphChangesNodeAggregationWhereInput>;
};

export type ExpertGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type ExpertGraphChangesConnection = {
  readonly __typename?: 'ExpertGraphChangesConnection';
  readonly aggregate: ExpertGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<ExpertGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExpertGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExpertGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertGraphChangesNodeAggregationWhereInput>;
};

export type ExpertGraphChangesConnectionFilters = {
  /** Filter Experts by aggregating results on related ExpertGraphChangesConnections */
  readonly aggregate: InputMaybe<ExpertGraphChangesConnectionAggregateInput>;
  /** Return Experts where all of the related ExpertGraphChangesConnections match this filter */
  readonly all: InputMaybe<ExpertGraphChangesConnectionWhere>;
  /** Return Experts where none of the related ExpertGraphChangesConnections match this filter */
  readonly none: InputMaybe<ExpertGraphChangesConnectionWhere>;
  /** Return Experts where one of the related ExpertGraphChangesConnections match this filter */
  readonly single: InputMaybe<ExpertGraphChangesConnectionWhere>;
  /** Return Experts where some of the related ExpertGraphChangesConnections match this filter */
  readonly some: InputMaybe<ExpertGraphChangesConnectionWhere>;
};

export type ExpertGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type ExpertGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<ExpertGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type ExpertGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type ExpertGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<ExpertGraphChangesConnectionWhere>;
};

export type ExpertGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<ExpertGraphChangesConnectionWhere>;
};

export type ExpertGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertGraphChangesCreateFieldInput>>;
};

export type ExpertGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExpertGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type ExpertGraphChangesRelationship = {
  readonly __typename?: 'ExpertGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type ExpertGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<ExpertGraphChangesConnectionWhere>;
};

export type ExpertGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExpertGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExpertGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<ExpertGraphChangesUpdateConnectionInput>;
};

export type ExpertPublicationValidatedPublicationsAggregateSelection = {
  readonly __typename?: 'ExpertPublicationValidatedPublicationsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ExpertPublicationValidatedPublicationsEdgeAggregateSelection>;
  readonly node: Maybe<ExpertPublicationValidatedPublicationsNodeAggregateSelection>;
};

export type ExpertPublicationValidatedPublicationsEdgeAggregateSelection = {
  readonly __typename?: 'ExpertPublicationValidatedPublicationsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ExpertPublicationValidatedPublicationsNodeAggregateSelection = {
  readonly __typename?: 'ExpertPublicationValidatedPublicationsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly doi: StringAggregateSelection;
  readonly fileKey: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sourceType: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly url: StringAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ExpertRelationshipFilters = {
  /** Filter type where all of the related Experts match this filter */
  readonly all: InputMaybe<ExpertWhere>;
  /** Filter type where none of the related Experts match this filter */
  readonly none: InputMaybe<ExpertWhere>;
  /** Filter type where one of the related Experts match this filter */
  readonly single: InputMaybe<ExpertWhere>;
  /** Filter type where some of the related Experts match this filter */
  readonly some: InputMaybe<ExpertWhere>;
};

/** Fields to sort Experts by. The order in which sorts are applied is not guaranteed when specifying many fields in one ExpertSort object. */
export type ExpertSort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly description: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly organization: InputMaybe<SortDirection>;
  readonly role: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type ExpertUpdateInput = {
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly description: InputMaybe<StringScalarMutations>;
  readonly expertise: InputMaybe<ListStringMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ExpertGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly organization: InputMaybe<StringScalarMutations>;
  readonly role: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly validatedExperiments: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsUpdateFieldInput>>;
  readonly validatedPublications: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsUpdateFieldInput>>;
};

export type ExpertValidatedExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<ExpertValidatedExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertValidatedExperimentsNodeAggregationWhereInput>;
};

export type ExpertValidatedExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type ExpertValidatedExperimentsConnection = {
  readonly __typename?: 'ExpertValidatedExperimentsConnection';
  readonly aggregate: ExpertExperimentValidatedExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<ExpertValidatedExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExpertValidatedExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExpertValidatedExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertValidatedExperimentsNodeAggregationWhereInput>;
};

export type ExpertValidatedExperimentsConnectionFilters = {
  /** Filter Experts by aggregating results on related ExpertValidatedExperimentsConnections */
  readonly aggregate: InputMaybe<ExpertValidatedExperimentsConnectionAggregateInput>;
  /** Return Experts where all of the related ExpertValidatedExperimentsConnections match this filter */
  readonly all: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
  /** Return Experts where none of the related ExpertValidatedExperimentsConnections match this filter */
  readonly none: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
  /** Return Experts where one of the related ExpertValidatedExperimentsConnections match this filter */
  readonly single: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
  /** Return Experts where some of the related ExpertValidatedExperimentsConnections match this filter */
  readonly some: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
};

export type ExpertValidatedExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type ExpertValidatedExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type ExpertValidatedExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type ExpertValidatedExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
};

export type ExpertValidatedExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
};

export type ExpertValidatedExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsCreateFieldInput>>;
};

export type ExpertValidatedExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExpertValidatedExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ExpertValidatedExperimentsRelationship = {
  readonly __typename?: 'ExpertValidatedExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type ExpertValidatedExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<ExpertValidatedExperimentsConnectionWhere>;
};

export type ExpertValidatedExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExpertValidatedExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExpertValidatedExperimentsUpdateConnectionInput>;
};

export type ExpertValidatedPublicationsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsAggregateInput>>;
  readonly NOT: InputMaybe<ExpertValidatedPublicationsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertValidatedPublicationsNodeAggregationWhereInput>;
};

export type ExpertValidatedPublicationsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PublicationConnectWhere>;
};

export type ExpertValidatedPublicationsConnection = {
  readonly __typename?: 'ExpertValidatedPublicationsConnection';
  readonly aggregate: ExpertPublicationValidatedPublicationsAggregateSelection;
  readonly edges: ReadonlyArray<ExpertValidatedPublicationsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ExpertValidatedPublicationsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ExpertValidatedPublicationsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ExpertValidatedPublicationsNodeAggregationWhereInput>;
};

export type ExpertValidatedPublicationsConnectionFilters = {
  /** Filter Experts by aggregating results on related ExpertValidatedPublicationsConnections */
  readonly aggregate: InputMaybe<ExpertValidatedPublicationsConnectionAggregateInput>;
  /** Return Experts where all of the related ExpertValidatedPublicationsConnections match this filter */
  readonly all: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
  /** Return Experts where none of the related ExpertValidatedPublicationsConnections match this filter */
  readonly none: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
  /** Return Experts where one of the related ExpertValidatedPublicationsConnections match this filter */
  readonly single: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
  /** Return Experts where some of the related ExpertValidatedPublicationsConnections match this filter */
  readonly some: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
};

export type ExpertValidatedPublicationsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PublicationSort>;
};

export type ExpertValidatedPublicationsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectionWhere>>;
  readonly NOT: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PublicationWhere>;
};

export type ExpertValidatedPublicationsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PublicationCreateInput;
};

export type ExpertValidatedPublicationsDeleteFieldInput = {
  readonly delete: InputMaybe<PublicationDeleteInput>;
  readonly where: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
};

export type ExpertValidatedPublicationsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PublicationDisconnectInput>;
  readonly where: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
};

export type ExpertValidatedPublicationsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsCreateFieldInput>>;
};

export type ExpertValidatedPublicationsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ExpertValidatedPublicationsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly doi: InputMaybe<StringScalarAggregationFilters>;
  readonly fileKey: InputMaybe<StringScalarAggregationFilters>;
  readonly s3Bucket: InputMaybe<StringScalarAggregationFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarAggregationFilters>;
  readonly sourceType: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly url: InputMaybe<StringScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ExpertValidatedPublicationsRelationship = {
  readonly __typename?: 'ExpertValidatedPublicationsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Publication;
  readonly properties: EvidenceProperties;
};

export type ExpertValidatedPublicationsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PublicationUpdateInput>;
  readonly where: InputMaybe<ExpertValidatedPublicationsConnectionWhere>;
};

export type ExpertValidatedPublicationsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ExpertValidatedPublicationsDisconnectFieldInput>>;
  readonly update: InputMaybe<ExpertValidatedPublicationsUpdateConnectionInput>;
};

export type ExpertWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ExpertWhere>>;
  readonly NOT: InputMaybe<ExpertWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ExpertWhere>>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly description: InputMaybe<StringScalarFilters>;
  readonly expertise: InputMaybe<StringListFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<ExpertGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly organization: InputMaybe<StringScalarFilters>;
  readonly role: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly validatedExperiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly validatedExperimentsConnection: InputMaybe<ExpertValidatedExperimentsConnectionFilters>;
  readonly validatedPublications: InputMaybe<PublicationRelationshipFilters>;
  readonly validatedPublicationsConnection: InputMaybe<ExpertValidatedPublicationsConnectionFilters>;
};

export type ExpertsConnection = {
  readonly __typename?: 'ExpertsConnection';
  readonly aggregate: ExpertAggregate;
  readonly edges: ReadonlyArray<ExpertEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type FacilitiesConnection = {
  readonly __typename?: 'FacilitiesConnection';
  readonly aggregate: FacilityAggregate;
  readonly edges: ReadonlyArray<FacilityEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type Facility = {
  readonly __typename?: 'Facility';
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly equipment: ReadonlyArray<Equipment>;
  readonly equipmentConnection: FacilityEquipmentConnection;
  readonly facilityType: Maybe<Scalars['String']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: FacilityGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly location: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly processes: ReadonlyArray<Process>;
  readonly processesConnection: FacilityProcessesConnection;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
};


export type FacilityEquipmentArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentSort>>;
  where: InputMaybe<EquipmentWhere>;
};


export type FacilityEquipmentConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilityEquipmentConnectionSort>>;
  where: InputMaybe<FacilityEquipmentConnectionWhere>;
};


export type FacilityGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type FacilityGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectionSort>>;
  where: InputMaybe<FacilityGraphChangesConnectionWhere>;
};


export type FacilityProcessesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type FacilityProcessesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilityProcessesConnectionSort>>;
  where: InputMaybe<FacilityProcessesConnectionWhere>;
};

export type FacilityAggregate = {
  readonly __typename?: 'FacilityAggregate';
  readonly count: Count;
  readonly node: FacilityAggregateNode;
};

export type FacilityAggregateNode = {
  readonly __typename?: 'FacilityAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly facilityType: StringAggregateSelection;
  readonly location: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityConnectInput = {
  readonly equipment: InputMaybe<ReadonlyArray<FacilityEquipmentConnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<FacilityProcessesConnectFieldInput>>;
};

export type FacilityConnectWhere = {
  readonly node: FacilityWhere;
};

export type FacilityCreateInput = {
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly description: InputMaybe<Scalars['String']['input']>;
  readonly equipment: InputMaybe<FacilityEquipmentFieldInput>;
  readonly facilityType: InputMaybe<Scalars['String']['input']>;
  readonly graphChanges: InputMaybe<FacilityGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly location: InputMaybe<Scalars['String']['input']>;
  readonly name: Scalars['String']['input'];
  readonly processes: InputMaybe<FacilityProcessesFieldInput>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
};

export type FacilityDeleteInput = {
  readonly equipment: InputMaybe<ReadonlyArray<FacilityEquipmentDeleteFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<FacilityGraphChangesDeleteFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<FacilityProcessesDeleteFieldInput>>;
};

export type FacilityDisconnectInput = {
  readonly equipment: InputMaybe<ReadonlyArray<FacilityEquipmentDisconnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<FacilityGraphChangesDisconnectFieldInput>>;
  readonly processes: InputMaybe<ReadonlyArray<FacilityProcessesDisconnectFieldInput>>;
};

export type FacilityEdge = {
  readonly __typename?: 'FacilityEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Facility;
};

export type FacilityEquipmentAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityEquipmentAggregateInput>>;
  readonly NOT: InputMaybe<FacilityEquipmentAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityEquipmentAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityEquipmentNodeAggregationWhereInput>;
};

export type FacilityEquipmentConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<EquipmentConnectWhere>;
};

export type FacilityEquipmentConnection = {
  readonly __typename?: 'FacilityEquipmentConnection';
  readonly aggregate: FacilityEquipmentEquipmentAggregateSelection;
  readonly edges: ReadonlyArray<FacilityEquipmentRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type FacilityEquipmentConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityEquipmentConnectionAggregateInput>>;
  readonly NOT: InputMaybe<FacilityEquipmentConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityEquipmentConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityEquipmentNodeAggregationWhereInput>;
};

export type FacilityEquipmentConnectionFilters = {
  /** Filter Facilities by aggregating results on related FacilityEquipmentConnections */
  readonly aggregate: InputMaybe<FacilityEquipmentConnectionAggregateInput>;
  /** Return Facilities where all of the related FacilityEquipmentConnections match this filter */
  readonly all: InputMaybe<FacilityEquipmentConnectionWhere>;
  /** Return Facilities where none of the related FacilityEquipmentConnections match this filter */
  readonly none: InputMaybe<FacilityEquipmentConnectionWhere>;
  /** Return Facilities where one of the related FacilityEquipmentConnections match this filter */
  readonly single: InputMaybe<FacilityEquipmentConnectionWhere>;
  /** Return Facilities where some of the related FacilityEquipmentConnections match this filter */
  readonly some: InputMaybe<FacilityEquipmentConnectionWhere>;
};

export type FacilityEquipmentConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<EquipmentSort>;
};

export type FacilityEquipmentConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityEquipmentConnectionWhere>>;
  readonly NOT: InputMaybe<FacilityEquipmentConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityEquipmentConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<EquipmentWhere>;
};

export type FacilityEquipmentCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: EquipmentCreateInput;
};

export type FacilityEquipmentDeleteFieldInput = {
  readonly delete: InputMaybe<EquipmentDeleteInput>;
  readonly where: InputMaybe<FacilityEquipmentConnectionWhere>;
};

export type FacilityEquipmentDisconnectFieldInput = {
  readonly disconnect: InputMaybe<EquipmentDisconnectInput>;
  readonly where: InputMaybe<FacilityEquipmentConnectionWhere>;
};

export type FacilityEquipmentEquipmentAggregateSelection = {
  readonly __typename?: 'FacilityEquipmentEquipmentAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<FacilityEquipmentEquipmentEdgeAggregateSelection>;
  readonly node: Maybe<FacilityEquipmentEquipmentNodeAggregateSelection>;
};

export type FacilityEquipmentEquipmentEdgeAggregateSelection = {
  readonly __typename?: 'FacilityEquipmentEquipmentEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityEquipmentEquipmentNodeAggregateSelection = {
  readonly __typename?: 'FacilityEquipmentEquipmentNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly equipmentType: StringAggregateSelection;
  readonly facilityName: StringAggregateSelection;
  readonly manufacturer: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityEquipmentFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityEquipmentConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityEquipmentCreateFieldInput>>;
};

export type FacilityEquipmentNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityEquipmentNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<FacilityEquipmentNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityEquipmentNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly equipmentType: InputMaybe<StringScalarAggregationFilters>;
  readonly facilityName: InputMaybe<StringScalarAggregationFilters>;
  readonly manufacturer: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type FacilityEquipmentRelationship = {
  readonly __typename?: 'FacilityEquipmentRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Equipment;
  readonly properties: EvidenceProperties;
};

export type FacilityEquipmentUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<EquipmentUpdateInput>;
  readonly where: InputMaybe<FacilityEquipmentConnectionWhere>;
};

export type FacilityEquipmentUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityEquipmentConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityEquipmentCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<FacilityEquipmentDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<FacilityEquipmentDisconnectFieldInput>>;
  readonly update: InputMaybe<FacilityEquipmentUpdateConnectionInput>;
};

export type FacilityGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'FacilityGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<FacilityGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<FacilityGraphChangeGraphChangesNodeAggregateSelection>;
};

export type FacilityGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'FacilityGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'FacilityGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type FacilityGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<FacilityGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityGraphChangesNodeAggregationWhereInput>;
};

export type FacilityGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type FacilityGraphChangesConnection = {
  readonly __typename?: 'FacilityGraphChangesConnection';
  readonly aggregate: FacilityGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<FacilityGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type FacilityGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<FacilityGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityGraphChangesNodeAggregationWhereInput>;
};

export type FacilityGraphChangesConnectionFilters = {
  /** Filter Facilities by aggregating results on related FacilityGraphChangesConnections */
  readonly aggregate: InputMaybe<FacilityGraphChangesConnectionAggregateInput>;
  /** Return Facilities where all of the related FacilityGraphChangesConnections match this filter */
  readonly all: InputMaybe<FacilityGraphChangesConnectionWhere>;
  /** Return Facilities where none of the related FacilityGraphChangesConnections match this filter */
  readonly none: InputMaybe<FacilityGraphChangesConnectionWhere>;
  /** Return Facilities where one of the related FacilityGraphChangesConnections match this filter */
  readonly single: InputMaybe<FacilityGraphChangesConnectionWhere>;
  /** Return Facilities where some of the related FacilityGraphChangesConnections match this filter */
  readonly some: InputMaybe<FacilityGraphChangesConnectionWhere>;
};

export type FacilityGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type FacilityGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<FacilityGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type FacilityGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type FacilityGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<FacilityGraphChangesConnectionWhere>;
};

export type FacilityGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<FacilityGraphChangesConnectionWhere>;
};

export type FacilityGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityGraphChangesCreateFieldInput>>;
};

export type FacilityGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<FacilityGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type FacilityGraphChangesRelationship = {
  readonly __typename?: 'FacilityGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type FacilityGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<FacilityGraphChangesConnectionWhere>;
};

export type FacilityGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<FacilityGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<FacilityGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<FacilityGraphChangesUpdateConnectionInput>;
};

export type FacilityProcessProcessesAggregateSelection = {
  readonly __typename?: 'FacilityProcessProcessesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<FacilityProcessProcessesEdgeAggregateSelection>;
  readonly node: Maybe<FacilityProcessProcessesNodeAggregateSelection>;
};

export type FacilityProcessProcessesEdgeAggregateSelection = {
  readonly __typename?: 'FacilityProcessProcessesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityProcessProcessesNodeAggregateSelection = {
  readonly __typename?: 'FacilityProcessProcessesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly duration: FloatAggregateSelection;
  readonly medium: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly pressure: FloatAggregateSelection;
  readonly processType: StringAggregateSelection;
  readonly temperature: FloatAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type FacilityProcessesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityProcessesAggregateInput>>;
  readonly NOT: InputMaybe<FacilityProcessesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityProcessesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityProcessesNodeAggregationWhereInput>;
};

export type FacilityProcessesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ProcessConnectWhere>;
};

export type FacilityProcessesConnection = {
  readonly __typename?: 'FacilityProcessesConnection';
  readonly aggregate: FacilityProcessProcessesAggregateSelection;
  readonly edges: ReadonlyArray<FacilityProcessesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type FacilityProcessesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityProcessesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<FacilityProcessesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityProcessesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<FacilityProcessesNodeAggregationWhereInput>;
};

export type FacilityProcessesConnectionFilters = {
  /** Filter Facilities by aggregating results on related FacilityProcessesConnections */
  readonly aggregate: InputMaybe<FacilityProcessesConnectionAggregateInput>;
  /** Return Facilities where all of the related FacilityProcessesConnections match this filter */
  readonly all: InputMaybe<FacilityProcessesConnectionWhere>;
  /** Return Facilities where none of the related FacilityProcessesConnections match this filter */
  readonly none: InputMaybe<FacilityProcessesConnectionWhere>;
  /** Return Facilities where one of the related FacilityProcessesConnections match this filter */
  readonly single: InputMaybe<FacilityProcessesConnectionWhere>;
  /** Return Facilities where some of the related FacilityProcessesConnections match this filter */
  readonly some: InputMaybe<FacilityProcessesConnectionWhere>;
};

export type FacilityProcessesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ProcessSort>;
};

export type FacilityProcessesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityProcessesConnectionWhere>>;
  readonly NOT: InputMaybe<FacilityProcessesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityProcessesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ProcessWhere>;
};

export type FacilityProcessesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ProcessCreateInput;
};

export type FacilityProcessesDeleteFieldInput = {
  readonly delete: InputMaybe<ProcessDeleteInput>;
  readonly where: InputMaybe<FacilityProcessesConnectionWhere>;
};

export type FacilityProcessesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ProcessDisconnectInput>;
  readonly where: InputMaybe<FacilityProcessesConnectionWhere>;
};

export type FacilityProcessesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityProcessesCreateFieldInput>>;
};

export type FacilityProcessesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityProcessesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<FacilityProcessesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityProcessesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly duration: InputMaybe<FloatScalarAggregationFilters>;
  readonly medium: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly pressure: InputMaybe<FloatScalarAggregationFilters>;
  readonly processType: InputMaybe<StringScalarAggregationFilters>;
  readonly temperature: InputMaybe<FloatScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type FacilityProcessesRelationship = {
  readonly __typename?: 'FacilityProcessesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Process;
  readonly properties: EvidenceProperties;
};

export type FacilityProcessesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ProcessUpdateInput>;
  readonly where: InputMaybe<FacilityProcessesConnectionWhere>;
};

export type FacilityProcessesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<FacilityProcessesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<FacilityProcessesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<FacilityProcessesDisconnectFieldInput>>;
  readonly update: InputMaybe<FacilityProcessesUpdateConnectionInput>;
};

export type FacilityRelationshipFilters = {
  /** Filter type where all of the related Facilities match this filter */
  readonly all: InputMaybe<FacilityWhere>;
  /** Filter type where none of the related Facilities match this filter */
  readonly none: InputMaybe<FacilityWhere>;
  /** Filter type where one of the related Facilities match this filter */
  readonly single: InputMaybe<FacilityWhere>;
  /** Filter type where some of the related Facilities match this filter */
  readonly some: InputMaybe<FacilityWhere>;
};

/** Fields to sort Facilities by. The order in which sorts are applied is not guaranteed when specifying many fields in one FacilitySort object. */
export type FacilitySort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly description: InputMaybe<SortDirection>;
  readonly facilityType: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly location: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type FacilityUpdateInput = {
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly description: InputMaybe<StringScalarMutations>;
  readonly equipment: InputMaybe<ReadonlyArray<FacilityEquipmentUpdateFieldInput>>;
  readonly facilityType: InputMaybe<StringScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<FacilityGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly location: InputMaybe<StringScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly processes: InputMaybe<ReadonlyArray<FacilityProcessesUpdateFieldInput>>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
};

export type FacilityWhere = {
  readonly AND: InputMaybe<ReadonlyArray<FacilityWhere>>;
  readonly NOT: InputMaybe<FacilityWhere>;
  readonly OR: InputMaybe<ReadonlyArray<FacilityWhere>>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly description: InputMaybe<StringScalarFilters>;
  readonly equipment: InputMaybe<EquipmentRelationshipFilters>;
  readonly equipmentConnection: InputMaybe<FacilityEquipmentConnectionFilters>;
  readonly facilityType: InputMaybe<StringScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<FacilityGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly location: InputMaybe<StringScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly processes: InputMaybe<ProcessRelationshipFilters>;
  readonly processesConnection: InputMaybe<FacilityProcessesConnectionFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
};

export type FloatAggregateSelection = {
  readonly __typename?: 'FloatAggregateSelection';
  readonly average: Maybe<Scalars['Float']['output']>;
  readonly max: Maybe<Scalars['Float']['output']>;
  readonly min: Maybe<Scalars['Float']['output']>;
  readonly sum: Maybe<Scalars['Float']['output']>;
};

/** Filters for an aggregation of a float field */
export type FloatScalarAggregationFilters = {
  readonly average: InputMaybe<FloatScalarFilters>;
  readonly max: InputMaybe<FloatScalarFilters>;
  readonly min: InputMaybe<FloatScalarFilters>;
  readonly sum: InputMaybe<FloatScalarFilters>;
};

/** Float filters */
export type FloatScalarFilters = {
  readonly eq: InputMaybe<Scalars['Float']['input']>;
  readonly gt: InputMaybe<Scalars['Float']['input']>;
  readonly gte: InputMaybe<Scalars['Float']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['Float']['input']>>;
  readonly lt: InputMaybe<Scalars['Float']['input']>;
  readonly lte: InputMaybe<Scalars['Float']['input']>;
};

/** Float mutations */
export type FloatScalarMutations = {
  readonly add: InputMaybe<Scalars['Float']['input']>;
  readonly divide: InputMaybe<Scalars['Float']['input']>;
  readonly multiply: InputMaybe<Scalars['Float']['input']>;
  readonly set: InputMaybe<Scalars['Float']['input']>;
  readonly subtract: InputMaybe<Scalars['Float']['input']>;
};

export type GraphChange = {
  readonly __typename?: 'GraphChange';
  readonly action: Scalars['String']['output'];
  readonly affectedEquipment: ReadonlyArray<Equipment>;
  readonly affectedEquipmentConnection: GraphChangeAffectedEquipmentConnection;
  readonly affectedExperiments: ReadonlyArray<Experiment>;
  readonly affectedExperimentsConnection: GraphChangeAffectedExperimentsConnection;
  readonly affectedExperts: ReadonlyArray<Expert>;
  readonly affectedExpertsConnection: GraphChangeAffectedExpertsConnection;
  readonly affectedFacilities: ReadonlyArray<Facility>;
  readonly affectedFacilitiesConnection: GraphChangeAffectedFacilitiesConnection;
  readonly affectedMaterials: ReadonlyArray<Material>;
  readonly affectedMaterialsConnection: GraphChangeAffectedMaterialsConnection;
  readonly affectedProcesses: ReadonlyArray<Process>;
  readonly affectedProcessesConnection: GraphChangeAffectedProcessesConnection;
  readonly affectedProperties: ReadonlyArray<Property>;
  readonly affectedPropertiesConnection: GraphChangeAffectedPropertiesConnection;
  readonly affectedPublications: ReadonlyArray<Publication>;
  readonly affectedPublicationsConnection: GraphChangeAffectedPublicationsConnection;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdBy: Maybe<Scalars['String']['output']>;
  readonly details: Maybe<Scalars['String']['output']>;
  readonly entityId: Maybe<Scalars['ID']['output']>;
  readonly entityType: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly source: Maybe<Scalars['String']['output']>;
  readonly summary: Maybe<Scalars['String']['output']>;
};


export type GraphChangeAffectedEquipmentArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentSort>>;
  where: InputMaybe<EquipmentWhere>;
};


export type GraphChangeAffectedEquipmentConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
};


export type GraphChangeAffectedExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type GraphChangeAffectedExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
};


export type GraphChangeAffectedExpertsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertSort>>;
  where: InputMaybe<ExpertWhere>;
};


export type GraphChangeAffectedExpertsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
};


export type GraphChangeAffectedFacilitiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilitySort>>;
  where: InputMaybe<FacilityWhere>;
};


export type GraphChangeAffectedFacilitiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
};


export type GraphChangeAffectedMaterialsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialSort>>;
  where: InputMaybe<MaterialWhere>;
};


export type GraphChangeAffectedMaterialsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
};


export type GraphChangeAffectedProcessesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type GraphChangeAffectedProcessesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
};


export type GraphChangeAffectedPropertiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertySort>>;
  where: InputMaybe<PropertyWhere>;
};


export type GraphChangeAffectedPropertiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
};


export type GraphChangeAffectedPublicationsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type GraphChangeAffectedPublicationsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectionSort>>;
  where: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
};

export type GraphChangeAffectedEquipmentAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedEquipmentAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedEquipmentNodeAggregationWhereInput>;
};

export type GraphChangeAffectedEquipmentConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<EquipmentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<EquipmentConnectWhere>;
};

export type GraphChangeAffectedEquipmentConnection = {
  readonly __typename?: 'GraphChangeAffectedEquipmentConnection';
  readonly aggregate: GraphChangeEquipmentAffectedEquipmentAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedEquipmentRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedEquipmentConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedEquipmentConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedEquipmentNodeAggregationWhereInput>;
};

export type GraphChangeAffectedEquipmentConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedEquipmentConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedEquipmentConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedEquipmentConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedEquipmentConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedEquipmentConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedEquipmentConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
};

export type GraphChangeAffectedEquipmentConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<EquipmentSort>;
};

export type GraphChangeAffectedEquipmentConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<EquipmentWhere>;
};

export type GraphChangeAffectedEquipmentCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: EquipmentCreateInput;
};

export type GraphChangeAffectedEquipmentDeleteFieldInput = {
  readonly delete: InputMaybe<EquipmentDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
};

export type GraphChangeAffectedEquipmentDisconnectFieldInput = {
  readonly disconnect: InputMaybe<EquipmentDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
};

export type GraphChangeAffectedEquipmentFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentCreateFieldInput>>;
};

export type GraphChangeAffectedEquipmentNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedEquipmentNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly equipmentType: InputMaybe<StringScalarAggregationFilters>;
  readonly facilityName: InputMaybe<StringScalarAggregationFilters>;
  readonly manufacturer: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type GraphChangeAffectedEquipmentRelationship = {
  readonly __typename?: 'GraphChangeAffectedEquipmentRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Equipment;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedEquipmentUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<EquipmentUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedEquipmentConnectionWhere>;
};

export type GraphChangeAffectedEquipmentUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedEquipmentUpdateConnectionInput>;
};

export type GraphChangeAffectedExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedExperimentsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type GraphChangeAffectedExperimentsConnection = {
  readonly __typename?: 'GraphChangeAffectedExperimentsConnection';
  readonly aggregate: GraphChangeExperimentAffectedExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedExperimentsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedExperimentsConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedExperimentsConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedExperimentsConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedExperimentsConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedExperimentsConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedExperimentsConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedExperimentsConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
};

export type GraphChangeAffectedExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type GraphChangeAffectedExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type GraphChangeAffectedExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type GraphChangeAffectedExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
};

export type GraphChangeAffectedExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
};

export type GraphChangeAffectedExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsCreateFieldInput>>;
};

export type GraphChangeAffectedExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type GraphChangeAffectedExperimentsRelationship = {
  readonly __typename?: 'GraphChangeAffectedExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedExperimentsConnectionWhere>;
};

export type GraphChangeAffectedExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedExperimentsUpdateConnectionInput>;
};

export type GraphChangeAffectedExpertsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExpertsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedExpertsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedExpertsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExpertConnectWhere>;
};

export type GraphChangeAffectedExpertsConnection = {
  readonly __typename?: 'GraphChangeAffectedExpertsConnection';
  readonly aggregate: GraphChangeExpertAffectedExpertsAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedExpertsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedExpertsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExpertsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedExpertsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedExpertsConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedExpertsConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedExpertsConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedExpertsConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedExpertsConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedExpertsConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedExpertsConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
};

export type GraphChangeAffectedExpertsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExpertSort>;
};

export type GraphChangeAffectedExpertsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExpertWhere>;
};

export type GraphChangeAffectedExpertsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExpertCreateInput;
};

export type GraphChangeAffectedExpertsDeleteFieldInput = {
  readonly delete: InputMaybe<ExpertDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
};

export type GraphChangeAffectedExpertsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExpertDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
};

export type GraphChangeAffectedExpertsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsCreateFieldInput>>;
};

export type GraphChangeAffectedExpertsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedExpertsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly organization: InputMaybe<StringScalarAggregationFilters>;
  readonly role: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type GraphChangeAffectedExpertsRelationship = {
  readonly __typename?: 'GraphChangeAffectedExpertsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Expert;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedExpertsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExpertUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedExpertsConnectionWhere>;
};

export type GraphChangeAffectedExpertsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedExpertsUpdateConnectionInput>;
};

export type GraphChangeAffectedFacilitiesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedFacilitiesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedFacilitiesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedFacilitiesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<FacilityConnectWhere>;
};

export type GraphChangeAffectedFacilitiesConnection = {
  readonly __typename?: 'GraphChangeAffectedFacilitiesConnection';
  readonly aggregate: GraphChangeFacilityAffectedFacilitiesAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedFacilitiesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedFacilitiesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedFacilitiesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedFacilitiesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedFacilitiesConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedFacilitiesConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedFacilitiesConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedFacilitiesConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedFacilitiesConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedFacilitiesConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedFacilitiesConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
};

export type GraphChangeAffectedFacilitiesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<FacilitySort>;
};

export type GraphChangeAffectedFacilitiesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<FacilityWhere>;
};

export type GraphChangeAffectedFacilitiesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: FacilityCreateInput;
};

export type GraphChangeAffectedFacilitiesDeleteFieldInput = {
  readonly delete: InputMaybe<FacilityDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
};

export type GraphChangeAffectedFacilitiesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<FacilityDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
};

export type GraphChangeAffectedFacilitiesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesCreateFieldInput>>;
};

export type GraphChangeAffectedFacilitiesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedFacilitiesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly facilityType: InputMaybe<StringScalarAggregationFilters>;
  readonly location: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type GraphChangeAffectedFacilitiesRelationship = {
  readonly __typename?: 'GraphChangeAffectedFacilitiesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Facility;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedFacilitiesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<FacilityUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedFacilitiesConnectionWhere>;
};

export type GraphChangeAffectedFacilitiesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedFacilitiesUpdateConnectionInput>;
};

export type GraphChangeAffectedMaterialsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedMaterialsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedMaterialsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedMaterialsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<MaterialConnectWhere>;
};

export type GraphChangeAffectedMaterialsConnection = {
  readonly __typename?: 'GraphChangeAffectedMaterialsConnection';
  readonly aggregate: GraphChangeMaterialAffectedMaterialsAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedMaterialsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedMaterialsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedMaterialsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedMaterialsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedMaterialsConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedMaterialsConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedMaterialsConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedMaterialsConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedMaterialsConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedMaterialsConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedMaterialsConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
};

export type GraphChangeAffectedMaterialsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<MaterialSort>;
};

export type GraphChangeAffectedMaterialsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<MaterialWhere>;
};

export type GraphChangeAffectedMaterialsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: MaterialCreateInput;
};

export type GraphChangeAffectedMaterialsDeleteFieldInput = {
  readonly delete: InputMaybe<MaterialDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
};

export type GraphChangeAffectedMaterialsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<MaterialDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
};

export type GraphChangeAffectedMaterialsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsCreateFieldInput>>;
};

export type GraphChangeAffectedMaterialsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedMaterialsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsNodeAggregationWhereInput>>;
  readonly category: InputMaybe<StringScalarAggregationFilters>;
  readonly composition: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type GraphChangeAffectedMaterialsRelationship = {
  readonly __typename?: 'GraphChangeAffectedMaterialsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Material;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedMaterialsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<MaterialUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedMaterialsConnectionWhere>;
};

export type GraphChangeAffectedMaterialsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedMaterialsUpdateConnectionInput>;
};

export type GraphChangeAffectedProcessesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedProcessesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedProcessesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedProcessesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ProcessConnectWhere>;
};

export type GraphChangeAffectedProcessesConnection = {
  readonly __typename?: 'GraphChangeAffectedProcessesConnection';
  readonly aggregate: GraphChangeProcessAffectedProcessesAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedProcessesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedProcessesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedProcessesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedProcessesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedProcessesConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedProcessesConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedProcessesConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedProcessesConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedProcessesConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedProcessesConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedProcessesConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
};

export type GraphChangeAffectedProcessesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ProcessSort>;
};

export type GraphChangeAffectedProcessesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ProcessWhere>;
};

export type GraphChangeAffectedProcessesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ProcessCreateInput;
};

export type GraphChangeAffectedProcessesDeleteFieldInput = {
  readonly delete: InputMaybe<ProcessDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
};

export type GraphChangeAffectedProcessesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ProcessDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
};

export type GraphChangeAffectedProcessesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesCreateFieldInput>>;
};

export type GraphChangeAffectedProcessesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedProcessesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly duration: InputMaybe<FloatScalarAggregationFilters>;
  readonly medium: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly pressure: InputMaybe<FloatScalarAggregationFilters>;
  readonly processType: InputMaybe<StringScalarAggregationFilters>;
  readonly temperature: InputMaybe<FloatScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type GraphChangeAffectedProcessesRelationship = {
  readonly __typename?: 'GraphChangeAffectedProcessesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Process;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedProcessesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ProcessUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedProcessesConnectionWhere>;
};

export type GraphChangeAffectedProcessesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedProcessesUpdateConnectionInput>;
};

export type GraphChangeAffectedPropertiesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPropertiesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedPropertiesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedPropertiesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PropertyConnectWhere>;
};

export type GraphChangeAffectedPropertiesConnection = {
  readonly __typename?: 'GraphChangeAffectedPropertiesConnection';
  readonly aggregate: GraphChangePropertyAffectedPropertiesAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedPropertiesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedPropertiesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPropertiesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedPropertiesNodeAggregationWhereInput>;
};

export type GraphChangeAffectedPropertiesConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedPropertiesConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedPropertiesConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedPropertiesConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedPropertiesConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedPropertiesConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedPropertiesConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
};

export type GraphChangeAffectedPropertiesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PropertySort>;
};

export type GraphChangeAffectedPropertiesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PropertyWhere>;
};

export type GraphChangeAffectedPropertiesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PropertyCreateInput;
};

export type GraphChangeAffectedPropertiesDeleteFieldInput = {
  readonly delete: InputMaybe<PropertyDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
};

export type GraphChangeAffectedPropertiesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PropertyDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
};

export type GraphChangeAffectedPropertiesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesCreateFieldInput>>;
};

export type GraphChangeAffectedPropertiesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPropertiesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly propertyType: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly value: InputMaybe<FloatScalarAggregationFilters>;
};

export type GraphChangeAffectedPropertiesRelationship = {
  readonly __typename?: 'GraphChangeAffectedPropertiesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Property;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedPropertiesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PropertyUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedPropertiesConnectionWhere>;
};

export type GraphChangeAffectedPropertiesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedPropertiesUpdateConnectionInput>;
};

export type GraphChangeAffectedPublicationsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPublicationsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedPublicationsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedPublicationsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PublicationConnectWhere>;
};

export type GraphChangeAffectedPublicationsConnection = {
  readonly __typename?: 'GraphChangeAffectedPublicationsConnection';
  readonly aggregate: GraphChangePublicationAffectedPublicationsAggregateSelection;
  readonly edges: ReadonlyArray<GraphChangeAffectedPublicationsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphChangeAffectedPublicationsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPublicationsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<GraphChangeAffectedPublicationsNodeAggregationWhereInput>;
};

export type GraphChangeAffectedPublicationsConnectionFilters = {
  /** Filter GraphChanges by aggregating results on related GraphChangeAffectedPublicationsConnections */
  readonly aggregate: InputMaybe<GraphChangeAffectedPublicationsConnectionAggregateInput>;
  /** Return GraphChanges where all of the related GraphChangeAffectedPublicationsConnections match this filter */
  readonly all: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
  /** Return GraphChanges where none of the related GraphChangeAffectedPublicationsConnections match this filter */
  readonly none: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
  /** Return GraphChanges where one of the related GraphChangeAffectedPublicationsConnections match this filter */
  readonly single: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
  /** Return GraphChanges where some of the related GraphChangeAffectedPublicationsConnections match this filter */
  readonly some: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
};

export type GraphChangeAffectedPublicationsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PublicationSort>;
};

export type GraphChangeAffectedPublicationsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectionWhere>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PublicationWhere>;
};

export type GraphChangeAffectedPublicationsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PublicationCreateInput;
};

export type GraphChangeAffectedPublicationsDeleteFieldInput = {
  readonly delete: InputMaybe<PublicationDeleteInput>;
  readonly where: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
};

export type GraphChangeAffectedPublicationsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PublicationDisconnectInput>;
  readonly where: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
};

export type GraphChangeAffectedPublicationsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsCreateFieldInput>>;
};

export type GraphChangeAffectedPublicationsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<GraphChangeAffectedPublicationsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly doi: InputMaybe<StringScalarAggregationFilters>;
  readonly fileKey: InputMaybe<StringScalarAggregationFilters>;
  readonly s3Bucket: InputMaybe<StringScalarAggregationFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarAggregationFilters>;
  readonly sourceType: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly url: InputMaybe<StringScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type GraphChangeAffectedPublicationsRelationship = {
  readonly __typename?: 'GraphChangeAffectedPublicationsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Publication;
  readonly properties: EvidenceProperties;
};

export type GraphChangeAffectedPublicationsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PublicationUpdateInput>;
  readonly where: InputMaybe<GraphChangeAffectedPublicationsConnectionWhere>;
};

export type GraphChangeAffectedPublicationsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsDisconnectFieldInput>>;
  readonly update: InputMaybe<GraphChangeAffectedPublicationsUpdateConnectionInput>;
};

export type GraphChangeAggregate = {
  readonly __typename?: 'GraphChangeAggregate';
  readonly count: Count;
  readonly node: GraphChangeAggregateNode;
};

export type GraphChangeAggregateNode = {
  readonly __typename?: 'GraphChangeAggregateNode';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type GraphChangeConnectInput = {
  readonly affectedEquipment: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentConnectFieldInput>>;
  readonly affectedExperiments: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsConnectFieldInput>>;
  readonly affectedExperts: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsConnectFieldInput>>;
  readonly affectedFacilities: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesConnectFieldInput>>;
  readonly affectedMaterials: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsConnectFieldInput>>;
  readonly affectedProcesses: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesConnectFieldInput>>;
  readonly affectedProperties: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesConnectFieldInput>>;
  readonly affectedPublications: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsConnectFieldInput>>;
};

export type GraphChangeConnectWhere = {
  readonly node: GraphChangeWhere;
};

export type GraphChangeCreateInput = {
  readonly action: Scalars['String']['input'];
  readonly affectedEquipment: InputMaybe<GraphChangeAffectedEquipmentFieldInput>;
  readonly affectedExperiments: InputMaybe<GraphChangeAffectedExperimentsFieldInput>;
  readonly affectedExperts: InputMaybe<GraphChangeAffectedExpertsFieldInput>;
  readonly affectedFacilities: InputMaybe<GraphChangeAffectedFacilitiesFieldInput>;
  readonly affectedMaterials: InputMaybe<GraphChangeAffectedMaterialsFieldInput>;
  readonly affectedProcesses: InputMaybe<GraphChangeAffectedProcessesFieldInput>;
  readonly affectedProperties: InputMaybe<GraphChangeAffectedPropertiesFieldInput>;
  readonly affectedPublications: InputMaybe<GraphChangeAffectedPublicationsFieldInput>;
  readonly createdAt: Scalars['DateTime']['input'];
  readonly createdBy: InputMaybe<Scalars['String']['input']>;
  readonly details: InputMaybe<Scalars['String']['input']>;
  readonly entityId: InputMaybe<Scalars['ID']['input']>;
  readonly entityType: InputMaybe<Scalars['String']['input']>;
  readonly id: Scalars['ID']['input'];
  readonly source: InputMaybe<Scalars['String']['input']>;
  readonly summary: InputMaybe<Scalars['String']['input']>;
};

export type GraphChangeDeleteInput = {
  readonly affectedEquipment: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentDeleteFieldInput>>;
  readonly affectedExperiments: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsDeleteFieldInput>>;
  readonly affectedExperts: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsDeleteFieldInput>>;
  readonly affectedFacilities: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesDeleteFieldInput>>;
  readonly affectedMaterials: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsDeleteFieldInput>>;
  readonly affectedProcesses: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesDeleteFieldInput>>;
  readonly affectedProperties: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesDeleteFieldInput>>;
  readonly affectedPublications: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsDeleteFieldInput>>;
};

export type GraphChangeDisconnectInput = {
  readonly affectedEquipment: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentDisconnectFieldInput>>;
  readonly affectedExperiments: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsDisconnectFieldInput>>;
  readonly affectedExperts: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsDisconnectFieldInput>>;
  readonly affectedFacilities: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesDisconnectFieldInput>>;
  readonly affectedMaterials: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsDisconnectFieldInput>>;
  readonly affectedProcesses: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesDisconnectFieldInput>>;
  readonly affectedProperties: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesDisconnectFieldInput>>;
  readonly affectedPublications: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsDisconnectFieldInput>>;
};

export type GraphChangeEdge = {
  readonly __typename?: 'GraphChangeEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
};

export type GraphChangeEquipmentAffectedEquipmentAggregateSelection = {
  readonly __typename?: 'GraphChangeEquipmentAffectedEquipmentAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeEquipmentAffectedEquipmentEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeEquipmentAffectedEquipmentNodeAggregateSelection>;
};

export type GraphChangeEquipmentAffectedEquipmentEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeEquipmentAffectedEquipmentEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeEquipmentAffectedEquipmentNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeEquipmentAffectedEquipmentNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly equipmentType: StringAggregateSelection;
  readonly facilityName: StringAggregateSelection;
  readonly manufacturer: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeExperimentAffectedExperimentsAggregateSelection = {
  readonly __typename?: 'GraphChangeExperimentAffectedExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeExperimentAffectedExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeExperimentAffectedExperimentsNodeAggregateSelection>;
};

export type GraphChangeExperimentAffectedExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeExperimentAffectedExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeExperimentAffectedExperimentsNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeExperimentAffectedExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type GraphChangeExpertAffectedExpertsAggregateSelection = {
  readonly __typename?: 'GraphChangeExpertAffectedExpertsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeExpertAffectedExpertsEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeExpertAffectedExpertsNodeAggregateSelection>;
};

export type GraphChangeExpertAffectedExpertsEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeExpertAffectedExpertsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeExpertAffectedExpertsNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeExpertAffectedExpertsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly organization: StringAggregateSelection;
  readonly role: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeFacilityAffectedFacilitiesAggregateSelection = {
  readonly __typename?: 'GraphChangeFacilityAffectedFacilitiesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeFacilityAffectedFacilitiesEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeFacilityAffectedFacilitiesNodeAggregateSelection>;
};

export type GraphChangeFacilityAffectedFacilitiesEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeFacilityAffectedFacilitiesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeFacilityAffectedFacilitiesNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeFacilityAffectedFacilitiesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly facilityType: StringAggregateSelection;
  readonly location: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeMaterialAffectedMaterialsAggregateSelection = {
  readonly __typename?: 'GraphChangeMaterialAffectedMaterialsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeMaterialAffectedMaterialsEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeMaterialAffectedMaterialsNodeAggregateSelection>;
};

export type GraphChangeMaterialAffectedMaterialsEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeMaterialAffectedMaterialsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeMaterialAffectedMaterialsNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeMaterialAffectedMaterialsNodeAggregateSelection';
  readonly category: StringAggregateSelection;
  readonly composition: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeProcessAffectedProcessesAggregateSelection = {
  readonly __typename?: 'GraphChangeProcessAffectedProcessesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangeProcessAffectedProcessesEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangeProcessAffectedProcessesNodeAggregateSelection>;
};

export type GraphChangeProcessAffectedProcessesEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangeProcessAffectedProcessesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangeProcessAffectedProcessesNodeAggregateSelection = {
  readonly __typename?: 'GraphChangeProcessAffectedProcessesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly duration: FloatAggregateSelection;
  readonly medium: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly pressure: FloatAggregateSelection;
  readonly processType: StringAggregateSelection;
  readonly temperature: FloatAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangePropertyAffectedPropertiesAggregateSelection = {
  readonly __typename?: 'GraphChangePropertyAffectedPropertiesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangePropertyAffectedPropertiesEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangePropertyAffectedPropertiesNodeAggregateSelection>;
};

export type GraphChangePropertyAffectedPropertiesEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangePropertyAffectedPropertiesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangePropertyAffectedPropertiesNodeAggregateSelection = {
  readonly __typename?: 'GraphChangePropertyAffectedPropertiesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly propertyType: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly value: FloatAggregateSelection;
};

export type GraphChangePublicationAffectedPublicationsAggregateSelection = {
  readonly __typename?: 'GraphChangePublicationAffectedPublicationsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<GraphChangePublicationAffectedPublicationsEdgeAggregateSelection>;
  readonly node: Maybe<GraphChangePublicationAffectedPublicationsNodeAggregateSelection>;
};

export type GraphChangePublicationAffectedPublicationsEdgeAggregateSelection = {
  readonly __typename?: 'GraphChangePublicationAffectedPublicationsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type GraphChangePublicationAffectedPublicationsNodeAggregateSelection = {
  readonly __typename?: 'GraphChangePublicationAffectedPublicationsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly doi: StringAggregateSelection;
  readonly fileKey: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sourceType: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly url: StringAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type GraphChangeRelationshipFilters = {
  /** Filter type where all of the related GraphChanges match this filter */
  readonly all: InputMaybe<GraphChangeWhere>;
  /** Filter type where none of the related GraphChanges match this filter */
  readonly none: InputMaybe<GraphChangeWhere>;
  /** Filter type where one of the related GraphChanges match this filter */
  readonly single: InputMaybe<GraphChangeWhere>;
  /** Filter type where some of the related GraphChanges match this filter */
  readonly some: InputMaybe<GraphChangeWhere>;
};

/** Fields to sort GraphChanges by. The order in which sorts are applied is not guaranteed when specifying many fields in one GraphChangeSort object. */
export type GraphChangeSort = {
  readonly action: InputMaybe<SortDirection>;
  readonly createdAt: InputMaybe<SortDirection>;
  readonly createdBy: InputMaybe<SortDirection>;
  readonly details: InputMaybe<SortDirection>;
  readonly entityId: InputMaybe<SortDirection>;
  readonly entityType: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly source: InputMaybe<SortDirection>;
  readonly summary: InputMaybe<SortDirection>;
};

export type GraphChangeUpdateInput = {
  readonly action: InputMaybe<StringScalarMutations>;
  readonly affectedEquipment: InputMaybe<ReadonlyArray<GraphChangeAffectedEquipmentUpdateFieldInput>>;
  readonly affectedExperiments: InputMaybe<ReadonlyArray<GraphChangeAffectedExperimentsUpdateFieldInput>>;
  readonly affectedExperts: InputMaybe<ReadonlyArray<GraphChangeAffectedExpertsUpdateFieldInput>>;
  readonly affectedFacilities: InputMaybe<ReadonlyArray<GraphChangeAffectedFacilitiesUpdateFieldInput>>;
  readonly affectedMaterials: InputMaybe<ReadonlyArray<GraphChangeAffectedMaterialsUpdateFieldInput>>;
  readonly affectedProcesses: InputMaybe<ReadonlyArray<GraphChangeAffectedProcessesUpdateFieldInput>>;
  readonly affectedProperties: InputMaybe<ReadonlyArray<GraphChangeAffectedPropertiesUpdateFieldInput>>;
  readonly affectedPublications: InputMaybe<ReadonlyArray<GraphChangeAffectedPublicationsUpdateFieldInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly createdBy: InputMaybe<StringScalarMutations>;
  readonly details: InputMaybe<StringScalarMutations>;
  readonly entityId: InputMaybe<IdScalarMutations>;
  readonly entityType: InputMaybe<StringScalarMutations>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly source: InputMaybe<StringScalarMutations>;
  readonly summary: InputMaybe<StringScalarMutations>;
};

export type GraphChangeWhere = {
  readonly AND: InputMaybe<ReadonlyArray<GraphChangeWhere>>;
  readonly NOT: InputMaybe<GraphChangeWhere>;
  readonly OR: InputMaybe<ReadonlyArray<GraphChangeWhere>>;
  readonly action: InputMaybe<StringScalarFilters>;
  readonly affectedEquipment: InputMaybe<EquipmentRelationshipFilters>;
  readonly affectedEquipmentConnection: InputMaybe<GraphChangeAffectedEquipmentConnectionFilters>;
  readonly affectedExperiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly affectedExperimentsConnection: InputMaybe<GraphChangeAffectedExperimentsConnectionFilters>;
  readonly affectedExperts: InputMaybe<ExpertRelationshipFilters>;
  readonly affectedExpertsConnection: InputMaybe<GraphChangeAffectedExpertsConnectionFilters>;
  readonly affectedFacilities: InputMaybe<FacilityRelationshipFilters>;
  readonly affectedFacilitiesConnection: InputMaybe<GraphChangeAffectedFacilitiesConnectionFilters>;
  readonly affectedMaterials: InputMaybe<MaterialRelationshipFilters>;
  readonly affectedMaterialsConnection: InputMaybe<GraphChangeAffectedMaterialsConnectionFilters>;
  readonly affectedProcesses: InputMaybe<ProcessRelationshipFilters>;
  readonly affectedProcessesConnection: InputMaybe<GraphChangeAffectedProcessesConnectionFilters>;
  readonly affectedProperties: InputMaybe<PropertyRelationshipFilters>;
  readonly affectedPropertiesConnection: InputMaybe<GraphChangeAffectedPropertiesConnectionFilters>;
  readonly affectedPublications: InputMaybe<PublicationRelationshipFilters>;
  readonly affectedPublicationsConnection: InputMaybe<GraphChangeAffectedPublicationsConnectionFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly createdBy: InputMaybe<StringScalarFilters>;
  readonly details: InputMaybe<StringScalarFilters>;
  readonly entityId: InputMaybe<IdScalarFilters>;
  readonly entityType: InputMaybe<StringScalarFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly source: InputMaybe<StringScalarFilters>;
  readonly summary: InputMaybe<StringScalarFilters>;
};

export type GraphChangesConnection = {
  readonly __typename?: 'GraphChangesConnection';
  readonly aggregate: GraphChangeAggregate;
  readonly edges: ReadonlyArray<GraphChangeEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type GraphologyEdge = {
  readonly __typename?: 'GraphologyEdge';
  readonly attributes: GraphologyEdgeAttributes;
  readonly key: Scalars['ID']['output'];
  readonly source: Scalars['ID']['output'];
  readonly target: Scalars['ID']['output'];
};

export type GraphologyEdgeAttributes = {
  readonly __typename?: 'GraphologyEdgeAttributes';
  readonly confidence: Maybe<Scalars['Float']['output']>;
  readonly highlighted: Maybe<Scalars['Boolean']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly label: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type GraphologyNode = {
  readonly __typename?: 'GraphologyNode';
  readonly attributes: GraphologyNodeAttributes;
  readonly key: Scalars['ID']['output'];
};

export type GraphologyNodeAttributes = {
  readonly __typename?: 'GraphologyNodeAttributes';
  readonly description: Maybe<Scalars['String']['output']>;
  readonly highlighted: Maybe<Scalars['Boolean']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly label: Scalars['String']['output'];
  readonly type: Scalars['String']['output'];
};

export type GraphologyPayload = {
  readonly __typename?: 'GraphologyPayload';
  readonly edges: ReadonlyArray<GraphologyEdge>;
  readonly nodes: ReadonlyArray<GraphologyNode>;
};

/** ID filters */
export type IdScalarFilters = {
  readonly contains: InputMaybe<Scalars['ID']['input']>;
  readonly endsWith: InputMaybe<Scalars['ID']['input']>;
  readonly eq: InputMaybe<Scalars['ID']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['ID']['input']>>;
  readonly startsWith: InputMaybe<Scalars['ID']['input']>;
};

/** ID mutations */
export type IdScalarMutations = {
  readonly set: InputMaybe<Scalars['ID']['input']>;
};

export type IntAggregateSelection = {
  readonly __typename?: 'IntAggregateSelection';
  readonly average: Maybe<Scalars['Float']['output']>;
  readonly max: Maybe<Scalars['Int']['output']>;
  readonly min: Maybe<Scalars['Int']['output']>;
  readonly sum: Maybe<Scalars['Int']['output']>;
};

/** Filters for an aggregation of an int field */
export type IntScalarAggregationFilters = {
  readonly average: InputMaybe<FloatScalarFilters>;
  readonly max: InputMaybe<IntScalarFilters>;
  readonly min: InputMaybe<IntScalarFilters>;
  readonly sum: InputMaybe<IntScalarFilters>;
};

/** Int filters */
export type IntScalarFilters = {
  readonly eq: InputMaybe<Scalars['Int']['input']>;
  readonly gt: InputMaybe<Scalars['Int']['input']>;
  readonly gte: InputMaybe<Scalars['Int']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['Int']['input']>>;
  readonly lt: InputMaybe<Scalars['Int']['input']>;
  readonly lte: InputMaybe<Scalars['Int']['input']>;
};

/** Int mutations */
export type IntScalarMutations = {
  readonly add: InputMaybe<Scalars['Int']['input']>;
  readonly set: InputMaybe<Scalars['Int']['input']>;
  readonly subtract: InputMaybe<Scalars['Int']['input']>;
};

/** Mutations for a list for String */
export type ListStringMutations = {
  readonly pop: InputMaybe<Scalars['Int']['input']>;
  readonly push: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly set: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
};

export type Material = {
  readonly __typename?: 'Material';
  readonly category: Maybe<Scalars['String']['output']>;
  readonly composition: Maybe<Scalars['String']['output']>;
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: MaterialGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly usedByExperiments: ReadonlyArray<Experiment>;
  readonly usedByExperimentsConnection: MaterialUsedByExperimentsConnection;
  readonly usedByProcesses: ReadonlyArray<Process>;
  readonly usedByProcessesConnection: MaterialUsedByProcessesConnection;
};


export type MaterialGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type MaterialGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectionSort>>;
  where: InputMaybe<MaterialGraphChangesConnectionWhere>;
};


export type MaterialUsedByExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type MaterialUsedByExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectionSort>>;
  where: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
};


export type MaterialUsedByProcessesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type MaterialUsedByProcessesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectionSort>>;
  where: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
};

export type MaterialAggregate = {
  readonly __typename?: 'MaterialAggregate';
  readonly count: Count;
  readonly node: MaterialAggregateNode;
};

export type MaterialAggregateNode = {
  readonly __typename?: 'MaterialAggregateNode';
  readonly category: StringAggregateSelection;
  readonly composition: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type MaterialConnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectFieldInput>>;
  readonly usedByExperiments: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectFieldInput>>;
  readonly usedByProcesses: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectFieldInput>>;
};

export type MaterialConnectWhere = {
  readonly node: MaterialWhere;
};

export type MaterialCreateInput = {
  readonly category: InputMaybe<Scalars['String']['input']>;
  readonly composition: InputMaybe<Scalars['String']['input']>;
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly description: InputMaybe<Scalars['String']['input']>;
  readonly graphChanges: InputMaybe<MaterialGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly name: Scalars['String']['input'];
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly usedByExperiments: InputMaybe<MaterialUsedByExperimentsFieldInput>;
  readonly usedByProcesses: InputMaybe<MaterialUsedByProcessesFieldInput>;
};

export type MaterialDeleteInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<MaterialGraphChangesDeleteFieldInput>>;
  readonly usedByExperiments: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsDeleteFieldInput>>;
  readonly usedByProcesses: InputMaybe<ReadonlyArray<MaterialUsedByProcessesDeleteFieldInput>>;
};

export type MaterialDisconnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<MaterialGraphChangesDisconnectFieldInput>>;
  readonly usedByExperiments: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsDisconnectFieldInput>>;
  readonly usedByProcesses: InputMaybe<ReadonlyArray<MaterialUsedByProcessesDisconnectFieldInput>>;
};

export type MaterialEdge = {
  readonly __typename?: 'MaterialEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Material;
};

export type MaterialExperimentUsedByExperimentsAggregateSelection = {
  readonly __typename?: 'MaterialExperimentUsedByExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<MaterialExperimentUsedByExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<MaterialExperimentUsedByExperimentsNodeAggregateSelection>;
};

export type MaterialExperimentUsedByExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'MaterialExperimentUsedByExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type MaterialExperimentUsedByExperimentsNodeAggregateSelection = {
  readonly __typename?: 'MaterialExperimentUsedByExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type MaterialGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'MaterialGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<MaterialGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<MaterialGraphChangeGraphChangesNodeAggregateSelection>;
};

export type MaterialGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'MaterialGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type MaterialGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'MaterialGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type MaterialGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<MaterialGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialGraphChangesNodeAggregationWhereInput>;
};

export type MaterialGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type MaterialGraphChangesConnection = {
  readonly __typename?: 'MaterialGraphChangesConnection';
  readonly aggregate: MaterialGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<MaterialGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type MaterialGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<MaterialGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialGraphChangesNodeAggregationWhereInput>;
};

export type MaterialGraphChangesConnectionFilters = {
  /** Filter Materials by aggregating results on related MaterialGraphChangesConnections */
  readonly aggregate: InputMaybe<MaterialGraphChangesConnectionAggregateInput>;
  /** Return Materials where all of the related MaterialGraphChangesConnections match this filter */
  readonly all: InputMaybe<MaterialGraphChangesConnectionWhere>;
  /** Return Materials where none of the related MaterialGraphChangesConnections match this filter */
  readonly none: InputMaybe<MaterialGraphChangesConnectionWhere>;
  /** Return Materials where one of the related MaterialGraphChangesConnections match this filter */
  readonly single: InputMaybe<MaterialGraphChangesConnectionWhere>;
  /** Return Materials where some of the related MaterialGraphChangesConnections match this filter */
  readonly some: InputMaybe<MaterialGraphChangesConnectionWhere>;
};

export type MaterialGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type MaterialGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<MaterialGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type MaterialGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type MaterialGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<MaterialGraphChangesConnectionWhere>;
};

export type MaterialGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<MaterialGraphChangesConnectionWhere>;
};

export type MaterialGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialGraphChangesCreateFieldInput>>;
};

export type MaterialGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<MaterialGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type MaterialGraphChangesRelationship = {
  readonly __typename?: 'MaterialGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type MaterialGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<MaterialGraphChangesConnectionWhere>;
};

export type MaterialGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<MaterialGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<MaterialGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<MaterialGraphChangesUpdateConnectionInput>;
};

export type MaterialProcessUsedByProcessesAggregateSelection = {
  readonly __typename?: 'MaterialProcessUsedByProcessesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<MaterialProcessUsedByProcessesEdgeAggregateSelection>;
  readonly node: Maybe<MaterialProcessUsedByProcessesNodeAggregateSelection>;
};

export type MaterialProcessUsedByProcessesEdgeAggregateSelection = {
  readonly __typename?: 'MaterialProcessUsedByProcessesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type MaterialProcessUsedByProcessesNodeAggregateSelection = {
  readonly __typename?: 'MaterialProcessUsedByProcessesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly duration: FloatAggregateSelection;
  readonly medium: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly pressure: FloatAggregateSelection;
  readonly processType: StringAggregateSelection;
  readonly temperature: FloatAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type MaterialRelationshipFilters = {
  /** Filter type where all of the related Materials match this filter */
  readonly all: InputMaybe<MaterialWhere>;
  /** Filter type where none of the related Materials match this filter */
  readonly none: InputMaybe<MaterialWhere>;
  /** Filter type where one of the related Materials match this filter */
  readonly single: InputMaybe<MaterialWhere>;
  /** Filter type where some of the related Materials match this filter */
  readonly some: InputMaybe<MaterialWhere>;
};

/** Fields to sort Materials by. The order in which sorts are applied is not guaranteed when specifying many fields in one MaterialSort object. */
export type MaterialSort = {
  readonly category: InputMaybe<SortDirection>;
  readonly composition: InputMaybe<SortDirection>;
  readonly createdAt: InputMaybe<SortDirection>;
  readonly description: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type MaterialUpdateInput = {
  readonly category: InputMaybe<StringScalarMutations>;
  readonly composition: InputMaybe<StringScalarMutations>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly description: InputMaybe<StringScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<MaterialGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly usedByExperiments: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsUpdateFieldInput>>;
  readonly usedByProcesses: InputMaybe<ReadonlyArray<MaterialUsedByProcessesUpdateFieldInput>>;
};

export type MaterialUsedByExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<MaterialUsedByExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialUsedByExperimentsNodeAggregationWhereInput>;
};

export type MaterialUsedByExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type MaterialUsedByExperimentsConnection = {
  readonly __typename?: 'MaterialUsedByExperimentsConnection';
  readonly aggregate: MaterialExperimentUsedByExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<MaterialUsedByExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type MaterialUsedByExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<MaterialUsedByExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialUsedByExperimentsNodeAggregationWhereInput>;
};

export type MaterialUsedByExperimentsConnectionFilters = {
  /** Filter Materials by aggregating results on related MaterialUsedByExperimentsConnections */
  readonly aggregate: InputMaybe<MaterialUsedByExperimentsConnectionAggregateInput>;
  /** Return Materials where all of the related MaterialUsedByExperimentsConnections match this filter */
  readonly all: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
  /** Return Materials where none of the related MaterialUsedByExperimentsConnections match this filter */
  readonly none: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
  /** Return Materials where one of the related MaterialUsedByExperimentsConnections match this filter */
  readonly single: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
  /** Return Materials where some of the related MaterialUsedByExperimentsConnections match this filter */
  readonly some: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
};

export type MaterialUsedByExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type MaterialUsedByExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type MaterialUsedByExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type MaterialUsedByExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
};

export type MaterialUsedByExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
};

export type MaterialUsedByExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsCreateFieldInput>>;
};

export type MaterialUsedByExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<MaterialUsedByExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type MaterialUsedByExperimentsRelationship = {
  readonly __typename?: 'MaterialUsedByExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type MaterialUsedByExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<MaterialUsedByExperimentsConnectionWhere>;
};

export type MaterialUsedByExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<MaterialUsedByExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<MaterialUsedByExperimentsUpdateConnectionInput>;
};

export type MaterialUsedByProcessesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByProcessesAggregateInput>>;
  readonly NOT: InputMaybe<MaterialUsedByProcessesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByProcessesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialUsedByProcessesNodeAggregationWhereInput>;
};

export type MaterialUsedByProcessesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ProcessConnectWhere>;
};

export type MaterialUsedByProcessesConnection = {
  readonly __typename?: 'MaterialUsedByProcessesConnection';
  readonly aggregate: MaterialProcessUsedByProcessesAggregateSelection;
  readonly edges: ReadonlyArray<MaterialUsedByProcessesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type MaterialUsedByProcessesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<MaterialUsedByProcessesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<MaterialUsedByProcessesNodeAggregationWhereInput>;
};

export type MaterialUsedByProcessesConnectionFilters = {
  /** Filter Materials by aggregating results on related MaterialUsedByProcessesConnections */
  readonly aggregate: InputMaybe<MaterialUsedByProcessesConnectionAggregateInput>;
  /** Return Materials where all of the related MaterialUsedByProcessesConnections match this filter */
  readonly all: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
  /** Return Materials where none of the related MaterialUsedByProcessesConnections match this filter */
  readonly none: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
  /** Return Materials where one of the related MaterialUsedByProcessesConnections match this filter */
  readonly single: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
  /** Return Materials where some of the related MaterialUsedByProcessesConnections match this filter */
  readonly some: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
};

export type MaterialUsedByProcessesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ProcessSort>;
};

export type MaterialUsedByProcessesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectionWhere>>;
  readonly NOT: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ProcessWhere>;
};

export type MaterialUsedByProcessesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ProcessCreateInput;
};

export type MaterialUsedByProcessesDeleteFieldInput = {
  readonly delete: InputMaybe<ProcessDeleteInput>;
  readonly where: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
};

export type MaterialUsedByProcessesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ProcessDisconnectInput>;
  readonly where: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
};

export type MaterialUsedByProcessesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialUsedByProcessesCreateFieldInput>>;
};

export type MaterialUsedByProcessesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialUsedByProcessesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<MaterialUsedByProcessesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialUsedByProcessesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly duration: InputMaybe<FloatScalarAggregationFilters>;
  readonly medium: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly pressure: InputMaybe<FloatScalarAggregationFilters>;
  readonly processType: InputMaybe<StringScalarAggregationFilters>;
  readonly temperature: InputMaybe<FloatScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type MaterialUsedByProcessesRelationship = {
  readonly __typename?: 'MaterialUsedByProcessesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Process;
  readonly properties: EvidenceProperties;
};

export type MaterialUsedByProcessesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ProcessUpdateInput>;
  readonly where: InputMaybe<MaterialUsedByProcessesConnectionWhere>;
};

export type MaterialUsedByProcessesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialUsedByProcessesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<MaterialUsedByProcessesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<MaterialUsedByProcessesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<MaterialUsedByProcessesDisconnectFieldInput>>;
  readonly update: InputMaybe<MaterialUsedByProcessesUpdateConnectionInput>;
};

export type MaterialWhere = {
  readonly AND: InputMaybe<ReadonlyArray<MaterialWhere>>;
  readonly NOT: InputMaybe<MaterialWhere>;
  readonly OR: InputMaybe<ReadonlyArray<MaterialWhere>>;
  readonly category: InputMaybe<StringScalarFilters>;
  readonly composition: InputMaybe<StringScalarFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly description: InputMaybe<StringScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<MaterialGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly usedByExperiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly usedByExperimentsConnection: InputMaybe<MaterialUsedByExperimentsConnectionFilters>;
  readonly usedByProcesses: InputMaybe<ProcessRelationshipFilters>;
  readonly usedByProcessesConnection: InputMaybe<MaterialUsedByProcessesConnectionFilters>;
};

export type MaterialsConnection = {
  readonly __typename?: 'MaterialsConnection';
  readonly aggregate: MaterialAggregate;
  readonly edges: ReadonlyArray<MaterialEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type Mutation = {
  readonly __typename?: 'Mutation';
  readonly createEquipment: CreateEquipmentMutationResponse;
  readonly createExperiments: CreateExperimentsMutationResponse;
  readonly createExperts: CreateExpertsMutationResponse;
  readonly createFacilities: CreateFacilitiesMutationResponse;
  readonly createGraphChanges: CreateGraphChangesMutationResponse;
  readonly createMaterials: CreateMaterialsMutationResponse;
  readonly createProcesses: CreateProcessesMutationResponse;
  readonly createProperties: CreatePropertiesMutationResponse;
  readonly createPublications: CreatePublicationsMutationResponse;
  readonly createUploadedFiles: CreateUploadedFilesMutationResponse;
  readonly deleteEquipment: DeleteInfo;
  readonly deleteExperiments: DeleteInfo;
  readonly deleteExperts: DeleteInfo;
  readonly deleteFacilities: DeleteInfo;
  readonly deleteGraphChanges: DeleteInfo;
  readonly deleteMaterials: DeleteInfo;
  readonly deleteProcesses: DeleteInfo;
  readonly deleteProperties: DeleteInfo;
  readonly deletePublications: DeleteInfo;
  readonly deleteUploadedFiles: DeleteInfo;
  readonly updateEquipment: UpdateEquipmentMutationResponse;
  readonly updateExperiments: UpdateExperimentsMutationResponse;
  readonly updateExperts: UpdateExpertsMutationResponse;
  readonly updateFacilities: UpdateFacilitiesMutationResponse;
  readonly updateGraphChanges: UpdateGraphChangesMutationResponse;
  readonly updateMaterials: UpdateMaterialsMutationResponse;
  readonly updateProcesses: UpdateProcessesMutationResponse;
  readonly updateProperties: UpdatePropertiesMutationResponse;
  readonly updatePublications: UpdatePublicationsMutationResponse;
  readonly updateUploadedFiles: UpdateUploadedFilesMutationResponse;
};


export type MutationCreateEquipmentArgs = {
  input: ReadonlyArray<EquipmentCreateInput>;
};


export type MutationCreateExperimentsArgs = {
  input: ReadonlyArray<ExperimentCreateInput>;
};


export type MutationCreateExpertsArgs = {
  input: ReadonlyArray<ExpertCreateInput>;
};


export type MutationCreateFacilitiesArgs = {
  input: ReadonlyArray<FacilityCreateInput>;
};


export type MutationCreateGraphChangesArgs = {
  input: ReadonlyArray<GraphChangeCreateInput>;
};


export type MutationCreateMaterialsArgs = {
  input: ReadonlyArray<MaterialCreateInput>;
};


export type MutationCreateProcessesArgs = {
  input: ReadonlyArray<ProcessCreateInput>;
};


export type MutationCreatePropertiesArgs = {
  input: ReadonlyArray<PropertyCreateInput>;
};


export type MutationCreatePublicationsArgs = {
  input: ReadonlyArray<PublicationCreateInput>;
};


export type MutationCreateUploadedFilesArgs = {
  input: ReadonlyArray<UploadedFileCreateInput>;
};


export type MutationDeleteEquipmentArgs = {
  delete: InputMaybe<EquipmentDeleteInput>;
  where: InputMaybe<EquipmentWhere>;
};


export type MutationDeleteExperimentsArgs = {
  delete: InputMaybe<ExperimentDeleteInput>;
  where: InputMaybe<ExperimentWhere>;
};


export type MutationDeleteExpertsArgs = {
  delete: InputMaybe<ExpertDeleteInput>;
  where: InputMaybe<ExpertWhere>;
};


export type MutationDeleteFacilitiesArgs = {
  delete: InputMaybe<FacilityDeleteInput>;
  where: InputMaybe<FacilityWhere>;
};


export type MutationDeleteGraphChangesArgs = {
  delete: InputMaybe<GraphChangeDeleteInput>;
  where: InputMaybe<GraphChangeWhere>;
};


export type MutationDeleteMaterialsArgs = {
  delete: InputMaybe<MaterialDeleteInput>;
  where: InputMaybe<MaterialWhere>;
};


export type MutationDeleteProcessesArgs = {
  delete: InputMaybe<ProcessDeleteInput>;
  where: InputMaybe<ProcessWhere>;
};


export type MutationDeletePropertiesArgs = {
  delete: InputMaybe<PropertyDeleteInput>;
  where: InputMaybe<PropertyWhere>;
};


export type MutationDeletePublicationsArgs = {
  delete: InputMaybe<PublicationDeleteInput>;
  where: InputMaybe<PublicationWhere>;
};


export type MutationDeleteUploadedFilesArgs = {
  delete: InputMaybe<UploadedFileDeleteInput>;
  where: InputMaybe<UploadedFileWhere>;
};


export type MutationUpdateEquipmentArgs = {
  update: InputMaybe<EquipmentUpdateInput>;
  where: InputMaybe<EquipmentWhere>;
};


export type MutationUpdateExperimentsArgs = {
  update: InputMaybe<ExperimentUpdateInput>;
  where: InputMaybe<ExperimentWhere>;
};


export type MutationUpdateExpertsArgs = {
  update: InputMaybe<ExpertUpdateInput>;
  where: InputMaybe<ExpertWhere>;
};


export type MutationUpdateFacilitiesArgs = {
  update: InputMaybe<FacilityUpdateInput>;
  where: InputMaybe<FacilityWhere>;
};


export type MutationUpdateGraphChangesArgs = {
  update: InputMaybe<GraphChangeUpdateInput>;
  where: InputMaybe<GraphChangeWhere>;
};


export type MutationUpdateMaterialsArgs = {
  update: InputMaybe<MaterialUpdateInput>;
  where: InputMaybe<MaterialWhere>;
};


export type MutationUpdateProcessesArgs = {
  update: InputMaybe<ProcessUpdateInput>;
  where: InputMaybe<ProcessWhere>;
};


export type MutationUpdatePropertiesArgs = {
  update: InputMaybe<PropertyUpdateInput>;
  where: InputMaybe<PropertyWhere>;
};


export type MutationUpdatePublicationsArgs = {
  update: InputMaybe<PublicationUpdateInput>;
  where: InputMaybe<PublicationWhere>;
};


export type MutationUpdateUploadedFilesArgs = {
  update: InputMaybe<UploadedFileUpdateInput>;
  where: InputMaybe<UploadedFileWhere>;
};

/** Pagination information (Relay) */
export type PageInfo = {
  readonly __typename?: 'PageInfo';
  readonly endCursor: Maybe<Scalars['String']['output']>;
  readonly hasNextPage: Scalars['Boolean']['output'];
  readonly hasPreviousPage: Scalars['Boolean']['output'];
  readonly startCursor: Maybe<Scalars['String']['output']>;
};

export type Process = {
  readonly __typename?: 'Process';
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly description: Maybe<Scalars['String']['output']>;
  readonly duration: Maybe<Scalars['Float']['output']>;
  readonly experiments: ReadonlyArray<Experiment>;
  readonly experimentsConnection: ProcessExperimentsConnection;
  readonly facilities: ReadonlyArray<Facility>;
  readonly facilitiesConnection: ProcessFacilitiesConnection;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: ProcessGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly materials: ReadonlyArray<Material>;
  readonly materialsConnection: ProcessMaterialsConnection;
  readonly medium: Maybe<Scalars['String']['output']>;
  readonly name: Scalars['String']['output'];
  readonly pressure: Maybe<Scalars['Float']['output']>;
  readonly processType: Maybe<Scalars['String']['output']>;
  readonly temperature: Maybe<Scalars['Float']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
};


export type ProcessExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type ProcessExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessExperimentsConnectionSort>>;
  where: InputMaybe<ProcessExperimentsConnectionWhere>;
};


export type ProcessFacilitiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilitySort>>;
  where: InputMaybe<FacilityWhere>;
};


export type ProcessFacilitiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectionSort>>;
  where: InputMaybe<ProcessFacilitiesConnectionWhere>;
};


export type ProcessGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type ProcessGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectionSort>>;
  where: InputMaybe<ProcessGraphChangesConnectionWhere>;
};


export type ProcessMaterialsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialSort>>;
  where: InputMaybe<MaterialWhere>;
};


export type ProcessMaterialsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessMaterialsConnectionSort>>;
  where: InputMaybe<ProcessMaterialsConnectionWhere>;
};

export type ProcessAggregate = {
  readonly __typename?: 'ProcessAggregate';
  readonly count: Count;
  readonly node: ProcessAggregateNode;
};

export type ProcessAggregateNode = {
  readonly __typename?: 'ProcessAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly duration: FloatAggregateSelection;
  readonly medium: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly pressure: FloatAggregateSelection;
  readonly processType: StringAggregateSelection;
  readonly temperature: FloatAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessConnectInput = {
  readonly experiments: InputMaybe<ReadonlyArray<ProcessExperimentsConnectFieldInput>>;
  readonly facilities: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ProcessMaterialsConnectFieldInput>>;
};

export type ProcessConnectWhere = {
  readonly node: ProcessWhere;
};

export type ProcessCreateInput = {
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly description: InputMaybe<Scalars['String']['input']>;
  readonly duration: InputMaybe<Scalars['Float']['input']>;
  readonly experiments: InputMaybe<ProcessExperimentsFieldInput>;
  readonly facilities: InputMaybe<ProcessFacilitiesFieldInput>;
  readonly graphChanges: InputMaybe<ProcessGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly materials: InputMaybe<ProcessMaterialsFieldInput>;
  readonly medium: InputMaybe<Scalars['String']['input']>;
  readonly name: Scalars['String']['input'];
  readonly pressure: InputMaybe<Scalars['Float']['input']>;
  readonly processType: InputMaybe<Scalars['String']['input']>;
  readonly temperature: InputMaybe<Scalars['Float']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
};

export type ProcessDeleteInput = {
  readonly experiments: InputMaybe<ReadonlyArray<ProcessExperimentsDeleteFieldInput>>;
  readonly facilities: InputMaybe<ReadonlyArray<ProcessFacilitiesDeleteFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ProcessGraphChangesDeleteFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ProcessMaterialsDeleteFieldInput>>;
};

export type ProcessDisconnectInput = {
  readonly experiments: InputMaybe<ReadonlyArray<ProcessExperimentsDisconnectFieldInput>>;
  readonly facilities: InputMaybe<ReadonlyArray<ProcessFacilitiesDisconnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ProcessGraphChangesDisconnectFieldInput>>;
  readonly materials: InputMaybe<ReadonlyArray<ProcessMaterialsDisconnectFieldInput>>;
};

export type ProcessEdge = {
  readonly __typename?: 'ProcessEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Process;
};

export type ProcessExperimentExperimentsAggregateSelection = {
  readonly __typename?: 'ProcessExperimentExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ProcessExperimentExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<ProcessExperimentExperimentsNodeAggregateSelection>;
};

export type ProcessExperimentExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'ProcessExperimentExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessExperimentExperimentsNodeAggregateSelection = {
  readonly __typename?: 'ProcessExperimentExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type ProcessExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<ProcessExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessExperimentsNodeAggregationWhereInput>;
};

export type ProcessExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type ProcessExperimentsConnection = {
  readonly __typename?: 'ProcessExperimentsConnection';
  readonly aggregate: ProcessExperimentExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<ProcessExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProcessExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ProcessExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessExperimentsNodeAggregationWhereInput>;
};

export type ProcessExperimentsConnectionFilters = {
  /** Filter Processes by aggregating results on related ProcessExperimentsConnections */
  readonly aggregate: InputMaybe<ProcessExperimentsConnectionAggregateInput>;
  /** Return Processes where all of the related ProcessExperimentsConnections match this filter */
  readonly all: InputMaybe<ProcessExperimentsConnectionWhere>;
  /** Return Processes where none of the related ProcessExperimentsConnections match this filter */
  readonly none: InputMaybe<ProcessExperimentsConnectionWhere>;
  /** Return Processes where one of the related ProcessExperimentsConnections match this filter */
  readonly single: InputMaybe<ProcessExperimentsConnectionWhere>;
  /** Return Processes where some of the related ProcessExperimentsConnections match this filter */
  readonly some: InputMaybe<ProcessExperimentsConnectionWhere>;
};

export type ProcessExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type ProcessExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<ProcessExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type ProcessExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type ProcessExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<ProcessExperimentsConnectionWhere>;
};

export type ProcessExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<ProcessExperimentsConnectionWhere>;
};

export type ProcessExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessExperimentsCreateFieldInput>>;
};

export type ProcessExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ProcessExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type ProcessExperimentsRelationship = {
  readonly __typename?: 'ProcessExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type ProcessExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<ProcessExperimentsConnectionWhere>;
};

export type ProcessExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ProcessExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ProcessExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<ProcessExperimentsUpdateConnectionInput>;
};

export type ProcessFacilitiesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessFacilitiesAggregateInput>>;
  readonly NOT: InputMaybe<ProcessFacilitiesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessFacilitiesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessFacilitiesNodeAggregationWhereInput>;
};

export type ProcessFacilitiesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<FacilityConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<FacilityConnectWhere>;
};

export type ProcessFacilitiesConnection = {
  readonly __typename?: 'ProcessFacilitiesConnection';
  readonly aggregate: ProcessFacilityFacilitiesAggregateSelection;
  readonly edges: ReadonlyArray<ProcessFacilitiesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProcessFacilitiesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ProcessFacilitiesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessFacilitiesNodeAggregationWhereInput>;
};

export type ProcessFacilitiesConnectionFilters = {
  /** Filter Processes by aggregating results on related ProcessFacilitiesConnections */
  readonly aggregate: InputMaybe<ProcessFacilitiesConnectionAggregateInput>;
  /** Return Processes where all of the related ProcessFacilitiesConnections match this filter */
  readonly all: InputMaybe<ProcessFacilitiesConnectionWhere>;
  /** Return Processes where none of the related ProcessFacilitiesConnections match this filter */
  readonly none: InputMaybe<ProcessFacilitiesConnectionWhere>;
  /** Return Processes where one of the related ProcessFacilitiesConnections match this filter */
  readonly single: InputMaybe<ProcessFacilitiesConnectionWhere>;
  /** Return Processes where some of the related ProcessFacilitiesConnections match this filter */
  readonly some: InputMaybe<ProcessFacilitiesConnectionWhere>;
};

export type ProcessFacilitiesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<FacilitySort>;
};

export type ProcessFacilitiesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectionWhere>>;
  readonly NOT: InputMaybe<ProcessFacilitiesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<FacilityWhere>;
};

export type ProcessFacilitiesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: FacilityCreateInput;
};

export type ProcessFacilitiesDeleteFieldInput = {
  readonly delete: InputMaybe<FacilityDeleteInput>;
  readonly where: InputMaybe<ProcessFacilitiesConnectionWhere>;
};

export type ProcessFacilitiesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<FacilityDisconnectInput>;
  readonly where: InputMaybe<ProcessFacilitiesConnectionWhere>;
};

export type ProcessFacilitiesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessFacilitiesCreateFieldInput>>;
};

export type ProcessFacilitiesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessFacilitiesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ProcessFacilitiesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessFacilitiesNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly facilityType: InputMaybe<StringScalarAggregationFilters>;
  readonly location: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type ProcessFacilitiesRelationship = {
  readonly __typename?: 'ProcessFacilitiesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Facility;
  readonly properties: EvidenceProperties;
};

export type ProcessFacilitiesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<FacilityUpdateInput>;
  readonly where: InputMaybe<ProcessFacilitiesConnectionWhere>;
};

export type ProcessFacilitiesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessFacilitiesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessFacilitiesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ProcessFacilitiesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ProcessFacilitiesDisconnectFieldInput>>;
  readonly update: InputMaybe<ProcessFacilitiesUpdateConnectionInput>;
};

export type ProcessFacilityFacilitiesAggregateSelection = {
  readonly __typename?: 'ProcessFacilityFacilitiesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ProcessFacilityFacilitiesEdgeAggregateSelection>;
  readonly node: Maybe<ProcessFacilityFacilitiesNodeAggregateSelection>;
};

export type ProcessFacilityFacilitiesEdgeAggregateSelection = {
  readonly __typename?: 'ProcessFacilityFacilitiesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessFacilityFacilitiesNodeAggregateSelection = {
  readonly __typename?: 'ProcessFacilityFacilitiesNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly facilityType: StringAggregateSelection;
  readonly location: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'ProcessGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ProcessGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<ProcessGraphChangeGraphChangesNodeAggregateSelection>;
};

export type ProcessGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'ProcessGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'ProcessGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type ProcessGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<ProcessGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessGraphChangesNodeAggregationWhereInput>;
};

export type ProcessGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type ProcessGraphChangesConnection = {
  readonly __typename?: 'ProcessGraphChangesConnection';
  readonly aggregate: ProcessGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<ProcessGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProcessGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ProcessGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessGraphChangesNodeAggregationWhereInput>;
};

export type ProcessGraphChangesConnectionFilters = {
  /** Filter Processes by aggregating results on related ProcessGraphChangesConnections */
  readonly aggregate: InputMaybe<ProcessGraphChangesConnectionAggregateInput>;
  /** Return Processes where all of the related ProcessGraphChangesConnections match this filter */
  readonly all: InputMaybe<ProcessGraphChangesConnectionWhere>;
  /** Return Processes where none of the related ProcessGraphChangesConnections match this filter */
  readonly none: InputMaybe<ProcessGraphChangesConnectionWhere>;
  /** Return Processes where one of the related ProcessGraphChangesConnections match this filter */
  readonly single: InputMaybe<ProcessGraphChangesConnectionWhere>;
  /** Return Processes where some of the related ProcessGraphChangesConnections match this filter */
  readonly some: InputMaybe<ProcessGraphChangesConnectionWhere>;
};

export type ProcessGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type ProcessGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<ProcessGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type ProcessGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type ProcessGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<ProcessGraphChangesConnectionWhere>;
};

export type ProcessGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<ProcessGraphChangesConnectionWhere>;
};

export type ProcessGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessGraphChangesCreateFieldInput>>;
};

export type ProcessGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ProcessGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type ProcessGraphChangesRelationship = {
  readonly __typename?: 'ProcessGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type ProcessGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<ProcessGraphChangesConnectionWhere>;
};

export type ProcessGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ProcessGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ProcessGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<ProcessGraphChangesUpdateConnectionInput>;
};

export type ProcessMaterialMaterialsAggregateSelection = {
  readonly __typename?: 'ProcessMaterialMaterialsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<ProcessMaterialMaterialsEdgeAggregateSelection>;
  readonly node: Maybe<ProcessMaterialMaterialsNodeAggregateSelection>;
};

export type ProcessMaterialMaterialsEdgeAggregateSelection = {
  readonly __typename?: 'ProcessMaterialMaterialsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessMaterialMaterialsNodeAggregateSelection = {
  readonly __typename?: 'ProcessMaterialMaterialsNodeAggregateSelection';
  readonly category: StringAggregateSelection;
  readonly composition: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type ProcessMaterialsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessMaterialsAggregateInput>>;
  readonly NOT: InputMaybe<ProcessMaterialsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessMaterialsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessMaterialsNodeAggregationWhereInput>;
};

export type ProcessMaterialsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<MaterialConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<MaterialConnectWhere>;
};

export type ProcessMaterialsConnection = {
  readonly __typename?: 'ProcessMaterialsConnection';
  readonly aggregate: ProcessMaterialMaterialsAggregateSelection;
  readonly edges: ReadonlyArray<ProcessMaterialsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProcessMaterialsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessMaterialsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<ProcessMaterialsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessMaterialsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<ProcessMaterialsNodeAggregationWhereInput>;
};

export type ProcessMaterialsConnectionFilters = {
  /** Filter Processes by aggregating results on related ProcessMaterialsConnections */
  readonly aggregate: InputMaybe<ProcessMaterialsConnectionAggregateInput>;
  /** Return Processes where all of the related ProcessMaterialsConnections match this filter */
  readonly all: InputMaybe<ProcessMaterialsConnectionWhere>;
  /** Return Processes where none of the related ProcessMaterialsConnections match this filter */
  readonly none: InputMaybe<ProcessMaterialsConnectionWhere>;
  /** Return Processes where one of the related ProcessMaterialsConnections match this filter */
  readonly single: InputMaybe<ProcessMaterialsConnectionWhere>;
  /** Return Processes where some of the related ProcessMaterialsConnections match this filter */
  readonly some: InputMaybe<ProcessMaterialsConnectionWhere>;
};

export type ProcessMaterialsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<MaterialSort>;
};

export type ProcessMaterialsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessMaterialsConnectionWhere>>;
  readonly NOT: InputMaybe<ProcessMaterialsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessMaterialsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<MaterialWhere>;
};

export type ProcessMaterialsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: MaterialCreateInput;
};

export type ProcessMaterialsDeleteFieldInput = {
  readonly delete: InputMaybe<MaterialDeleteInput>;
  readonly where: InputMaybe<ProcessMaterialsConnectionWhere>;
};

export type ProcessMaterialsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<MaterialDisconnectInput>;
  readonly where: InputMaybe<ProcessMaterialsConnectionWhere>;
};

export type ProcessMaterialsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessMaterialsCreateFieldInput>>;
};

export type ProcessMaterialsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessMaterialsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<ProcessMaterialsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessMaterialsNodeAggregationWhereInput>>;
  readonly category: InputMaybe<StringScalarAggregationFilters>;
  readonly composition: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type ProcessMaterialsRelationship = {
  readonly __typename?: 'ProcessMaterialsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Material;
  readonly properties: EvidenceProperties;
};

export type ProcessMaterialsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<MaterialUpdateInput>;
  readonly where: InputMaybe<ProcessMaterialsConnectionWhere>;
};

export type ProcessMaterialsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ProcessMaterialsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<ProcessMaterialsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<ProcessMaterialsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<ProcessMaterialsDisconnectFieldInput>>;
  readonly update: InputMaybe<ProcessMaterialsUpdateConnectionInput>;
};

export type ProcessRelationshipFilters = {
  /** Filter type where all of the related Processes match this filter */
  readonly all: InputMaybe<ProcessWhere>;
  /** Filter type where none of the related Processes match this filter */
  readonly none: InputMaybe<ProcessWhere>;
  /** Filter type where one of the related Processes match this filter */
  readonly single: InputMaybe<ProcessWhere>;
  /** Filter type where some of the related Processes match this filter */
  readonly some: InputMaybe<ProcessWhere>;
};

/** Fields to sort Processes by. The order in which sorts are applied is not guaranteed when specifying many fields in one ProcessSort object. */
export type ProcessSort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly description: InputMaybe<SortDirection>;
  readonly duration: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly medium: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly pressure: InputMaybe<SortDirection>;
  readonly processType: InputMaybe<SortDirection>;
  readonly temperature: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
};

export type ProcessUpdateInput = {
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly description: InputMaybe<StringScalarMutations>;
  readonly duration: InputMaybe<FloatScalarMutations>;
  readonly experiments: InputMaybe<ReadonlyArray<ProcessExperimentsUpdateFieldInput>>;
  readonly facilities: InputMaybe<ReadonlyArray<ProcessFacilitiesUpdateFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<ProcessGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly materials: InputMaybe<ReadonlyArray<ProcessMaterialsUpdateFieldInput>>;
  readonly medium: InputMaybe<StringScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly pressure: InputMaybe<FloatScalarMutations>;
  readonly processType: InputMaybe<StringScalarMutations>;
  readonly temperature: InputMaybe<FloatScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
};

export type ProcessWhere = {
  readonly AND: InputMaybe<ReadonlyArray<ProcessWhere>>;
  readonly NOT: InputMaybe<ProcessWhere>;
  readonly OR: InputMaybe<ReadonlyArray<ProcessWhere>>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly description: InputMaybe<StringScalarFilters>;
  readonly duration: InputMaybe<FloatScalarFilters>;
  readonly experiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly experimentsConnection: InputMaybe<ProcessExperimentsConnectionFilters>;
  readonly facilities: InputMaybe<FacilityRelationshipFilters>;
  readonly facilitiesConnection: InputMaybe<ProcessFacilitiesConnectionFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<ProcessGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly materials: InputMaybe<MaterialRelationshipFilters>;
  readonly materialsConnection: InputMaybe<ProcessMaterialsConnectionFilters>;
  readonly medium: InputMaybe<StringScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly pressure: InputMaybe<FloatScalarFilters>;
  readonly processType: InputMaybe<StringScalarFilters>;
  readonly temperature: InputMaybe<FloatScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
};

export type ProcessesConnection = {
  readonly __typename?: 'ProcessesConnection';
  readonly aggregate: ProcessAggregate;
  readonly edges: ReadonlyArray<ProcessEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PropertiesConnection = {
  readonly __typename?: 'PropertiesConnection';
  readonly aggregate: PropertyAggregate;
  readonly edges: ReadonlyArray<PropertyEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type Property = {
  readonly __typename?: 'Property';
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: PropertyGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly producedByExperiments: ReadonlyArray<Experiment>;
  readonly producedByExperimentsConnection: PropertyProducedByExperimentsConnection;
  readonly propertyType: Maybe<Scalars['String']['output']>;
  readonly unit: Maybe<Scalars['String']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly value: Maybe<Scalars['Float']['output']>;
};


export type PropertyGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type PropertyGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectionSort>>;
  where: InputMaybe<PropertyGraphChangesConnectionWhere>;
};


export type PropertyProducedByExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type PropertyProducedByExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectionSort>>;
  where: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
};

export type PropertyAggregate = {
  readonly __typename?: 'PropertyAggregate';
  readonly count: Count;
  readonly node: PropertyAggregateNode;
};

export type PropertyAggregateNode = {
  readonly __typename?: 'PropertyAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly propertyType: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly value: FloatAggregateSelection;
};

export type PropertyConnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectFieldInput>>;
  readonly producedByExperiments: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectFieldInput>>;
};

export type PropertyConnectWhere = {
  readonly node: PropertyWhere;
};

export type PropertyCreateInput = {
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly graphChanges: InputMaybe<PropertyGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly name: Scalars['String']['input'];
  readonly producedByExperiments: InputMaybe<PropertyProducedByExperimentsFieldInput>;
  readonly propertyType: InputMaybe<Scalars['String']['input']>;
  readonly unit: InputMaybe<Scalars['String']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly value: InputMaybe<Scalars['Float']['input']>;
};

export type PropertyDeleteInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<PropertyGraphChangesDeleteFieldInput>>;
  readonly producedByExperiments: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsDeleteFieldInput>>;
};

export type PropertyDisconnectInput = {
  readonly graphChanges: InputMaybe<ReadonlyArray<PropertyGraphChangesDisconnectFieldInput>>;
  readonly producedByExperiments: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsDisconnectFieldInput>>;
};

export type PropertyEdge = {
  readonly __typename?: 'PropertyEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Property;
};

export type PropertyExperimentProducedByExperimentsAggregateSelection = {
  readonly __typename?: 'PropertyExperimentProducedByExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PropertyExperimentProducedByExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<PropertyExperimentProducedByExperimentsNodeAggregateSelection>;
};

export type PropertyExperimentProducedByExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'PropertyExperimentProducedByExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PropertyExperimentProducedByExperimentsNodeAggregateSelection = {
  readonly __typename?: 'PropertyExperimentProducedByExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type PropertyGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'PropertyGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PropertyGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<PropertyGraphChangeGraphChangesNodeAggregateSelection>;
};

export type PropertyGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'PropertyGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PropertyGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'PropertyGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type PropertyGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<PropertyGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PropertyGraphChangesNodeAggregationWhereInput>;
};

export type PropertyGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type PropertyGraphChangesConnection = {
  readonly __typename?: 'PropertyGraphChangesConnection';
  readonly aggregate: PropertyGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<PropertyGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PropertyGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PropertyGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PropertyGraphChangesNodeAggregationWhereInput>;
};

export type PropertyGraphChangesConnectionFilters = {
  /** Filter Properties by aggregating results on related PropertyGraphChangesConnections */
  readonly aggregate: InputMaybe<PropertyGraphChangesConnectionAggregateInput>;
  /** Return Properties where all of the related PropertyGraphChangesConnections match this filter */
  readonly all: InputMaybe<PropertyGraphChangesConnectionWhere>;
  /** Return Properties where none of the related PropertyGraphChangesConnections match this filter */
  readonly none: InputMaybe<PropertyGraphChangesConnectionWhere>;
  /** Return Properties where one of the related PropertyGraphChangesConnections match this filter */
  readonly single: InputMaybe<PropertyGraphChangesConnectionWhere>;
  /** Return Properties where some of the related PropertyGraphChangesConnections match this filter */
  readonly some: InputMaybe<PropertyGraphChangesConnectionWhere>;
};

export type PropertyGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type PropertyGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<PropertyGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type PropertyGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type PropertyGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<PropertyGraphChangesConnectionWhere>;
};

export type PropertyGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<PropertyGraphChangesConnectionWhere>;
};

export type PropertyGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PropertyGraphChangesCreateFieldInput>>;
};

export type PropertyGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PropertyGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type PropertyGraphChangesRelationship = {
  readonly __typename?: 'PropertyGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type PropertyGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<PropertyGraphChangesConnectionWhere>;
};

export type PropertyGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PropertyGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PropertyGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PropertyGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<PropertyGraphChangesUpdateConnectionInput>;
};

export type PropertyProducedByExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<PropertyProducedByExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PropertyProducedByExperimentsNodeAggregationWhereInput>;
};

export type PropertyProducedByExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type PropertyProducedByExperimentsConnection = {
  readonly __typename?: 'PropertyProducedByExperimentsConnection';
  readonly aggregate: PropertyExperimentProducedByExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<PropertyProducedByExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PropertyProducedByExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PropertyProducedByExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PropertyProducedByExperimentsNodeAggregationWhereInput>;
};

export type PropertyProducedByExperimentsConnectionFilters = {
  /** Filter Properties by aggregating results on related PropertyProducedByExperimentsConnections */
  readonly aggregate: InputMaybe<PropertyProducedByExperimentsConnectionAggregateInput>;
  /** Return Properties where all of the related PropertyProducedByExperimentsConnections match this filter */
  readonly all: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
  /** Return Properties where none of the related PropertyProducedByExperimentsConnections match this filter */
  readonly none: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
  /** Return Properties where one of the related PropertyProducedByExperimentsConnections match this filter */
  readonly single: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
  /** Return Properties where some of the related PropertyProducedByExperimentsConnections match this filter */
  readonly some: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
};

export type PropertyProducedByExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type PropertyProducedByExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type PropertyProducedByExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type PropertyProducedByExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
};

export type PropertyProducedByExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
};

export type PropertyProducedByExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsCreateFieldInput>>;
};

export type PropertyProducedByExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PropertyProducedByExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type PropertyProducedByExperimentsRelationship = {
  readonly __typename?: 'PropertyProducedByExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type PropertyProducedByExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<PropertyProducedByExperimentsConnectionWhere>;
};

export type PropertyProducedByExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<PropertyProducedByExperimentsUpdateConnectionInput>;
};

export type PropertyRelationshipFilters = {
  /** Filter type where all of the related Properties match this filter */
  readonly all: InputMaybe<PropertyWhere>;
  /** Filter type where none of the related Properties match this filter */
  readonly none: InputMaybe<PropertyWhere>;
  /** Filter type where one of the related Properties match this filter */
  readonly single: InputMaybe<PropertyWhere>;
  /** Filter type where some of the related Properties match this filter */
  readonly some: InputMaybe<PropertyWhere>;
};

/** Fields to sort Properties by. The order in which sorts are applied is not guaranteed when specifying many fields in one PropertySort object. */
export type PropertySort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly name: InputMaybe<SortDirection>;
  readonly propertyType: InputMaybe<SortDirection>;
  readonly unit: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
  readonly value: InputMaybe<SortDirection>;
};

export type PropertyUpdateInput = {
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<PropertyGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly name: InputMaybe<StringScalarMutations>;
  readonly producedByExperiments: InputMaybe<ReadonlyArray<PropertyProducedByExperimentsUpdateFieldInput>>;
  readonly propertyType: InputMaybe<StringScalarMutations>;
  readonly unit: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly value: InputMaybe<FloatScalarMutations>;
};

export type PropertyWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PropertyWhere>>;
  readonly NOT: InputMaybe<PropertyWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PropertyWhere>>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<PropertyGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly name: InputMaybe<StringScalarFilters>;
  readonly producedByExperiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly producedByExperimentsConnection: InputMaybe<PropertyProducedByExperimentsConnectionFilters>;
  readonly propertyType: InputMaybe<StringScalarFilters>;
  readonly unit: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly value: InputMaybe<FloatScalarFilters>;
};

export type Publication = {
  readonly __typename?: 'Publication';
  readonly authors: Maybe<ReadonlyArray<Scalars['String']['output']>>;
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly describedExperiments: ReadonlyArray<Experiment>;
  readonly describedExperimentsConnection: PublicationDescribedExperimentsConnection;
  readonly doi: Maybe<Scalars['String']['output']>;
  readonly fileKey: Maybe<Scalars['String']['output']>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: PublicationGraphChangesConnection;
  readonly id: Scalars['ID']['output'];
  readonly s3Bucket: Maybe<Scalars['String']['output']>;
  readonly s3ObjectKey: Maybe<Scalars['String']['output']>;
  readonly sourceType: Maybe<Scalars['String']['output']>;
  readonly title: Scalars['String']['output'];
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly uploadedFiles: ReadonlyArray<UploadedFile>;
  readonly uploadedFilesConnection: PublicationUploadedFilesConnection;
  readonly url: Maybe<Scalars['String']['output']>;
  readonly validators: ReadonlyArray<Expert>;
  readonly validatorsConnection: PublicationValidatorsConnection;
  readonly year: Maybe<Scalars['Int']['output']>;
};


export type PublicationDescribedExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type PublicationDescribedExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectionSort>>;
  where: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
};


export type PublicationGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type PublicationGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectionSort>>;
  where: InputMaybe<PublicationGraphChangesConnectionWhere>;
};


export type PublicationUploadedFilesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<UploadedFileSort>>;
  where: InputMaybe<UploadedFileWhere>;
};


export type PublicationUploadedFilesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectionSort>>;
  where: InputMaybe<PublicationUploadedFilesConnectionWhere>;
};


export type PublicationValidatorsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertSort>>;
  where: InputMaybe<ExpertWhere>;
};


export type PublicationValidatorsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationValidatorsConnectionSort>>;
  where: InputMaybe<PublicationValidatorsConnectionWhere>;
};

export type PublicationAggregate = {
  readonly __typename?: 'PublicationAggregate';
  readonly count: Count;
  readonly node: PublicationAggregateNode;
};

export type PublicationAggregateNode = {
  readonly __typename?: 'PublicationAggregateNode';
  readonly createdAt: DateTimeAggregateSelection;
  readonly doi: StringAggregateSelection;
  readonly fileKey: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sourceType: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly url: StringAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type PublicationConnectInput = {
  readonly describedExperiments: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectFieldInput>>;
  readonly uploadedFiles: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<PublicationValidatorsConnectFieldInput>>;
};

export type PublicationConnectWhere = {
  readonly node: PublicationWhere;
};

export type PublicationCreateInput = {
  readonly authors: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly describedExperiments: InputMaybe<PublicationDescribedExperimentsFieldInput>;
  readonly doi: InputMaybe<Scalars['String']['input']>;
  readonly fileKey: InputMaybe<Scalars['String']['input']>;
  readonly graphChanges: InputMaybe<PublicationGraphChangesFieldInput>;
  readonly id: Scalars['ID']['input'];
  readonly s3Bucket: InputMaybe<Scalars['String']['input']>;
  readonly s3ObjectKey: InputMaybe<Scalars['String']['input']>;
  readonly sourceType: InputMaybe<Scalars['String']['input']>;
  readonly title: Scalars['String']['input'];
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly uploadedFiles: InputMaybe<PublicationUploadedFilesFieldInput>;
  readonly url: InputMaybe<Scalars['String']['input']>;
  readonly validators: InputMaybe<PublicationValidatorsFieldInput>;
  readonly year: InputMaybe<Scalars['Int']['input']>;
};

export type PublicationDeleteInput = {
  readonly describedExperiments: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsDeleteFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<PublicationGraphChangesDeleteFieldInput>>;
  readonly uploadedFiles: InputMaybe<ReadonlyArray<PublicationUploadedFilesDeleteFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<PublicationValidatorsDeleteFieldInput>>;
};

export type PublicationDescribedExperimentsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsAggregateInput>>;
  readonly NOT: InputMaybe<PublicationDescribedExperimentsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationDescribedExperimentsNodeAggregationWhereInput>;
};

export type PublicationDescribedExperimentsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExperimentConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExperimentConnectWhere>;
};

export type PublicationDescribedExperimentsConnection = {
  readonly __typename?: 'PublicationDescribedExperimentsConnection';
  readonly aggregate: PublicationExperimentDescribedExperimentsAggregateSelection;
  readonly edges: ReadonlyArray<PublicationDescribedExperimentsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PublicationDescribedExperimentsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PublicationDescribedExperimentsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationDescribedExperimentsNodeAggregationWhereInput>;
};

export type PublicationDescribedExperimentsConnectionFilters = {
  /** Filter Publications by aggregating results on related PublicationDescribedExperimentsConnections */
  readonly aggregate: InputMaybe<PublicationDescribedExperimentsConnectionAggregateInput>;
  /** Return Publications where all of the related PublicationDescribedExperimentsConnections match this filter */
  readonly all: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
  /** Return Publications where none of the related PublicationDescribedExperimentsConnections match this filter */
  readonly none: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
  /** Return Publications where one of the related PublicationDescribedExperimentsConnections match this filter */
  readonly single: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
  /** Return Publications where some of the related PublicationDescribedExperimentsConnections match this filter */
  readonly some: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
};

export type PublicationDescribedExperimentsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExperimentSort>;
};

export type PublicationDescribedExperimentsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectionWhere>>;
  readonly NOT: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExperimentWhere>;
};

export type PublicationDescribedExperimentsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExperimentCreateInput;
};

export type PublicationDescribedExperimentsDeleteFieldInput = {
  readonly delete: InputMaybe<ExperimentDeleteInput>;
  readonly where: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
};

export type PublicationDescribedExperimentsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExperimentDisconnectInput>;
  readonly where: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
};

export type PublicationDescribedExperimentsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsCreateFieldInput>>;
};

export type PublicationDescribedExperimentsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PublicationDescribedExperimentsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsNodeAggregationWhereInput>>;
  readonly conclusion: InputMaybe<StringScalarAggregationFilters>;
  readonly confidenceLevel: InputMaybe<FloatScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly effectDescription: InputMaybe<StringScalarAggregationFilters>;
  readonly effectValue: InputMaybe<FloatScalarAggregationFilters>;
  readonly label: InputMaybe<StringScalarAggregationFilters>;
  readonly result: InputMaybe<StringScalarAggregationFilters>;
  readonly status: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly unit: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly valueAfter: InputMaybe<FloatScalarAggregationFilters>;
  readonly valueBefore: InputMaybe<FloatScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type PublicationDescribedExperimentsRelationship = {
  readonly __typename?: 'PublicationDescribedExperimentsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Experiment;
  readonly properties: EvidenceProperties;
};

export type PublicationDescribedExperimentsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExperimentUpdateInput>;
  readonly where: InputMaybe<PublicationDescribedExperimentsConnectionWhere>;
};

export type PublicationDescribedExperimentsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsDisconnectFieldInput>>;
  readonly update: InputMaybe<PublicationDescribedExperimentsUpdateConnectionInput>;
};

export type PublicationDisconnectInput = {
  readonly describedExperiments: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsDisconnectFieldInput>>;
  readonly graphChanges: InputMaybe<ReadonlyArray<PublicationGraphChangesDisconnectFieldInput>>;
  readonly uploadedFiles: InputMaybe<ReadonlyArray<PublicationUploadedFilesDisconnectFieldInput>>;
  readonly validators: InputMaybe<ReadonlyArray<PublicationValidatorsDisconnectFieldInput>>;
};

export type PublicationEdge = {
  readonly __typename?: 'PublicationEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Publication;
};

export type PublicationExperimentDescribedExperimentsAggregateSelection = {
  readonly __typename?: 'PublicationExperimentDescribedExperimentsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PublicationExperimentDescribedExperimentsEdgeAggregateSelection>;
  readonly node: Maybe<PublicationExperimentDescribedExperimentsNodeAggregateSelection>;
};

export type PublicationExperimentDescribedExperimentsEdgeAggregateSelection = {
  readonly __typename?: 'PublicationExperimentDescribedExperimentsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PublicationExperimentDescribedExperimentsNodeAggregateSelection = {
  readonly __typename?: 'PublicationExperimentDescribedExperimentsNodeAggregateSelection';
  readonly conclusion: StringAggregateSelection;
  readonly confidenceLevel: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly effectDescription: StringAggregateSelection;
  readonly effectValue: FloatAggregateSelection;
  readonly label: StringAggregateSelection;
  readonly result: StringAggregateSelection;
  readonly status: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly unit: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly valueAfter: FloatAggregateSelection;
  readonly valueBefore: FloatAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type PublicationExpertValidatorsAggregateSelection = {
  readonly __typename?: 'PublicationExpertValidatorsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PublicationExpertValidatorsEdgeAggregateSelection>;
  readonly node: Maybe<PublicationExpertValidatorsNodeAggregateSelection>;
};

export type PublicationExpertValidatorsEdgeAggregateSelection = {
  readonly __typename?: 'PublicationExpertValidatorsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PublicationExpertValidatorsNodeAggregateSelection = {
  readonly __typename?: 'PublicationExpertValidatorsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly description: StringAggregateSelection;
  readonly name: StringAggregateSelection;
  readonly organization: StringAggregateSelection;
  readonly role: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PublicationGraphChangeGraphChangesAggregateSelection = {
  readonly __typename?: 'PublicationGraphChangeGraphChangesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PublicationGraphChangeGraphChangesEdgeAggregateSelection>;
  readonly node: Maybe<PublicationGraphChangeGraphChangesNodeAggregateSelection>;
};

export type PublicationGraphChangeGraphChangesEdgeAggregateSelection = {
  readonly __typename?: 'PublicationGraphChangeGraphChangesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PublicationGraphChangeGraphChangesNodeAggregateSelection = {
  readonly __typename?: 'PublicationGraphChangeGraphChangesNodeAggregateSelection';
  readonly action: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly details: StringAggregateSelection;
  readonly entityType: StringAggregateSelection;
  readonly source: StringAggregateSelection;
  readonly summary: StringAggregateSelection;
};

export type PublicationGraphChangesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationGraphChangesAggregateInput>>;
  readonly NOT: InputMaybe<PublicationGraphChangesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationGraphChangesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationGraphChangesNodeAggregationWhereInput>;
};

export type PublicationGraphChangesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<GraphChangeConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<GraphChangeConnectWhere>;
};

export type PublicationGraphChangesConnection = {
  readonly __typename?: 'PublicationGraphChangesConnection';
  readonly aggregate: PublicationGraphChangeGraphChangesAggregateSelection;
  readonly edges: ReadonlyArray<PublicationGraphChangesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PublicationGraphChangesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PublicationGraphChangesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationGraphChangesNodeAggregationWhereInput>;
};

export type PublicationGraphChangesConnectionFilters = {
  /** Filter Publications by aggregating results on related PublicationGraphChangesConnections */
  readonly aggregate: InputMaybe<PublicationGraphChangesConnectionAggregateInput>;
  /** Return Publications where all of the related PublicationGraphChangesConnections match this filter */
  readonly all: InputMaybe<PublicationGraphChangesConnectionWhere>;
  /** Return Publications where none of the related PublicationGraphChangesConnections match this filter */
  readonly none: InputMaybe<PublicationGraphChangesConnectionWhere>;
  /** Return Publications where one of the related PublicationGraphChangesConnections match this filter */
  readonly single: InputMaybe<PublicationGraphChangesConnectionWhere>;
  /** Return Publications where some of the related PublicationGraphChangesConnections match this filter */
  readonly some: InputMaybe<PublicationGraphChangesConnectionWhere>;
};

export type PublicationGraphChangesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<GraphChangeSort>;
};

export type PublicationGraphChangesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectionWhere>>;
  readonly NOT: InputMaybe<PublicationGraphChangesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<GraphChangeWhere>;
};

export type PublicationGraphChangesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: GraphChangeCreateInput;
};

export type PublicationGraphChangesDeleteFieldInput = {
  readonly delete: InputMaybe<GraphChangeDeleteInput>;
  readonly where: InputMaybe<PublicationGraphChangesConnectionWhere>;
};

export type PublicationGraphChangesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<GraphChangeDisconnectInput>;
  readonly where: InputMaybe<PublicationGraphChangesConnectionWhere>;
};

export type PublicationGraphChangesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationGraphChangesCreateFieldInput>>;
};

export type PublicationGraphChangesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationGraphChangesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PublicationGraphChangesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationGraphChangesNodeAggregationWhereInput>>;
  readonly action: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly createdBy: InputMaybe<StringScalarAggregationFilters>;
  readonly details: InputMaybe<StringScalarAggregationFilters>;
  readonly entityType: InputMaybe<StringScalarAggregationFilters>;
  readonly source: InputMaybe<StringScalarAggregationFilters>;
  readonly summary: InputMaybe<StringScalarAggregationFilters>;
};

export type PublicationGraphChangesRelationship = {
  readonly __typename?: 'PublicationGraphChangesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: GraphChange;
  readonly properties: EvidenceProperties;
};

export type PublicationGraphChangesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<GraphChangeUpdateInput>;
  readonly where: InputMaybe<PublicationGraphChangesConnectionWhere>;
};

export type PublicationGraphChangesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationGraphChangesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationGraphChangesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PublicationGraphChangesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PublicationGraphChangesDisconnectFieldInput>>;
  readonly update: InputMaybe<PublicationGraphChangesUpdateConnectionInput>;
};

export type PublicationRelationshipFilters = {
  /** Filter type where all of the related Publications match this filter */
  readonly all: InputMaybe<PublicationWhere>;
  /** Filter type where none of the related Publications match this filter */
  readonly none: InputMaybe<PublicationWhere>;
  /** Filter type where one of the related Publications match this filter */
  readonly single: InputMaybe<PublicationWhere>;
  /** Filter type where some of the related Publications match this filter */
  readonly some: InputMaybe<PublicationWhere>;
};

/** Fields to sort Publications by. The order in which sorts are applied is not guaranteed when specifying many fields in one PublicationSort object. */
export type PublicationSort = {
  readonly createdAt: InputMaybe<SortDirection>;
  readonly doi: InputMaybe<SortDirection>;
  readonly fileKey: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly s3Bucket: InputMaybe<SortDirection>;
  readonly s3ObjectKey: InputMaybe<SortDirection>;
  readonly sourceType: InputMaybe<SortDirection>;
  readonly title: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
  readonly url: InputMaybe<SortDirection>;
  readonly year: InputMaybe<SortDirection>;
};

export type PublicationUpdateInput = {
  readonly authors: InputMaybe<ListStringMutations>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly describedExperiments: InputMaybe<ReadonlyArray<PublicationDescribedExperimentsUpdateFieldInput>>;
  readonly doi: InputMaybe<StringScalarMutations>;
  readonly fileKey: InputMaybe<StringScalarMutations>;
  readonly graphChanges: InputMaybe<ReadonlyArray<PublicationGraphChangesUpdateFieldInput>>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly s3Bucket: InputMaybe<StringScalarMutations>;
  readonly s3ObjectKey: InputMaybe<StringScalarMutations>;
  readonly sourceType: InputMaybe<StringScalarMutations>;
  readonly title: InputMaybe<StringScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly uploadedFiles: InputMaybe<ReadonlyArray<PublicationUploadedFilesUpdateFieldInput>>;
  readonly url: InputMaybe<StringScalarMutations>;
  readonly validators: InputMaybe<ReadonlyArray<PublicationValidatorsUpdateFieldInput>>;
  readonly year: InputMaybe<IntScalarMutations>;
};

export type PublicationUploadedFileUploadedFilesAggregateSelection = {
  readonly __typename?: 'PublicationUploadedFileUploadedFilesAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<PublicationUploadedFileUploadedFilesEdgeAggregateSelection>;
  readonly node: Maybe<PublicationUploadedFileUploadedFilesNodeAggregateSelection>;
};

export type PublicationUploadedFileUploadedFilesEdgeAggregateSelection = {
  readonly __typename?: 'PublicationUploadedFileUploadedFilesEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type PublicationUploadedFileUploadedFilesNodeAggregateSelection = {
  readonly __typename?: 'PublicationUploadedFileUploadedFilesNodeAggregateSelection';
  readonly checksum: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly fileName: StringAggregateSelection;
  readonly mimeType: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sizeBytes: BigIntAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly uploadedAt: DateTimeAggregateSelection;
};

export type PublicationUploadedFilesAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationUploadedFilesAggregateInput>>;
  readonly NOT: InputMaybe<PublicationUploadedFilesAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationUploadedFilesAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationUploadedFilesNodeAggregationWhereInput>;
};

export type PublicationUploadedFilesConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<UploadedFileConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<UploadedFileConnectWhere>;
};

export type PublicationUploadedFilesConnection = {
  readonly __typename?: 'PublicationUploadedFilesConnection';
  readonly aggregate: PublicationUploadedFileUploadedFilesAggregateSelection;
  readonly edges: ReadonlyArray<PublicationUploadedFilesRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PublicationUploadedFilesConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PublicationUploadedFilesConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationUploadedFilesNodeAggregationWhereInput>;
};

export type PublicationUploadedFilesConnectionFilters = {
  /** Filter Publications by aggregating results on related PublicationUploadedFilesConnections */
  readonly aggregate: InputMaybe<PublicationUploadedFilesConnectionAggregateInput>;
  /** Return Publications where all of the related PublicationUploadedFilesConnections match this filter */
  readonly all: InputMaybe<PublicationUploadedFilesConnectionWhere>;
  /** Return Publications where none of the related PublicationUploadedFilesConnections match this filter */
  readonly none: InputMaybe<PublicationUploadedFilesConnectionWhere>;
  /** Return Publications where one of the related PublicationUploadedFilesConnections match this filter */
  readonly single: InputMaybe<PublicationUploadedFilesConnectionWhere>;
  /** Return Publications where some of the related PublicationUploadedFilesConnections match this filter */
  readonly some: InputMaybe<PublicationUploadedFilesConnectionWhere>;
};

export type PublicationUploadedFilesConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<UploadedFileSort>;
};

export type PublicationUploadedFilesConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectionWhere>>;
  readonly NOT: InputMaybe<PublicationUploadedFilesConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<UploadedFileWhere>;
};

export type PublicationUploadedFilesCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: UploadedFileCreateInput;
};

export type PublicationUploadedFilesDeleteFieldInput = {
  readonly delete: InputMaybe<UploadedFileDeleteInput>;
  readonly where: InputMaybe<PublicationUploadedFilesConnectionWhere>;
};

export type PublicationUploadedFilesDisconnectFieldInput = {
  readonly disconnect: InputMaybe<UploadedFileDisconnectInput>;
  readonly where: InputMaybe<PublicationUploadedFilesConnectionWhere>;
};

export type PublicationUploadedFilesFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationUploadedFilesCreateFieldInput>>;
};

export type PublicationUploadedFilesNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationUploadedFilesNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PublicationUploadedFilesNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationUploadedFilesNodeAggregationWhereInput>>;
  readonly checksum: InputMaybe<StringScalarAggregationFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly fileName: InputMaybe<StringScalarAggregationFilters>;
  readonly mimeType: InputMaybe<StringScalarAggregationFilters>;
  readonly s3Bucket: InputMaybe<StringScalarAggregationFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarAggregationFilters>;
  readonly sizeBytes: InputMaybe<BigIntScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly uploadedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type PublicationUploadedFilesRelationship = {
  readonly __typename?: 'PublicationUploadedFilesRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: UploadedFile;
  readonly properties: EvidenceProperties;
};

export type PublicationUploadedFilesUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<UploadedFileUpdateInput>;
  readonly where: InputMaybe<PublicationUploadedFilesConnectionWhere>;
};

export type PublicationUploadedFilesUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationUploadedFilesConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationUploadedFilesCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PublicationUploadedFilesDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PublicationUploadedFilesDisconnectFieldInput>>;
  readonly update: InputMaybe<PublicationUploadedFilesUpdateConnectionInput>;
};

export type PublicationValidatorsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationValidatorsAggregateInput>>;
  readonly NOT: InputMaybe<PublicationValidatorsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationValidatorsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationValidatorsNodeAggregationWhereInput>;
};

export type PublicationValidatorsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<ExpertConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<ExpertConnectWhere>;
};

export type PublicationValidatorsConnection = {
  readonly __typename?: 'PublicationValidatorsConnection';
  readonly aggregate: PublicationExpertValidatorsAggregateSelection;
  readonly edges: ReadonlyArray<PublicationValidatorsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type PublicationValidatorsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationValidatorsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<PublicationValidatorsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationValidatorsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<PublicationValidatorsNodeAggregationWhereInput>;
};

export type PublicationValidatorsConnectionFilters = {
  /** Filter Publications by aggregating results on related PublicationValidatorsConnections */
  readonly aggregate: InputMaybe<PublicationValidatorsConnectionAggregateInput>;
  /** Return Publications where all of the related PublicationValidatorsConnections match this filter */
  readonly all: InputMaybe<PublicationValidatorsConnectionWhere>;
  /** Return Publications where none of the related PublicationValidatorsConnections match this filter */
  readonly none: InputMaybe<PublicationValidatorsConnectionWhere>;
  /** Return Publications where one of the related PublicationValidatorsConnections match this filter */
  readonly single: InputMaybe<PublicationValidatorsConnectionWhere>;
  /** Return Publications where some of the related PublicationValidatorsConnections match this filter */
  readonly some: InputMaybe<PublicationValidatorsConnectionWhere>;
};

export type PublicationValidatorsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<ExpertSort>;
};

export type PublicationValidatorsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationValidatorsConnectionWhere>>;
  readonly NOT: InputMaybe<PublicationValidatorsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationValidatorsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<ExpertWhere>;
};

export type PublicationValidatorsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: ExpertCreateInput;
};

export type PublicationValidatorsDeleteFieldInput = {
  readonly delete: InputMaybe<ExpertDeleteInput>;
  readonly where: InputMaybe<PublicationValidatorsConnectionWhere>;
};

export type PublicationValidatorsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<ExpertDisconnectInput>;
  readonly where: InputMaybe<PublicationValidatorsConnectionWhere>;
};

export type PublicationValidatorsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationValidatorsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationValidatorsCreateFieldInput>>;
};

export type PublicationValidatorsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationValidatorsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<PublicationValidatorsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationValidatorsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly description: InputMaybe<StringScalarAggregationFilters>;
  readonly name: InputMaybe<StringScalarAggregationFilters>;
  readonly organization: InputMaybe<StringScalarAggregationFilters>;
  readonly role: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
};

export type PublicationValidatorsRelationship = {
  readonly __typename?: 'PublicationValidatorsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Expert;
  readonly properties: EvidenceProperties;
};

export type PublicationValidatorsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<ExpertUpdateInput>;
  readonly where: InputMaybe<PublicationValidatorsConnectionWhere>;
};

export type PublicationValidatorsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationValidatorsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<PublicationValidatorsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<PublicationValidatorsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<PublicationValidatorsDisconnectFieldInput>>;
  readonly update: InputMaybe<PublicationValidatorsUpdateConnectionInput>;
};

export type PublicationWhere = {
  readonly AND: InputMaybe<ReadonlyArray<PublicationWhere>>;
  readonly NOT: InputMaybe<PublicationWhere>;
  readonly OR: InputMaybe<ReadonlyArray<PublicationWhere>>;
  readonly authors: InputMaybe<StringListFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly describedExperiments: InputMaybe<ExperimentRelationshipFilters>;
  readonly describedExperimentsConnection: InputMaybe<PublicationDescribedExperimentsConnectionFilters>;
  readonly doi: InputMaybe<StringScalarFilters>;
  readonly fileKey: InputMaybe<StringScalarFilters>;
  readonly graphChanges: InputMaybe<GraphChangeRelationshipFilters>;
  readonly graphChangesConnection: InputMaybe<PublicationGraphChangesConnectionFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly s3Bucket: InputMaybe<StringScalarFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarFilters>;
  readonly sourceType: InputMaybe<StringScalarFilters>;
  readonly title: InputMaybe<StringScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly uploadedFiles: InputMaybe<UploadedFileRelationshipFilters>;
  readonly uploadedFilesConnection: InputMaybe<PublicationUploadedFilesConnectionFilters>;
  readonly url: InputMaybe<StringScalarFilters>;
  readonly validators: InputMaybe<ExpertRelationshipFilters>;
  readonly validatorsConnection: InputMaybe<PublicationValidatorsConnectionFilters>;
  readonly year: InputMaybe<IntScalarFilters>;
};

export type PublicationsConnection = {
  readonly __typename?: 'PublicationsConnection';
  readonly aggregate: PublicationAggregate;
  readonly edges: ReadonlyArray<PublicationEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type Query = {
  readonly __typename?: 'Query';
  readonly compareExperiments: Maybe<ExperimentComparisonPayload>;
  readonly equipment: ReadonlyArray<Equipment>;
  readonly equipmentConnection: EquipmentConnection;
  readonly experiments: ReadonlyArray<Experiment>;
  readonly experimentsConnection: ExperimentsConnection;
  readonly experts: ReadonlyArray<Expert>;
  readonly expertsConnection: ExpertsConnection;
  readonly facilities: ReadonlyArray<Facility>;
  readonly facilitiesConnection: FacilitiesConnection;
  readonly findExperiments: Maybe<ExperimentSearchPayload>;
  readonly getEntityGraph: Maybe<EntityGraphPayload>;
  readonly getGraphologyOverview: Maybe<GraphologyPayload>;
  readonly getGraphologySubgraph: Maybe<GraphologyPayload>;
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly graphChangesConnection: GraphChangesConnection;
  readonly materials: ReadonlyArray<Material>;
  readonly materialsConnection: MaterialsConnection;
  readonly processes: ReadonlyArray<Process>;
  readonly processesConnection: ProcessesConnection;
  readonly properties: ReadonlyArray<Property>;
  readonly propertiesConnection: PropertiesConnection;
  readonly publications: ReadonlyArray<Publication>;
  readonly publicationsConnection: PublicationsConnection;
  readonly searchEntities: Maybe<ReadonlyArray<EntitySearchResult>>;
  readonly uploadedFiles: ReadonlyArray<UploadedFile>;
  readonly uploadedFilesConnection: UploadedFilesConnection;
};


export type QueryCompareExperimentsArgs = {
  experimentAId: Scalars['ID']['input'];
  experimentBId: Scalars['ID']['input'];
};


export type QueryEquipmentArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentSort>>;
  where: InputMaybe<EquipmentWhere>;
};


export type QueryEquipmentConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<EquipmentSort>>;
  where: InputMaybe<EquipmentWhere>;
};


export type QueryExperimentsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type QueryExperimentsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExperimentSort>>;
  where: InputMaybe<ExperimentWhere>;
};


export type QueryExpertsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertSort>>;
  where: InputMaybe<ExpertWhere>;
};


export type QueryExpertsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ExpertSort>>;
  where: InputMaybe<ExpertWhere>;
};


export type QueryFacilitiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilitySort>>;
  where: InputMaybe<FacilityWhere>;
};


export type QueryFacilitiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<FacilitySort>>;
  where: InputMaybe<FacilityWhere>;
};


export type QueryFindExperimentsArgs = {
  confidenceMin: InputMaybe<Scalars['Float']['input']>;
  effectMax: InputMaybe<Scalars['Float']['input']>;
  effectMin: InputMaybe<Scalars['Float']['input']>;
  equipment: InputMaybe<Scalars['String']['input']>;
  equipmentId: InputMaybe<Scalars['ID']['input']>;
  expert: InputMaybe<Scalars['String']['input']>;
  expertId: InputMaybe<Scalars['ID']['input']>;
  facility: InputMaybe<Scalars['String']['input']>;
  facilityId: InputMaybe<Scalars['ID']['input']>;
  limit: InputMaybe<Scalars['Int']['input']>;
  material: InputMaybe<Scalars['String']['input']>;
  materialId: InputMaybe<Scalars['ID']['input']>;
  process: InputMaybe<Scalars['String']['input']>;
  processId: InputMaybe<Scalars['ID']['input']>;
  property: InputMaybe<Scalars['String']['input']>;
  propertyId: InputMaybe<Scalars['ID']['input']>;
  publication: InputMaybe<Scalars['String']['input']>;
  publicationId: InputMaybe<Scalars['ID']['input']>;
  q: InputMaybe<Scalars['String']['input']>;
  yearFrom: InputMaybe<Scalars['Int']['input']>;
  yearTo: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetEntityGraphArgs = {
  depth: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type QueryGetGraphologyOverviewArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetGraphologySubgraphArgs = {
  depth: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type QueryGraphChangesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type QueryGraphChangesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<GraphChangeSort>>;
  where: InputMaybe<GraphChangeWhere>;
};


export type QueryMaterialsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialSort>>;
  where: InputMaybe<MaterialWhere>;
};


export type QueryMaterialsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<MaterialSort>>;
  where: InputMaybe<MaterialWhere>;
};


export type QueryProcessesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type QueryProcessesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<ProcessSort>>;
  where: InputMaybe<ProcessWhere>;
};


export type QueryPropertiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertySort>>;
  where: InputMaybe<PropertyWhere>;
};


export type QueryPropertiesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PropertySort>>;
  where: InputMaybe<PropertyWhere>;
};


export type QueryPublicationsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type QueryPublicationsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type QuerySearchEntitiesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
  types: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
};


export type QueryUploadedFilesArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<UploadedFileSort>>;
  where: InputMaybe<UploadedFileWhere>;
};


export type QueryUploadedFilesConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<UploadedFileSort>>;
  where: InputMaybe<UploadedFileWhere>;
};

/** An enum for sorting in either ascending or descending order. */
export enum SortDirection {
  /** Sort by field values in ascending order. */
  Asc = 'ASC',
  /** Sort by field values in descending order. */
  Desc = 'DESC'
}

export type SourceReference = {
  readonly __typename?: 'SourceReference';
  readonly id: Maybe<Scalars['ID']['output']>;
  readonly label: Maybe<Scalars['String']['output']>;
  readonly sourceLocator: Maybe<Scalars['String']['output']>;
  readonly sourceText: Maybe<Scalars['String']['output']>;
  readonly url: Maybe<Scalars['String']['output']>;
};

export type StringAggregateSelection = {
  readonly __typename?: 'StringAggregateSelection';
  readonly longest: Maybe<Scalars['String']['output']>;
  readonly shortest: Maybe<Scalars['String']['output']>;
};

/** String list filters */
export type StringListFilters = {
  readonly eq: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly includes: InputMaybe<Scalars['String']['input']>;
};

/** Filters for an aggregation of a string field */
export type StringScalarAggregationFilters = {
  readonly averageLength: InputMaybe<FloatScalarFilters>;
  readonly longestLength: InputMaybe<IntScalarFilters>;
  readonly shortestLength: InputMaybe<IntScalarFilters>;
};

/** String filters */
export type StringScalarFilters = {
  readonly contains: InputMaybe<Scalars['String']['input']>;
  readonly endsWith: InputMaybe<Scalars['String']['input']>;
  readonly eq: InputMaybe<Scalars['String']['input']>;
  readonly in: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly startsWith: InputMaybe<Scalars['String']['input']>;
};

/** String mutations */
export type StringScalarMutations = {
  readonly set: InputMaybe<Scalars['String']['input']>;
};

export type UpdateEquipmentMutationResponse = {
  readonly __typename?: 'UpdateEquipmentMutationResponse';
  readonly equipment: ReadonlyArray<Equipment>;
  readonly info: UpdateInfo;
};

export type UpdateExperimentsMutationResponse = {
  readonly __typename?: 'UpdateExperimentsMutationResponse';
  readonly experiments: ReadonlyArray<Experiment>;
  readonly info: UpdateInfo;
};

export type UpdateExpertsMutationResponse = {
  readonly __typename?: 'UpdateExpertsMutationResponse';
  readonly experts: ReadonlyArray<Expert>;
  readonly info: UpdateInfo;
};

export type UpdateFacilitiesMutationResponse = {
  readonly __typename?: 'UpdateFacilitiesMutationResponse';
  readonly facilities: ReadonlyArray<Facility>;
  readonly info: UpdateInfo;
};

export type UpdateGraphChangesMutationResponse = {
  readonly __typename?: 'UpdateGraphChangesMutationResponse';
  readonly graphChanges: ReadonlyArray<GraphChange>;
  readonly info: UpdateInfo;
};

/** Information about the number of nodes and relationships created and deleted during an update mutation */
export type UpdateInfo = {
  readonly __typename?: 'UpdateInfo';
  readonly nodesCreated: Scalars['Int']['output'];
  readonly nodesDeleted: Scalars['Int']['output'];
  readonly relationshipsCreated: Scalars['Int']['output'];
  readonly relationshipsDeleted: Scalars['Int']['output'];
};

export type UpdateMaterialsMutationResponse = {
  readonly __typename?: 'UpdateMaterialsMutationResponse';
  readonly info: UpdateInfo;
  readonly materials: ReadonlyArray<Material>;
};

export type UpdateProcessesMutationResponse = {
  readonly __typename?: 'UpdateProcessesMutationResponse';
  readonly info: UpdateInfo;
  readonly processes: ReadonlyArray<Process>;
};

export type UpdatePropertiesMutationResponse = {
  readonly __typename?: 'UpdatePropertiesMutationResponse';
  readonly info: UpdateInfo;
  readonly properties: ReadonlyArray<Property>;
};

export type UpdatePublicationsMutationResponse = {
  readonly __typename?: 'UpdatePublicationsMutationResponse';
  readonly info: UpdateInfo;
  readonly publications: ReadonlyArray<Publication>;
};

export type UpdateUploadedFilesMutationResponse = {
  readonly __typename?: 'UpdateUploadedFilesMutationResponse';
  readonly info: UpdateInfo;
  readonly uploadedFiles: ReadonlyArray<UploadedFile>;
};

export type UploadedFile = {
  readonly __typename?: 'UploadedFile';
  readonly checksum: Maybe<Scalars['String']['output']>;
  readonly createdAt: Maybe<Scalars['DateTime']['output']>;
  readonly fileName: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly mimeType: Maybe<Scalars['String']['output']>;
  readonly publications: ReadonlyArray<Publication>;
  readonly publicationsConnection: UploadedFilePublicationsConnection;
  readonly s3Bucket: Maybe<Scalars['String']['output']>;
  readonly s3ObjectKey: Maybe<Scalars['String']['output']>;
  readonly sizeBytes: Maybe<Scalars['BigInt']['output']>;
  readonly updatedAt: Maybe<Scalars['DateTime']['output']>;
  readonly uploadedAt: Maybe<Scalars['DateTime']['output']>;
};


export type UploadedFilePublicationsArgs = {
  limit: InputMaybe<Scalars['Int']['input']>;
  offset: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<PublicationSort>>;
  where: InputMaybe<PublicationWhere>;
};


export type UploadedFilePublicationsConnectionArgs = {
  after: InputMaybe<Scalars['String']['input']>;
  first: InputMaybe<Scalars['Int']['input']>;
  sort: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectionSort>>;
  where: InputMaybe<UploadedFilePublicationsConnectionWhere>;
};

export type UploadedFileAggregate = {
  readonly __typename?: 'UploadedFileAggregate';
  readonly count: Count;
  readonly node: UploadedFileAggregateNode;
};

export type UploadedFileAggregateNode = {
  readonly __typename?: 'UploadedFileAggregateNode';
  readonly checksum: StringAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly fileName: StringAggregateSelection;
  readonly mimeType: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sizeBytes: BigIntAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly uploadedAt: DateTimeAggregateSelection;
};

export type UploadedFileConnectInput = {
  readonly publications: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectFieldInput>>;
};

export type UploadedFileConnectWhere = {
  readonly node: UploadedFileWhere;
};

export type UploadedFileCreateInput = {
  readonly checksum: InputMaybe<Scalars['String']['input']>;
  readonly createdAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly fileName: Scalars['String']['input'];
  readonly id: Scalars['ID']['input'];
  readonly mimeType: InputMaybe<Scalars['String']['input']>;
  readonly publications: InputMaybe<UploadedFilePublicationsFieldInput>;
  readonly s3Bucket: InputMaybe<Scalars['String']['input']>;
  readonly s3ObjectKey: InputMaybe<Scalars['String']['input']>;
  readonly sizeBytes: InputMaybe<Scalars['BigInt']['input']>;
  readonly updatedAt: InputMaybe<Scalars['DateTime']['input']>;
  readonly uploadedAt: InputMaybe<Scalars['DateTime']['input']>;
};

export type UploadedFileDeleteInput = {
  readonly publications: InputMaybe<ReadonlyArray<UploadedFilePublicationsDeleteFieldInput>>;
};

export type UploadedFileDisconnectInput = {
  readonly publications: InputMaybe<ReadonlyArray<UploadedFilePublicationsDisconnectFieldInput>>;
};

export type UploadedFileEdge = {
  readonly __typename?: 'UploadedFileEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: UploadedFile;
};

export type UploadedFilePublicationPublicationsAggregateSelection = {
  readonly __typename?: 'UploadedFilePublicationPublicationsAggregateSelection';
  readonly count: CountConnection;
  readonly edge: Maybe<UploadedFilePublicationPublicationsEdgeAggregateSelection>;
  readonly node: Maybe<UploadedFilePublicationPublicationsNodeAggregateSelection>;
};

export type UploadedFilePublicationPublicationsEdgeAggregateSelection = {
  readonly __typename?: 'UploadedFilePublicationPublicationsEdgeAggregateSelection';
  readonly confidence: FloatAggregateSelection;
  readonly createdAt: DateTimeAggregateSelection;
  readonly createdBy: StringAggregateSelection;
  readonly sourceLocator: StringAggregateSelection;
  readonly sourcePage: IntAggregateSelection;
  readonly sourceText: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
};

export type UploadedFilePublicationPublicationsNodeAggregateSelection = {
  readonly __typename?: 'UploadedFilePublicationPublicationsNodeAggregateSelection';
  readonly createdAt: DateTimeAggregateSelection;
  readonly doi: StringAggregateSelection;
  readonly fileKey: StringAggregateSelection;
  readonly s3Bucket: StringAggregateSelection;
  readonly s3ObjectKey: StringAggregateSelection;
  readonly sourceType: StringAggregateSelection;
  readonly title: StringAggregateSelection;
  readonly updatedAt: DateTimeAggregateSelection;
  readonly url: StringAggregateSelection;
  readonly year: IntAggregateSelection;
};

export type UploadedFilePublicationsAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<UploadedFilePublicationsAggregateInput>>;
  readonly NOT: InputMaybe<UploadedFilePublicationsAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<UploadedFilePublicationsAggregateInput>>;
  readonly count: InputMaybe<IntScalarFilters>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<UploadedFilePublicationsNodeAggregationWhereInput>;
};

export type UploadedFilePublicationsConnectFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<PublicationConnectInput>>;
  readonly edge: EvidencePropertiesCreateInput;
  readonly where: InputMaybe<PublicationConnectWhere>;
};

export type UploadedFilePublicationsConnection = {
  readonly __typename?: 'UploadedFilePublicationsConnection';
  readonly aggregate: UploadedFilePublicationPublicationsAggregateSelection;
  readonly edges: ReadonlyArray<UploadedFilePublicationsRelationship>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type UploadedFilePublicationsConnectionAggregateInput = {
  readonly AND: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectionAggregateInput>>;
  readonly NOT: InputMaybe<UploadedFilePublicationsConnectionAggregateInput>;
  readonly OR: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectionAggregateInput>>;
  readonly count: InputMaybe<ConnectionAggregationCountFilterInput>;
  readonly edge: InputMaybe<EvidencePropertiesAggregationWhereInput>;
  readonly node: InputMaybe<UploadedFilePublicationsNodeAggregationWhereInput>;
};

export type UploadedFilePublicationsConnectionFilters = {
  /** Filter UploadedFiles by aggregating results on related UploadedFilePublicationsConnections */
  readonly aggregate: InputMaybe<UploadedFilePublicationsConnectionAggregateInput>;
  /** Return UploadedFiles where all of the related UploadedFilePublicationsConnections match this filter */
  readonly all: InputMaybe<UploadedFilePublicationsConnectionWhere>;
  /** Return UploadedFiles where none of the related UploadedFilePublicationsConnections match this filter */
  readonly none: InputMaybe<UploadedFilePublicationsConnectionWhere>;
  /** Return UploadedFiles where one of the related UploadedFilePublicationsConnections match this filter */
  readonly single: InputMaybe<UploadedFilePublicationsConnectionWhere>;
  /** Return UploadedFiles where some of the related UploadedFilePublicationsConnections match this filter */
  readonly some: InputMaybe<UploadedFilePublicationsConnectionWhere>;
};

export type UploadedFilePublicationsConnectionSort = {
  readonly edge: InputMaybe<EvidencePropertiesSort>;
  readonly node: InputMaybe<PublicationSort>;
};

export type UploadedFilePublicationsConnectionWhere = {
  readonly AND: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectionWhere>>;
  readonly NOT: InputMaybe<UploadedFilePublicationsConnectionWhere>;
  readonly OR: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectionWhere>>;
  readonly edge: InputMaybe<EvidencePropertiesWhere>;
  readonly node: InputMaybe<PublicationWhere>;
};

export type UploadedFilePublicationsCreateFieldInput = {
  readonly edge: EvidencePropertiesCreateInput;
  readonly node: PublicationCreateInput;
};

export type UploadedFilePublicationsDeleteFieldInput = {
  readonly delete: InputMaybe<PublicationDeleteInput>;
  readonly where: InputMaybe<UploadedFilePublicationsConnectionWhere>;
};

export type UploadedFilePublicationsDisconnectFieldInput = {
  readonly disconnect: InputMaybe<PublicationDisconnectInput>;
  readonly where: InputMaybe<UploadedFilePublicationsConnectionWhere>;
};

export type UploadedFilePublicationsFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<UploadedFilePublicationsCreateFieldInput>>;
};

export type UploadedFilePublicationsNodeAggregationWhereInput = {
  readonly AND: InputMaybe<ReadonlyArray<UploadedFilePublicationsNodeAggregationWhereInput>>;
  readonly NOT: InputMaybe<UploadedFilePublicationsNodeAggregationWhereInput>;
  readonly OR: InputMaybe<ReadonlyArray<UploadedFilePublicationsNodeAggregationWhereInput>>;
  readonly createdAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly doi: InputMaybe<StringScalarAggregationFilters>;
  readonly fileKey: InputMaybe<StringScalarAggregationFilters>;
  readonly s3Bucket: InputMaybe<StringScalarAggregationFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarAggregationFilters>;
  readonly sourceType: InputMaybe<StringScalarAggregationFilters>;
  readonly title: InputMaybe<StringScalarAggregationFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarAggregationFilters>;
  readonly url: InputMaybe<StringScalarAggregationFilters>;
  readonly year: InputMaybe<IntScalarAggregationFilters>;
};

export type UploadedFilePublicationsRelationship = {
  readonly __typename?: 'UploadedFilePublicationsRelationship';
  readonly cursor: Scalars['String']['output'];
  readonly node: Publication;
  readonly properties: EvidenceProperties;
};

export type UploadedFilePublicationsUpdateConnectionInput = {
  readonly edge: InputMaybe<EvidencePropertiesUpdateInput>;
  readonly node: InputMaybe<PublicationUpdateInput>;
  readonly where: InputMaybe<UploadedFilePublicationsConnectionWhere>;
};

export type UploadedFilePublicationsUpdateFieldInput = {
  readonly connect: InputMaybe<ReadonlyArray<UploadedFilePublicationsConnectFieldInput>>;
  readonly create: InputMaybe<ReadonlyArray<UploadedFilePublicationsCreateFieldInput>>;
  readonly delete: InputMaybe<ReadonlyArray<UploadedFilePublicationsDeleteFieldInput>>;
  readonly disconnect: InputMaybe<ReadonlyArray<UploadedFilePublicationsDisconnectFieldInput>>;
  readonly update: InputMaybe<UploadedFilePublicationsUpdateConnectionInput>;
};

export type UploadedFileRelationshipFilters = {
  /** Filter type where all of the related UploadedFiles match this filter */
  readonly all: InputMaybe<UploadedFileWhere>;
  /** Filter type where none of the related UploadedFiles match this filter */
  readonly none: InputMaybe<UploadedFileWhere>;
  /** Filter type where one of the related UploadedFiles match this filter */
  readonly single: InputMaybe<UploadedFileWhere>;
  /** Filter type where some of the related UploadedFiles match this filter */
  readonly some: InputMaybe<UploadedFileWhere>;
};

/** Fields to sort UploadedFiles by. The order in which sorts are applied is not guaranteed when specifying many fields in one UploadedFileSort object. */
export type UploadedFileSort = {
  readonly checksum: InputMaybe<SortDirection>;
  readonly createdAt: InputMaybe<SortDirection>;
  readonly fileName: InputMaybe<SortDirection>;
  readonly id: InputMaybe<SortDirection>;
  readonly mimeType: InputMaybe<SortDirection>;
  readonly s3Bucket: InputMaybe<SortDirection>;
  readonly s3ObjectKey: InputMaybe<SortDirection>;
  readonly sizeBytes: InputMaybe<SortDirection>;
  readonly updatedAt: InputMaybe<SortDirection>;
  readonly uploadedAt: InputMaybe<SortDirection>;
};

export type UploadedFileUpdateInput = {
  readonly checksum: InputMaybe<StringScalarMutations>;
  readonly createdAt: InputMaybe<DateTimeScalarMutations>;
  readonly fileName: InputMaybe<StringScalarMutations>;
  readonly id: InputMaybe<IdScalarMutations>;
  readonly mimeType: InputMaybe<StringScalarMutations>;
  readonly publications: InputMaybe<ReadonlyArray<UploadedFilePublicationsUpdateFieldInput>>;
  readonly s3Bucket: InputMaybe<StringScalarMutations>;
  readonly s3ObjectKey: InputMaybe<StringScalarMutations>;
  readonly sizeBytes: InputMaybe<BigIntScalarMutations>;
  readonly updatedAt: InputMaybe<DateTimeScalarMutations>;
  readonly uploadedAt: InputMaybe<DateTimeScalarMutations>;
};

export type UploadedFileWhere = {
  readonly AND: InputMaybe<ReadonlyArray<UploadedFileWhere>>;
  readonly NOT: InputMaybe<UploadedFileWhere>;
  readonly OR: InputMaybe<ReadonlyArray<UploadedFileWhere>>;
  readonly checksum: InputMaybe<StringScalarFilters>;
  readonly createdAt: InputMaybe<DateTimeScalarFilters>;
  readonly fileName: InputMaybe<StringScalarFilters>;
  readonly id: InputMaybe<IdScalarFilters>;
  readonly mimeType: InputMaybe<StringScalarFilters>;
  readonly publications: InputMaybe<PublicationRelationshipFilters>;
  readonly publicationsConnection: InputMaybe<UploadedFilePublicationsConnectionFilters>;
  readonly s3Bucket: InputMaybe<StringScalarFilters>;
  readonly s3ObjectKey: InputMaybe<StringScalarFilters>;
  readonly sizeBytes: InputMaybe<BigIntScalarFilters>;
  readonly updatedAt: InputMaybe<DateTimeScalarFilters>;
  readonly uploadedAt: InputMaybe<DateTimeScalarFilters>;
};

export type UploadedFilesConnection = {
  readonly __typename?: 'UploadedFilesConnection';
  readonly aggregate: UploadedFileAggregate;
  readonly edges: ReadonlyArray<UploadedFileEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type FindExperimentsQueryVariables = Exact<{
  q: string | null | undefined;
  material: string | null | undefined;
  materialId: string | number | null | undefined;
  process: string | null | undefined;
  processId: string | number | null | undefined;
  equipment: string | null | undefined;
  equipmentId: string | number | null | undefined;
  property: string | null | undefined;
  propertyId: string | number | null | undefined;
  publication: string | null | undefined;
  publicationId: string | number | null | undefined;
  expert: string | null | undefined;
  expertId: string | number | null | undefined;
  facility: string | null | undefined;
  facilityId: string | number | null | undefined;
  effectMin: number | null | undefined;
  effectMax: number | null | undefined;
  yearFrom: number | null | undefined;
  yearTo: number | null | undefined;
  confidenceMin: number | null | undefined;
  limit: number | null | undefined;
}>;


export type FindExperimentsQuery = { readonly findExperiments: { readonly experiments: ReadonlyArray<{ readonly id: string, readonly label: string, readonly title: string | null, readonly result: string | null, readonly conclusion: string | null, readonly effectValue: number | null, readonly effectDescription: string | null, readonly unit: string | null, readonly year: number | null }> | null, readonly sources: ReadonlyArray<{ readonly id: string | null, readonly label: string | null, readonly url: string | null, readonly sourceLocator: string | null, readonly sourceText: string | null }> | null } | null };

export type GetEntityGraphQueryVariables = Exact<{
  type: string;
  id: string | number;
  depth: number | null | undefined;
}>;


export type GetEntityGraphQuery = { readonly getEntityGraph: { readonly entity: string | null, readonly highlightedNodeIds: ReadonlyArray<string> | null, readonly highlightedEdgeIds: ReadonlyArray<string> | null, readonly nodes: ReadonlyArray<{ readonly key: string, readonly attributes: { readonly id: string, readonly type: string, readonly label: string, readonly description: string | null, readonly highlighted: boolean | null } }> | null, readonly edges: ReadonlyArray<{ readonly key: string, readonly source: string, readonly target: string, readonly attributes: { readonly id: string, readonly type: string, readonly label: string, readonly confidence: number | null, readonly highlighted: boolean | null } }> | null, readonly sources: ReadonlyArray<{ readonly id: string | null, readonly label: string | null, readonly url: string | null, readonly sourceLocator: string | null, readonly sourceText: string | null }> | null } | null };

export type GetGraphologySubgraphQueryVariables = Exact<{
  type: string;
  id: string | number;
  depth: number | null | undefined;
}>;


export type GetGraphologySubgraphQuery = { readonly getGraphologySubgraph: { readonly nodes: ReadonlyArray<{ readonly key: string, readonly attributes: { readonly id: string, readonly type: string, readonly label: string, readonly description: string | null, readonly highlighted: boolean | null } }>, readonly edges: ReadonlyArray<{ readonly key: string, readonly source: string, readonly target: string, readonly attributes: { readonly id: string, readonly type: string, readonly label: string, readonly confidence: number | null, readonly highlighted: boolean | null } }> } | null };

export type SearchEntitiesQueryVariables = Exact<{
  query: string;
  types: ReadonlyArray<string> | string | null | undefined;
  limit: number | null | undefined;
}>;


export type SearchEntitiesQuery = { readonly searchEntities: ReadonlyArray<{ readonly id: string, readonly type: string, readonly label: string, readonly description: string | null, readonly score: number | null }> | null };
