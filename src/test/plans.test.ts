import { describe, expect, it } from "vitest";
import { SITE } from "@/config/site";
import {
  MAX_MULTI_COUNTIES,
  MAX_MULTI_STATES,
  PLANS,
  PLAN_COPY,
  annualPriceFor,
  mapPlanParam,
  pricingFaqEntries,
} from "@/config/planCopy";
import { parsePlanParam, parseSignupPrefill } from "@/lib/signupPrefill";
import {
  encodePlanArea,
  multiCountyAreaIsValid,
  multiStateAreaIsValid,
  toggleCapped,
} from "@/lib/planArea";
import { nationalPublishedListingCount } from "@/lib/liveCounts";
import { STATE_SUMMARIES } from "@/data/ltb";
import { liveListingStates } from "@/data/listingStates";
import { USPS_STATES } from "@/data/states";
import { readFileSync } from "node:fs";

describe("national plans", () => {
  it("uses the four launch plans and prices", () => {
    expect(PLANS.map((p) => [p.key, p.name, p.price, p.annualPrice])).toEqual([
      ["local", "Local Area", 29, 290],
      ["multi-county", "Multi-County", 49, 490],
      ["statewide", "Statewide", 69, 690],
      ["multi-state", "Multi-State", 89, 890],
    ]);
    expect(PLANS.map((p) => p.stripePriceId)).toEqual([
      "price_1Us165Rz7lWavGOp6z51t3Ct",
      "price_1Us166Rz7lWavGOphtwozf1M",
      "price_1Us168Rz7lWavGOpo7tepcUn",
      "price_1Us16ARz7lWavGOpg2ShBaHk",
    ]);
  });

  it("maps old county and region plan params", () => {
    expect(mapPlanParam("county")).toBe("local");
    expect(mapPlanParam("region")).toBe("multi-county");
    expect(parsePlanParam("county")).toBe("local");
    expect(parsePlanParam("region")).toBe("multi-county");
    expect(parseSignupPrefill({ plan: "county" }).plan).toBe("local");
    expect(parseSignupPrefill({ plan: "region" }).plan).toBe("multi-county");
  });

  it("enforces max 5 counties and max 3 states", () => {
    expect(MAX_MULTI_COUNTIES).toBe(5);
    expect(MAX_MULTI_STATES).toBe(3);
    const five = ["a", "b", "c", "d", "e"];
    expect(toggleCapped(five, "f", 5)).toEqual(five);
    expect(toggleCapped(["a"], "b", 5)).toEqual(["a", "b"]);
    expect(multiCountyAreaIsValid("FL", five)).toBe(true);
    expect(multiCountyAreaIsValid("FL", [...five, "f"])).toBe(false);
    expect(multiCountyAreaIsValid("FL", [])).toBe(false);
    expect(multiStateAreaIsValid(["FL", "GA", "AL"])).toBe(true);
    expect(multiStateAreaIsValid(["FL", "GA", "AL", "SC"])).toBe(false);
    expect(multiStateAreaIsValid([])).toBe(false);
    expect(
      encodePlanArea({
        plan: "multi-county",
        state: "FL",
        county: "",
        counties: ["collier", "lee", "charlotte", "hendry", "glades", "sarasota"],
        states: [],
      }).area.split(","),
    ).toHaveLength(5);
  });

  it("keeps annual pricing behind the off flag", () => {
    expect(SITE.annualPricingEnabled).toBe(false);
    expect(annualPriceFor(29)).toBe(290);
    expect(pricingFaqEntries().some((item) => item.q === PLAN_COPY.annualFaq.q)).toBe(false);
    const cards = readFileSync(new URL("../components/site/PricingCards.tsx", import.meta.url), "utf8");
    expect(cards).toContain("SITE.annualPricingEnabled");
    expect(cards).toContain("PLAN_COPY.annualLine");
    expect(cards).toContain("PLAN_COPY.safeguardAnnual");
  });

  it("computes the national live count from STATE_SUMMARIES", () => {
    const expected = liveListingStates().reduce(
      (sum, state) => sum + (STATE_SUMMARIES[state.slug]?.openBids ?? 0),
      0,
    );
    expect(nationalPublishedListingCount()).toBe(expected);
    expect(nationalPublishedListingCount()).toBeGreaterThan(0);
  });

  it("signup states are the 50 USPS states, with no DC", () => {
    expect(USPS_STATES).toHaveLength(50);
    expect(USPS_STATES.some((s) => s.code === "DC")).toBe(false);
  });

  it("puts checkout URLs in SITE.paymentLinks as the single switch point", () => {
    expect(SITE.paymentLinks.local).toContain("PLACEHOLDER_LOCAL_AREA_29");
    expect(SITE.paymentLinks["multi-county"]).toContain("PLACEHOLDER_MULTI_COUNTY_49");
    expect(SITE.paymentLinks.statewide).toContain("PLACEHOLDER_STATEWIDE_69");
    expect(SITE.paymentLinks["multi-state"]).toContain("PLACEHOLDER_MULTI_STATE_89");
  });
});
