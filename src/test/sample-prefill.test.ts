import { describe, expect, it } from "vitest";
import { TRADES } from "@/data/ltb";
import {
  TRADE_URL_SLUGS,
  encodeSampleCounty,
  encodeSampleTrades,
  isValidPaidTradesValue,
  isValidSampleTradesValue,
  parseSamplePrefill,
  resolveSamplePrefill,
  resolveSampleStateCode,
  sampleCountyExists,
} from "@/lib/samplePrefill";

describe("sample query-param parsing", () => {
  it("reads state, county, and a single trade", () => {
    expect(parseSamplePrefill(new URLSearchParams("state=FL&county=volusia&trade=sitework-heavy-civil"))).toEqual({
      state: "FL",
      county: "volusia",
      trades: ["sitework-heavy-civil"],
      allTrades: false,
    });
  });

  it("accepts comma-separated and repeated trade values and keeps picker order on encode", () => {
    const parsed = parseSamplePrefill(
      new URLSearchParams("state=fl&trade=roofing,sitework-heavy-civil&trade=electrical"),
    );
    expect(parsed.state).toBe("FL");
    expect(parsed.trades).toEqual(["roofing", "sitework-heavy-civil", "electrical"]);
    expect(encodeSampleTrades(parsed.trades, false)).toBe(
      "sitework-heavy-civil,roofing,electrical",
    );
  });

  it("treats trade=all as All trades and ignores unknown values", () => {
    expect(parseSamplePrefill(new URLSearchParams("state=ZZ&county=not-a-county&trade=wizardry,all,roofing"))).toEqual({
      state: "",
      county: "",
      trades: [],
      allTrades: true,
    });
    expect(parseSamplePrefill(new URLSearchParams("state=FL&county=volusia&trade=wizardry"))).toEqual({
      state: "FL",
      county: "volusia",
      trades: [],
      allTrades: false,
    });
  });

  it("accepts a listing slug for state and drops a county that is not in that state", () => {
    expect(resolveSampleStateCode("florida")).toBe("FL");
    expect(sampleCountyExists("FL", "palm-beach")).toBe(true);
    expect(sampleCountyExists("GA", "palm-beach")).toBe(false);
    expect(parseSamplePrefill(new URLSearchParams("state=GA&county=palm-beach")).county).toBe("");
  });

  it("encodes whole-state county as any", () => {
    expect(encodeSampleCounty("")).toBe("any");
    expect(encodeSampleCounty("broward")).toBe("broward");
    expect(encodeSampleTrades([], true)).toBe("all");
  });

  it("writes only trade URL slugs or all, and rejects display names and mixed all", () => {
    expect(TRADE_URL_SLUGS).toEqual(TRADES.map((t) => t.slug));
    expect(TRADE_URL_SLUGS).toEqual([
      "roofing",
      "electrical",
      "plumbing-hvac",
      "sitework-heavy-civil",
      "commercial-general-contracting",
      "landscaping",
      "painting",
      "fire-life-safety",
    ]);
    expect(encodeSampleTrades(["sitework-heavy-civil", "commercial-general-contracting"], false)).toBe(
      "sitework-heavy-civil,commercial-general-contracting",
    );
    expect(isValidSampleTradesValue("all")).toBe(true);
    expect(isValidSampleTradesValue("sitework-heavy-civil,commercial-general-contracting")).toBe(true);
    expect(isValidSampleTradesValue("Plumbing & HVAC")).toBe(false);
    expect(isValidSampleTradesValue("roofing,all")).toBe(false);
    expect(isValidSampleTradesValue("all,roofing")).toBe(false);
    expect(isValidSampleTradesValue("commercial-gc")).toBe(false);
    expect(isValidSampleTradesValue("")).toBe(false);
    expect(isValidPaidTradesValue("roofing,electrical")).toBe(true);
    expect(isValidPaidTradesValue("all")).toBe(false);
    expect(isValidPaidTradesValue("Plumbing & HVAC")).toBe(false);
  });
});

describe("sample page prefill", () => {
  it("pre-selects county on a county page and county plus trade on a county-trade page", () => {
    expect(
      resolveSamplePrefill({ defaultState: "FL", defaultCounty: "palm-beach" }),
    ).toEqual({
      state: "FL",
      county: "palm-beach",
      trades: [],
      allTrades: false,
    });
    expect(
      resolveSamplePrefill({
        defaultState: "FL",
        defaultCounty: "miami-dade",
        defaultTrade: "commercial-general-contracting",
      }),
    ).toEqual({
      state: "FL",
      county: "miami-dade",
      trades: ["commercial-general-contracting"],
      allTrades: false,
    });
  });

  it("pre-selects the trade on a state-trade page", () => {
    expect(resolveSamplePrefill({ defaultState: "FL", defaultTrade: "sitework-heavy-civil" })).toEqual({
      state: "FL",
      county: "",
      trades: ["sitework-heavy-civil"],
      allTrades: false,
    });
  });

  it("lets valid query values override page defaults and ignores unknown query values", () => {
    expect(
      resolveSamplePrefill(
        { defaultState: "FL", defaultCounty: "palm-beach", defaultTrade: "roofing" },
        new URLSearchParams("county=volusia&trade=electrical"),
      ),
    ).toEqual({
      state: "FL",
      county: "volusia",
      trades: ["electrical"],
      allTrades: false,
    });
    expect(
      resolveSamplePrefill(
        { defaultState: "FL", defaultCounty: "broward" },
        new URLSearchParams("county=not-a-county&trade=nope"),
      ),
    ).toEqual({
      state: "FL",
      county: "broward",
      trades: [],
      allTrades: false,
    });
  });
});
