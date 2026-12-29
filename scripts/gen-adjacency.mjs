#!/usr/bin/env node
/**
 * Build small per-state county adjacency files for signup.
 * Source: Isidore county_adjacency.json (not shipped to the browser).
 *
 * Usage:
 *   node scripts/gen-adjacency.mjs [path/to/county_adjacency.json]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath =
  process.argv[2] ||
  process.env.COUNTY_ADJACENCY_JSON ||
  "/cursor/stores/bot/handoff/ltb-adjacency/county_adjacency.json";
const outDir = join(root, "public/data/adjacency");

const source = JSON.parse(readFileSync(sourcePath, "utf8"));
mkdirSync(outDir, { recursive: true });

const states = Object.keys(source.by_slug)
  .filter((code) => code !== "DC")
  .sort();

for (const state of states) {
  const counties = {};
  for (const [slug, fips] of Object.entries(source.by_slug[state] ?? {})) {
    const rec = source.counties[fips];
    if (!rec || rec.on_site === false) continue;
    const neighbors = [];
    for (const neighborFips of rec.neighbors ?? []) {
      const neighbor = source.counties[neighborFips];
      if (!neighbor || neighbor.state === "DC") continue;
      neighbors.push({
        state: neighbor.state,
        name: neighbor.name,
        slug: neighbor.slug,
      });
    }
    neighbors.sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
    counties[slug] = neighbors;
  }
  const file = join(outDir, `${state}.json`);
  writeFileSync(file, JSON.stringify({ state, counties }) + "\n");
}

console.log(`wrote ${states.length} state files to public/data/adjacency`);
