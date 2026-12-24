import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { STATES, TRADES } from "@/data/ltb";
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
import {
  countiesForStateSlug,
  isListingStateSlug,
  isLiveListingState,
  liveListingStates,
} from "@/data/listingStates";
import { prerenderPaths } from "@/data/prerenderPages";
import { countyTitle, statewideTradeTitle } from "@/lib/seo";
import { isUnlistedLabel } from "@/data/locationLabels";
import {
  loadCountyPage,
  loadCountyTradePage,
  loadStatewideTradePage,
  requireLiveListingState,
} from "@/components/site/listingPages";

const LISTING_STATES = [
  { slug: "georgia", counties: GEORGIA_COUNTIES, n: 159 },
  { slug: "south-carolina", counties: SOUTH_CAROLINA_COUNTIES, n: 46 },
  { slug: "north-carolina", counties: NORTH_CAROLINA_COUNTIES, n: 100 },
  { slug: "tennessee", counties: TENNESSEE_COUNTIES, n: 95 },
  { slug: "alabama", counties: ALABAMA_COUNTIES, n: 67 },
  { slug: "mississippi", counties: MISSISSIPPI_COUNTIES, n: 82 },
] as const;

const LIVE_STATES = STATES.filter((s) => s.live);
const UNPUBLISHED_STATES = STATES.filter((s) => !s.live);
const LIVE_LISTING_STATES = liveListingStates();
const UNPUBLISHED_LISTING_STATES = UNPUBLISHED_STATES.filter((s) => isListingStateSlug(s.slug));
const OUT = fileURLToPath(new URL("../../.output/public/", import.meta.url));

describe("multi-state listing (live flags from STATES)", () => {
  it("keeps Florida live and derives live vs unpublished states from STATES", () => {
    expect(STATES.find((s) => s.slug === "florida")?.live).toBe(true);
    expect(LIVE_STATES.some((s) => s.slug === "florida")).toBe(true);
    expect(LIVE_LISTING_STATES.map((s) => s.slug)).toEqual(
      LIVE_STATES.filter((s) => isListingStateSlug(s.slug)).map((s) => s.slug),
    );
    for (const s of UNPUBLISHED_LISTING_STATES) {
      expect(isLiveListingState(s.slug), s.slug).toBe(false);
    }
    for (const s of LIVE_LISTING_STATES) {
      expect(isLiveListingState(s.slug), s.slug).toBe(true);
    }
  });

  it("has the canonical county counts and unique slugs", () => {
    const slugOk = /^[a-z0-9]+(-[a-z0-9]+)*$/;
    for (const s of LISTING_STATES) {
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

  it("prerenders every live listing state and excludes every unpublished listing state", () => {
    const paths = prerenderPaths();
    expect(paths).toContain("/states");
    expect(paths).toContain("/florida");
    expect(paths).toContain("/florida/leon");
    for (const s of LIVE_LISTING_STATES) {
      expect(paths, s.slug).toContain(`/${s.slug}`);
      const county = countiesForStateSlug(s.slug)[0];
      expect(county, s.slug).toBeTruthy();
      expect(paths, s.slug).toContain(`/${s.slug}/${county!.slug}`);
      expect(paths, s.slug).toContain(`/${s.slug}/trade/${TRADES[0]!.slug}`);
    }
    for (const s of UNPUBLISHED_LISTING_STATES) {
      expect(paths.some((p) => p === `/${s.slug}` || p.startsWith(`/${s.slug}/`)), s.slug).toBe(false);
    }
  });

  it("returns 404 on unpublished listing-state routes and serves live listing states", () => {
    for (const s of LIVE_LISTING_STATES) {
      expect(requireLiveListingState(s.slug).slug, s.slug).toBe(s.slug);
      const county = countiesForStateSlug(s.slug)[0];
      expect(county, s.slug).toBeTruthy();
      expect(loadCountyPage(s.slug, county!.slug).county.slug, s.slug).toBe(county!.slug);
      expect(loadStatewideTradePage(s.slug, TRADES[0]!.slug).state.slug, s.slug).toBe(s.slug);
    }
    for (const s of UNPUBLISHED_LISTING_STATES) {
      const county = countiesForStateSlug(s.slug)[0]?.slug ?? "no-such-county";
      expect(() => requireLiveListingState(s.slug), s.slug).toThrow();
      expect(() => loadCountyPage(s.slug, county), s.slug).toThrow();
      expect(() => loadCountyTradePage(s.slug, county, TRADES[0]!.slug), s.slug).toThrow();
      expect(() => loadStatewideTradePage(s.slug, TRADES[0]!.slug), s.slug).toThrow();
    }
  });

  it.runIf(existsSync(OUT))("built output includes live listing states and omits unpublished ones", () => {
    expect(existsSync(join(OUT, "states", "index.html"))).toBe(true);
    for (const s of LIVE_LISTING_STATES) {
      expect(existsSync(join(OUT, s.slug, "index.html")), s.slug).toBe(true);
    }
    for (const s of UNPUBLISHED_LISTING_STATES) {
      expect(existsSync(join(OUT, s.slug)), s.slug).toBe(false);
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
