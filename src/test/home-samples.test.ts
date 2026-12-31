import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HOME_SAMPLE_BIDS, type PublicRow } from "@/data/ltb";
import { getHomepageSample } from "@/data/helpers";
import { readStateDataFile } from "./publicPages";

const CORE_TRADES = new Set(["sitework-heavy-civil", "commercial-general-contracting"]);
const MIN_DUE = "2027-01-07";

function findPublishedRow(stateSlug: string, id: string): PublicRow | undefined {
  const pages = readStateDataFile(stateSlug).pages;
  for (const page of Object.values(pages)) {
    const hit = page[3].find((row) => row[6] === id);
    if (hit) return hit;
  }
  return undefined;
}

describe("homepage multi-state sample bids", () => {
  it("shows three published bids from three states, keyed by listing ID", () => {
    expect(HOME_SAMPLE_BIDS).toHaveLength(3);
    const states = HOME_SAMPLE_BIDS.map((b) => b.stateSlug);
    expect(new Set(states).size).toBe(3);
    expect(states).not.toContain("florida");

    const sample = getHomepageSample();
    expect(sample.rows).toHaveLength(3);
    expect(sample.moreCount).toBe(0);
    expect(sample.rows.map((r) => r.id)).toEqual(HOME_SAMPLE_BIDS.map((b) => b.id));

    for (const pick of HOME_SAMPLE_BIDS) {
      const published = findPublishedRow(pick.stateSlug, pick.id);
      expect(published, pick.id).toEqual(pick.row);
      expect(pick.row[6]).toBe(pick.id);
      expect(CORE_TRADES.has(pick.row[3]), pick.id).toBe(true);
      expect(pick.row[4] > MIN_DUE, `${pick.id} ${pick.row[4]}`).toBe(true);
      const shown = sample.rows.find((r) => r.id === pick.id);
      expect(shown?.agency).toBe(pick.row[1]);
      expect(shown?.stateCode).toBe(pick.stateCode);
      expect(shown?.dueDateISO).toBe(pick.row[4]);
    }
  });

  it("keeps the homepage loader on the ID-keyed sample helper", () => {
    const src = readFileSync(join(process.cwd(), "src/routes/index.tsx"), "utf8");
    expect(src).toContain("getHomepageSample()");
    expect(src).toContain("A look at three recent bids");
    expect(src).not.toContain("stateData");
    expect(src).not.toContain("data/states/");
  });
});
