import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import {
  clearCountyAdjacencyCache,
  formatNeighborLabel,
  loadStateCountyAdjacency,
  neighborLabels,
  neighboringStates,
  stateCanJoinSelection,
} from "@/lib/adjacency";

afterEach(() => {
  clearCountyAdjacencyCache();
  vi.unstubAllGlobals();
});

describe("county neighbor display", () => {
  it("formats Collier neighbors with county wording", () => {
    const fl = JSON.parse(readFileSync("public/data/adjacency/FL.json", "utf8")) as {
      counties: Record<string, { state: string; name: string; slug: string }[]>;
    };
    const labels = neighborLabels(fl.counties["collier"] ?? [], "FL");
    expect(labels).toEqual([
      "Broward County",
      "Hendry County",
      "Lee County",
      "Miami-Dade County",
      "Monroe County",
    ]);
  });

  it("keeps parish wording and marks out-of-state neighbors", () => {
    expect(formatNeighborLabel({ state: "LA", name: "Orleans Parish", slug: "orleans-parish" }, "LA")).toBe(
      "Orleans Parish",
    );
    expect(formatNeighborLabel({ state: "GA", name: "Charlton", slug: "charlton" }, "FL")).toBe(
      "Charlton County (GA)",
    );
  });

  it("loads a per-state file and returns null when the fetch fails", async () => {
    const fl = readFileSync("public/data/adjacency/FL.json", "utf8");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (String(url).includes("/data/adjacency/FL.json")) {
          return new Response(fl, { status: 200 });
        }
        return new Response("missing", { status: 404 });
      }),
    );
    const loaded = await loadStateCountyAdjacency("FL");
    expect(loaded?.counties["collier"]?.map((n) => n.slug)).toEqual([
      "broward",
      "hendry",
      "lee",
      "miami-dade",
      "monroe",
    ]);
    expect(await loadStateCountyAdjacency("GA")).toBeNull();

    clearCountyAdjacencyCache();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("offline");
      }),
    );
    expect(await loadStateCountyAdjacency("FL")).toBeNull();
  });
});

describe("multi-state connected adjacency", () => {
  it("lets a chain join and blocks a state that borders none of the picks", () => {
    expect(neighboringStates("GA").sort()).toEqual(["AL", "FL", "NC", "SC", "TN"]);
    expect(stateCanJoinSelection([], "GA")).toBe(true);
    expect(stateCanJoinSelection(["GA"], "FL")).toBe(true);
    expect(stateCanJoinSelection(["GA"], "CA")).toBe(false);
    // Florida-Georgia-North Carolina is a valid chain even though FL and NC do not border.
    expect(stateCanJoinSelection(["GA", "FL"], "NC")).toBe(true);
    expect(stateCanJoinSelection(["GA", "FL"], "CA")).toBe(false);
    expect(neighboringStates("GA")).not.toContain("DC");
  });
});
