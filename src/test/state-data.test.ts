import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  HOME_PUBLIC_PAGE,
  PUBLIC_PAGE_KEYS,
  PUBLIC_PAGES_AS_OF,
  STATE_SUMMARIES,
  type Bid,
} from "@/data/ltb";
import {
  countyPageKey,
  getPageSample,
  hasPublicPage,
  HOME_PAGE_KEY,
  isOpenBid,
  stateHomePageKey,
} from "@/data/helpers";
import { liveListingStates } from "@/data/listingStates";
import { loadStateData, stateJsonGlobPaths } from "@/data/stateData";
import { loadedPublicPages } from "@/data/statePageCache";
import { prerenderPaths } from "@/data/prerenderPages";
import { readAllStateDataFiles, readStateDataFile } from "./publicPages";

const LIVE = liveListingStates().map((s) => s.slug);

describe("per-state JSON files", () => {
  it("emits one JSON file per live listing state with the exporter schema", () => {
    const files = readAllStateDataFiles();
    expect(files.map((f) => f.state).sort()).toEqual([...LIVE].sort());
    for (const slug of LIVE) {
      const data = readStateDataFile(slug);
      expect(data.state).toBe(slug);
      expect(data.asOf).toBe(PUBLIC_PAGES_AS_OF);
      expect(data.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // A live state with 0 open bids exports an empty pages map; that is valid.
      const homeKey = stateHomePageKey(slug);
      if (Object.keys(data.pages).length > 0) expect(data.pages[homeKey], homeKey).toBeTruthy();
    }
  });

  it("preserves the current PUBLIC_PAGES key convention", () => {
    const florida = readStateDataFile("florida").pages;
    expect(florida["home"]).toBeTruthy();
    expect(florida["miami-dade"]).toBeTruthy();
    expect(florida["roofing"]).toBeTruthy();
    expect(florida["miami-dade/roofing"] ?? florida["miami-dade/electrical"]).toBeTruthy();
    const georgia = readStateDataFile("georgia").pages;
    expect(georgia["georgia"]).toBeTruthy();
    expect(georgia["georgia/fulton"]).toBeTruthy();
    expect(georgia["georgia/roofing"]).toBeTruthy();
    expect(georgia["georgia/fulton/roofing"] ?? georgia["georgia/fulton/electrical"]).toBeTruthy();
    for (const key of Object.keys(florida)) {
      expect(key === "home" || !key.startsWith("florida/"), key).toBe(true);
    }
    for (const slug of LIVE.filter((s) => s !== "florida")) {
      for (const key of Object.keys(readStateDataFile(slug).pages)) {
        expect(key === slug || key.startsWith(`${slug}/`), key).toBe(true);
      }
    }
  });

  it("unions to the same page set as the lean PUBLIC_PAGE_KEYS index", () => {
    const files = readAllStateDataFiles();
    const keys = files.flatMap((f) => Object.keys(f.pages));
    expect(keys.slice().sort()).toEqual([...PUBLIC_PAGE_KEYS].sort());
    expect(keys.length).toBeGreaterThan(0);
    expect(floridaHomeEqualsLeanSample(readStateDataFile("florida").pages)).toBe(true);
  });
});

function floridaHomeEqualsLeanSample(pages: Record<string, unknown>) {
  return JSON.stringify(pages["home"]) === JSON.stringify(HOME_PUBLIC_PAGE);
}

describe("lean STATE_SUMMARIES", () => {
  it("matches each per-state JSON file and stays free of bid row arrays", () => {
    const src = readFileSync(join(process.cwd(), "src/data/ltb.ts"), "utf8");
    expect(src).not.toContain("export const PUBLIC_PAGES:");
    expect(src).toContain("export const PUBLIC_PAGES_AS_OF");
    expect(src).toContain("export const STATE_SUMMARIES");
    for (const slug of LIVE) {
      const summary = STATE_SUMMARIES[slug];
      const data = readStateDataFile(slug);
      // Export fills STATE_SUMMARIES. Until then a live region with no bids may omit it.
      if (!summary) {
        expect(Object.keys(data.pages), slug).toEqual([]);
        expect(getPageSample(stateHomePageKey(slug), slug).openCount, slug).toBe(0);
        continue;
      }
      expect(summary.pageKeys.slice().sort()).toEqual(Object.keys(data.pages).sort());
      expect(summary.openBids).toBe(getPageSample(stateHomePageKey(slug), slug).openCount);
      const tradeSlugs = new Set(["roofing","electrical","plumbing-hvac","sitework-heavy-civil","commercial-general-contracting","landscaping","painting","fire-life-safety"]);
      const counties = summary!.pageKeys.filter((k) => {
        if (slug === "florida") return k !== "home" && !k.includes("/") && !tradeSlugs.has(k);
        const parts = k.split("/");
        return parts.length === 2 && parts[0] === slug && !tradeSlugs.has(parts[1] ?? "");
      });
      expect(summary.countiesWithBids).toBe(counties.length);
      expect(summary.agencies).toBeGreaterThanOrEqual(0);
    }
  });

  it("lets homepage search and prerender use page keys without loading bid arrays", () => {
    expect(hasPublicPage(HOME_PAGE_KEY)).toBe(true);
    expect(hasPublicPage(countyPageKey("fulton", "georgia"), "georgia")).toBe(true);
    expect(hasPublicPage("washington", "washington")).toBe(true);
    expect(hasPublicPage("no-such-county")).toBe(false);
    const paths = prerenderPaths();
    expect(paths).toContain("/georgia/fulton");
    expect(paths).toContain("/florida");
  });
});

describe("lazy state loader", () => {
  it("registers a glob entry for every live state JSON file", () => {
    expect(stateJsonGlobPaths()).toEqual(LIVE.map((slug) => `./states/${slug}.json`).sort());
  });

  it("loads only the requested state's pages", async () => {
    const georgia = await loadStateData("georgia");
    expect(georgia?.state).toBe("georgia");
    expect(georgia?.pages["georgia/fulton"]).toBeTruthy();
    expect(georgia?.pages["home"]).toBeUndefined();
    const loaded = loadedPublicPages();
    expect(loaded["georgia/fulton"]).toBeTruthy();
    expect(getPageSample("georgia/fulton").openCount).toBeGreaterThan(0);
  });
});

describe("optional firstSeen bid field", () => {
  it("stays optional and backward-compatible when omitted", () => {
    const without: Bid = {
      id: "x",
      title: "t",
      agency: "a",
      county: "Collier",
      countySlug: "collier",
      trade: "roofing",
      dueDate: "2026-12-24",
      dueDateISO: "2026-12-24",
      sourceUrl: "https://example.com",
    };
    expect(without.firstSeen).toBeUndefined();
    expect(isOpenBid(without, "2026-12-24")).toBe(true);
    const withSeen: Bid = { ...without, firstSeen: "2026-12-01" };
    expect(withSeen.firstSeen).toBe("2026-12-01");
    expect(withSeen.firstSeen).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("lean route modules", () => {
  it("keeps /, /states/, /pricing/, /signup/, /coming-soon/, and navigation off the full bid loaders", () => {
    const files = [
      "src/routes/index.tsx",
      "src/routes/states.tsx",
      "src/routes/pricing.tsx",
      "src/routes/signup.tsx",
      "src/routes/coming-soon.tsx",
      "src/components/site/Layout.tsx",
      "src/components/site/StatesDirectory.tsx",
    ];
    for (const file of files) {
      const src = readFileSync(join(process.cwd(), file), "utf8");
      expect(src, file).not.toContain("stateData");
      expect(src, file).not.toContain("@/data/states");
      expect(src, file).not.toContain("data/states/");
      expect(src, file).not.toMatch(/PUBLIC_PAGES(?!_AS_OF)/);
    }
  });
});
