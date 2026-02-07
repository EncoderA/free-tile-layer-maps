#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const INPUT_PATH = path.join(ROOT, "lib", "in.json");
const OUTPUT_PATH = path.join(ROOT, "public", "data", "in.json");

const PRECISION = 6;

function roundCoord(n) {
  return Number(n).toFixed(PRECISION);
}

function pointKey(point) {
  return `${roundCoord(point[0])},${roundCoord(point[1])}`;
}

function canonicalEdgeKey(a, b) {
  const ak = pointKey(a);
  const bk = pointKey(b);
  return ak < bk ? `${ak}|${bk}` : `${bk}|${ak}`;
}

function collectRings(geojson) {
  const rings = [];

  for (const feature of geojson.features || []) {
    const geom = feature?.geometry;
    if (!geom) continue;

    if (geom.type === "Polygon") {
      for (const ring of geom.coordinates || []) {
        if (ring.length >= 4) rings.push(ring);
      }
    }

    if (geom.type === "MultiPolygon") {
      for (const polygon of geom.coordinates || []) {
        for (const ring of polygon || []) {
          if (ring.length >= 4) rings.push(ring);
        }
      }
    }
  }

  return rings;
}

function buildOuterEdges(rings) {
  const edgeCounts = new Map();
  const edgePointLookup = new Map();

  for (const ring of rings) {
    for (let i = 0; i < ring.length - 1; i += 1) {
      const a = ring[i];
      const b = ring[i + 1];
      const key = canonicalEdgeKey(a, b);

      edgeCounts.set(key, (edgeCounts.get(key) || 0) + 1);
      if (!edgePointLookup.has(key)) {
        edgePointLookup.set(key, [a, b]);
      }
    }
  }

  const outerEdges = [];
  for (const [edgeKey, count] of edgeCounts.entries()) {
    if (count === 1) {
      outerEdges.push(edgePointLookup.get(edgeKey));
    }
  }

  return outerEdges;
}

function buildAdjacency(outerEdges) {
  const adjacency = new Map();

  for (const [a, b] of outerEdges) {
    const ak = pointKey(a);
    const bk = pointKey(b);

    if (!adjacency.has(ak)) adjacency.set(ak, []);
    if (!adjacency.has(bk)) adjacency.set(bk, []);

    adjacency.get(ak).push({ from: a, to: b });
    adjacency.get(bk).push({ from: b, to: a });
  }

  return adjacency;
}

function walkLoops(adjacency) {
  const used = new Set();
  const loops = [];

  function edgeId(from, to) {
    return `${pointKey(from)}>${pointKey(to)}`;
  }

  for (const edges of adjacency.values()) {
    for (const startEdge of edges) {
      const startId = edgeId(startEdge.from, startEdge.to);
      if (used.has(startId)) continue;

      const loop = [startEdge.from];
      let current = startEdge.from;
      let next = startEdge.to;

      used.add(startId);
      loop.push(next);

      let guard = 0;
      const maxSteps = 100000;

      while (guard < maxSteps) {
        guard += 1;

        const nextKey = pointKey(next);
        const candidates = adjacency.get(nextKey) || [];

        let picked = null;
        for (const candidate of candidates) {
          const candidateId = edgeId(candidate.from, candidate.to);
          if (!used.has(candidateId)) {
            picked = candidate;
            break;
          }
        }

        if (!picked) {
          break;
        }

        used.add(edgeId(picked.from, picked.to));

        current = picked.from;
        next = picked.to;

        const closeKey = pointKey(loop[0]);
        const nextPointKey = pointKey(next);
        loop.push(next);

        if (nextPointKey === closeKey) {
          break;
        }
      }

      const first = loop[0];
      const last = loop[loop.length - 1];
      if (pointKey(first) !== pointKey(last)) {
        loop.push(first);
      }

      if (loop.length >= 4) {
        loops.push(loop);
      }
    }
  }

  return loops;
}

function toMultiPolygon(loops) {
  const coordinates = loops.map((ring) => [ring]);

  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {
          name: "India",
          source: "derived-from-lib/in.json",
        },
        geometry: {
          type: "MultiPolygon",
          coordinates,
        },
      },
    ],
  };
}

function main() {
  const raw = fs.readFileSync(INPUT_PATH, "utf8");
  const json = JSON.parse(raw);

  const rings = collectRings(json);
  const outerEdges = buildOuterEdges(rings);
  const adjacency = buildAdjacency(outerEdges);
  const loops = walkLoops(adjacency);

  if (loops.length === 0) {
    throw new Error("No outer loops generated. Check input geometry.");
  }

  const result = toMultiPolygon(loops);

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(result)}\n`, "utf8");

  console.log(`Input rings: ${rings.length}`);
  console.log(`Outer edges: ${outerEdges.length}`);
  console.log(`Output loops: ${loops.length}`);
  console.log(`Wrote ${OUTPUT_PATH}`);
}

main();
