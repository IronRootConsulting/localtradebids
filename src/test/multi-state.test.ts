import { describe, expect, it } from "vitest";
import { STATES } from "@/data/ltb";
import {
  ALABAMA_COUNTIES,
  GEORGIA_COUNTIES,
  MISSISSIPPI_COUNTIES,
  NORTH_CAROLINA_COUNTIES,
  SOUTH_CAROLINA_COUNTIES,
  TENNESSEE_COUNTIES,
} from "@/data/stateCounties";
import {
  countyPageKey,
  countyTradePageKey,
  pageTypeOf,
  stateHomePageKey,
  statewideTradePath,
  tradePageKey,
} from "@/data/helpers";
import { liveListingStates } from "@/data/listingStates";
import { prerenderPaths } from "@/data/prerenderPages";
import { countyTitle, statewideTradeTitle } from "@/lib/seo";
import { TRADES } from "@/data/ltb";
import { isUnlistedLabel } from "@/data/locationLabels";

const PREP_STATES = [
  { slug: "georgia", counties: GEORGIA_COUNTIES, n: 159 },
  { slug: "south-carolina", counties: SOUTH_CAROLINA_COUNTIES, n: 46 },
  { slug: "north-carolina", counties: NORTH_CAROLINA_COUNTIES, n: 100 },
  { slug: "tennessee", counties: TENNESSEE_COUNTIES, n: 95 },
  { slug: "alabama", counties: ALABAMA_COUNTIES, n: 67 },
  { slug: "mississippi", counties: MISSISSIPPI_COUNTIES, n: 82 },
] as const;

describe("multi-state prep (GA-MS stay unlaunched)", () => {
  it("keeps Florida live and GA-MS live:false", () => {
    expect(STATES.find((s) => s.slug === "florida")?.live).toBe(true);
    for (const s of PREP_STATES) {
      expect(STATES.find((x) => x.slug === s.slug)?.live, s.slug).toBe(false);
    }
    expect(liveListingStates().map((s) => s.slug)).toEqual(["florida"]);
  });

  it("has the canonical county counts and unique slugs", () => {
    const slugOk = /^[a-z0-9]+(-[a-z0-9]+)*$/;
    for (const s of PREP_STATES) {
      expect(s.counties, s.slug).toHaveLength(s.n);
      expect(new Set(s.counties.map((c) => c.slug)).size, s.slug).toBe(s.n);
      expect(s.counties.every((c) => slugOk.test(c.slug)), s.slug).toBe(true);
    }
    expect(GEORGIA_COUNTIES.find((c) => c.name === "DeKalb")?.slug).toBe("dekalb");
    expect(GEORGIA_COUNTIES.find((c) => c.name === "Ben Hill")?.slug).toBe("ben-hill");
    expect(ALABAMA_COUNTIES.find((c) => c.name === "St. Clair")?.slug).toBe("st-clair");
    expect(MISSISSIPPI_COUNTIES.find((c) => c.name === "DeSoto")?.slug).toBe("desoto");
  });

  it("builds multi-state export keys and paths", () => {
    expect(stateHomePageKey("florida")).toBe("home");
    expect(stateHomePageKey("georgia")).toBe("georgia");
    expect(countyPageKey("fulton", "georgia")).toBe("georgia/fulton");
    expect(tradePageKey("roofing", "georgia")).toBe("georgia/roofing");
    expect(countyTradePageKey("fulton", "roofing", "georgia")).toBe("georgia/fulton/roofing");
    expect(countyPageKey("leon")).toBe("leon");
    expect(statewideTradePath("roofing")).toBe("/florida/trade/roofing");
    expect(statewideTradePath("roofing", "georgia")).toBe("/georgia/trade/roofing");
    expect(pageTypeOf("georgia")).toBe("home");
    expect(pageTypeOf("georgia/fulton")).toBe("county");
    expect(pageTypeOf("georgia/roofing")).toBe("trade");
    expect(pageTypeOf("georgia/fulton/roofing")).toBe("county_trade");
    expect(pageTypeOf("leon")).toBe("county");
    expect(pageTypeOf("roofing")).toBe("trade");
    expect(pageTypeOf("leon/roofing")).toBe("county_trade");
  });

  it("does not prerender unlaunched GA-MS pages", () => {
    const paths = prerenderPaths();
    expect(paths).toContain("/florida");
    expect(paths).toContain("/florida/leon");
    for (const s of PREP_STATES) {
      expect(paths.some((p) => p === `/${s.slug}` || p.startsWith(`/${s.slug}/`)), s.slug).toBe(false);
    }
  });

  it("fits SEO titles for Georgia counties and treats other-state unlisted labels", () => {
    const trade = TRADES.find((t) => t.slug === "fire-life-safety")!;
    expect(countyTitle("Fulton", "GA").length).toBeLessThanOrEqual(60);
    expect(statewideTradeTitle(trade, "North Carolina").length).toBeLessThanOrEqual(60);
    expect(isUnlistedLabel("Georgia (county not listed)")).toBe(true);
    expect(isUnlistedLabel("South Carolina (county not listed)")).toBe(true);
    expect(isUnlistedLabel("Florida (county not listed)")).toBe(true);
  });
});
