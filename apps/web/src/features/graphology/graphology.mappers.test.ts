import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  graphNodeKey,
  mapGraphologyPayload,
  mapSearchResult,
  normalizeGraphEdgeType,
  normalizeGraphNodeKey,
  normalizeGraphNodeType,
} from "./graphology.mappers.ts";

describe("graphology mappers", () => {
  it("normalizes Neo4j entity and relationship names to canonical UI values", () => {
    assert.equal(normalizeGraphNodeType("MATERIAL"), "Material");
    assert.equal(normalizeGraphNodeType("facility"), "Facility");
    assert.equal(normalizeGraphEdgeType("USES_MATERIAL"), "uses_material");
    assert.equal(
      normalizeGraphEdgeType("operates_at_condition"),
      "operates_at_condition",
    );
  });

  it("normalizes graph node ids from GraphQL and agent formats", () => {
    assert.equal(graphNodeKey("Material", "m1"), "material:m1");
    assert.equal(normalizeGraphNodeKey("Material:m1"), "material:m1");
    assert.equal(normalizeGraphNodeKey("MATERIAL:m1"), "material:m1");
    assert.equal(normalizeGraphNodeKey("unknown:m1"), "unknown:m1");
  });

  it("maps graphology payload and drops edges with missing endpoints", () => {
    const payload = mapGraphologyPayload({
      nodes: [
        {
          key: "material:m1",
          attributes: {
            id: "m1",
            type: "MATERIAL",
            label: "Ni",
          },
        },
        {
          key: "experiment:e1",
          attributes: {
            id: "e1",
            type: "EXPERIMENT",
            label: "Experiment 01",
          },
        },
      ],
      edges: [
        {
          key: "r1",
          source: "experiment:e1",
          target: "material:m1",
          attributes: {
            id: "r1",
            type: "USES_MATERIAL",
            label: "USES_MATERIAL",
            confidence: 0.9,
          },
        },
        {
          key: "r2",
          source: "experiment:e1",
          target: "property:p1",
          attributes: {
            id: "r2",
            type: "PRODUCES_OUTPUT",
          },
        },
      ],
    });

    assert.deepEqual(payload.nodes, [
      {
        id: "material:m1",
        entityId: "m1",
        label: "Ni",
        type: "Material",
      },
      {
        id: "experiment:e1",
        entityId: "e1",
        label: "Experiment 01",
        type: "Experiment",
      },
    ]);
    assert.deepEqual(payload.edges, [
      {
        id: "r1",
        source: "experiment:e1",
        target: "material:m1",
        type: "uses_material",
        label: "USES_MATERIAL",
        confidence: 0.9,
      },
    ]);
  });

  it("maps search results to canonical graph node ids", () => {
    assert.deepEqual(
      mapSearchResult({
        id: "m1",
        type: "MATERIAL",
        label: "Ni",
        description: "Nickel alloy",
        score: 1,
      }),
      {
        id: "m1",
        type: "Material",
        label: "Ni",
        description: "Nickel alloy",
        score: 1,
        graphNodeId: "material:m1",
      },
    );
  });
});
