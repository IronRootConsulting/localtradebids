import { describe, expect, it } from "vitest";
import { areaLabelForSummary, buildPaidSummary, tradesLabelForSummary } from "@/lib/paidSummary";
import { TRADES } from "@/data/ltb";

describe("paid thank-you summary labels", () => {
  it("labels a Local Area as the home county plus bordering counties", () => {
    expect(
      areaLabelForSummary({
        plan: "local",
        state: "FL",
        county: "collier",
        counties: [],
        states: [],
      }),
    ).toBe("Collier County, FL (plus bordering counties)");
  });

  it("labels trades, including all eight", () => {
    expect(tradesLabelForSummary(["roofing", "painting"])).toBe("Roofing and Painting");
    expect(tradesLabelForSummary(TRADES.map((t) => t.slug))).toBe("All eight trades");
  });

  it("builds the stored summary from the selected plan", () => {
    expect(
      buildPaidSummary({
        plan: "statewide",
        state: "GA",
        county: "",
        counties: [],
        states: ["GA"],
        trades: ["roofing"],
        email: "a@b.example",
      }),
    ).toEqual({
      planName: "Statewide",
      price: 69,
      area: "Georgia",
      trades: "Roofing",
      email: "a@b.example",
    });
  });
});
