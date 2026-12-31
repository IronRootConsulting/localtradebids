import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  BUILD_DATE_ISO,
  getHomepageSample,
  listingsFromLoadedStates,
  resolveHomepageSamples,
  type HomepageSampleBid,
  type PublishedListing,
} from "@/data/helpers";
import { HOMEPAGE_SAMPLE_IDS } from "@/data/homepage-samples";
import type { PublicRow } from "@/data/ltb";
import { formatHomepageLocation } from "@/lib/countyName";

const PREFERRED_TRADES = new Set(["sitework-heavy-civil", "commercial-general-contracting"]);

function dueISO(due: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : "";
}

function isActiveDue(due: string, asOf: string): boolean {
  const iso = dueISO(due);
  return !iso || iso >= asOf;
}

function dayBefore(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

function publishedById(): Map<string, PublishedListing> {
  const byId = new Map<string, PublishedListing>();
  for (const listing of listingsFromLoadedStates()) {
    if (!byId.has(listing.id)) byId.set(listing.id, listing);
  }
  return byId;
}

function listing(
  id: string,
  stateSlug: string,
  stateCode: string,
  trade: string,
  due: string,
): PublishedListing {
  return {
    id,
    stateSlug,
    stateCode,
    row: [`Title ${id}`, `Agency ${id}`, "County", trade, due, `https://example.test/${id}`, id],
  };
}

function expectCompleteActiveRows(rows: HomepageSampleBid[], asOf: string) {
  for (const row of rows) {
    expect(row.id).toBeTruthy();
    expect(row.title).toBeTruthy();
    expect(row.agency).toBeTruthy();
    expect(row.county).toBeTruthy();
    expect(row.sourceUrl).toBeTruthy();
    expect(row.stateCode).toBeTruthy();
    expect(!row.dueDateISO || row.dueDateISO >= asOf).toBe(true);
  }
}

describe("homepage sample bids", () => {
  it("stores only listing IDs in the hand-maintained homepage sample file", () => {
    const src = readFileSync(join(process.cwd(), "src/data/homepage-samples.ts"), "utf8");
    expect(HOMEPAGE_SAMPLE_IDS).toHaveLength(3);
    for (const id of HOMEPAGE_SAMPLE_IDS) expect(src).toContain(id);
    expect(src).not.toMatch(/Holden Street|City of Raleigh|dueDate|sourceUrl|PublicRow/);
  });

  it("resolves each configured ID from published state data when that listing is present and active", () => {
    const published = publishedById();
    const sample = getHomepageSample();
    expectCompleteActiveRows(sample.rows, BUILD_DATE_ISO);

    for (const id of HOMEPAGE_SAMPLE_IDS) {
      const hit = published.get(id);
      const shown = sample.rows.find((row) => row.id === id);
      if (hit && isActiveDue(hit.row[4], BUILD_DATE_ISO) && hit.row[0] && hit.row[1] && hit.row[5]) {
        expect(shown, id).toBeTruthy();
        expect(shown?.title).toBe(hit.row[0]);
        expect(shown?.agency).toBe(hit.row[1]);
        expect(shown?.sourceUrl).toBe(hit.row[5]);
        expect(shown?.stateCode).toBe(hit.stateCode);
      } else {
        expect(shown, id).toBeUndefined();
      }
    }
  });

  it("falls back to a different-state active bid when a configured ID is missing", () => {
    const live = listingsFromLoadedStates();
    const presentActive = HOMEPAGE_SAMPLE_IDS.filter((id) => {
      const hit = live.find((row) => row.id === id);
      return Boolean(hit && isActiveDue(hit.row[4], BUILD_DATE_ISO));
    });
    const missingId = presentActive[0] ?? HOMEPAGE_SAMPLE_IDS[0]!;
    const remainingStates = new Set(
      live
        .filter((row) => HOMEPAGE_SAMPLE_IDS.includes(row.id) && row.id !== missingId)
        .filter((row) => isActiveDue(row.row[4], BUILD_DATE_ISO))
        .map((row) => row.stateSlug),
    );
    const rows = resolveHomepageSamples(live.filter((row) => row.id !== missingId));
    expect(rows.map((row) => row.id)).not.toContain(missingId);
    expectCompleteActiveRows(rows, BUILD_DATE_ISO);

    const fallback = rows.find((row) => !HOMEPAGE_SAMPLE_IDS.includes(row.id));
    if (live.some((row) => isActiveDue(row.row[4], BUILD_DATE_ISO) && !remainingStates.has(row.stateSlug) && row.id !== missingId)) {
      expect(fallback).toBeTruthy();
      const fallbackListing = live.find((row) => row.id === fallback!.id);
      expect(fallbackListing).toBeTruthy();
      expect(remainingStates.has(fallbackListing!.stateSlug)).toBe(false);
      if (live.some((row) => isActiveDue(row.row[4], BUILD_DATE_ISO) && !remainingStates.has(row.stateSlug) && PREFERRED_TRADES.has(row.row[3]) && row.id !== missingId && !HOMEPAGE_SAMPLE_IDS.includes(row.id))) {
        expect(PREFERRED_TRADES.has(fallback!.trade)).toBe(true);
      }
    }
  });

  it("treats a past-due configured ID as closed and falls back to a different-state active bid", () => {
    const live = listingsFromLoadedStates();
    const targetId = HOMEPAGE_SAMPLE_IDS.find((id) => live.some((row) => row.id === id)) ?? HOMEPAGE_SAMPLE_IDS[0]!;
    const closedDue = dayBefore(BUILD_DATE_ISO);
    const listings = live.map((row) =>
      row.id === targetId
        ? { ...row, row: [row.row[0], row.row[1], row.row[2], row.row[3], closedDue, row.row[5], row.row[6]] as PublicRow }
        : row,
    );
    const rows = resolveHomepageSamples(listings, BUILD_DATE_ISO);
    expect(rows.map((row) => row.id)).not.toContain(targetId);
    expectCompleteActiveRows(rows, BUILD_DATE_ISO);

    const remainingStates = new Set(
      listings
        .filter((row) => HOMEPAGE_SAMPLE_IDS.includes(row.id) && row.id !== targetId)
        .filter((row) => isActiveDue(row.row[4], BUILD_DATE_ISO))
        .map((row) => row.stateSlug),
    );
    const fallback = rows.find((row) => !HOMEPAGE_SAMPLE_IDS.includes(row.id));
    if (fallback) {
      const fallbackListing = listings.find((row) => row.id === fallback.id);
      expect(fallbackListing).toBeTruthy();
      expect(remainingStates.has(fallbackListing!.stateSlug)).toBe(false);
    }
  });

  it("renders no broken rows when nothing active is available", () => {
    expect(resolveHomepageSamples([])).toEqual([]);
    expect(
      resolveHomepageSamples([
        listing("closed-a", "texas", "TX", "roofing", dayBefore(BUILD_DATE_ISO)),
        listing("closed-b", "georgia", "GA", "sitework-heavy-civil", dayBefore(BUILD_DATE_ISO)),
      ]),
    ).toEqual([]);

    const oneActive = resolveHomepageSamples([
      listing("open-1", "texas", "TX", "sitework-heavy-civil", "2099-01-01"),
      listing("closed-c", "georgia", "GA", "commercial-general-contracting", dayBefore(BUILD_DATE_ISO)),
    ]);
    expect(oneActive).toHaveLength(1);
    expectCompleteActiveRows(oneActive, BUILD_DATE_ISO);
    expect(oneActive[0]?.id).toBe("open-1");
  });

  it("keeps ltb.ts on generated content only, including a simulated fresh publish", () => {
    const src = readFileSync(join(process.cwd(), "src/data/ltb.ts"), "utf8");
    expect(src).toContain("// BEGIN PUBLIC PAGE INDEX (generated)");
    expect(src).toContain("// END PUBLIC PAGE INDEX");
    expect(src).not.toContain("HOME_SAMPLE_BIDS");
    expect(src).not.toContain("stateCode");
    for (const id of HOMEPAGE_SAMPLE_IDS) expect(src).not.toContain(id);

    const simulatedFresh = src
      .replace(/export const HOME_SAMPLE_BIDS[\s\S]*?\n\];\n*/g, "")
      .replace(/\/\*\*[\s\S]*?National homepage samples[\s\S]*?\*\/\n*/g, "");
    expect(simulatedFresh).not.toContain("HOME_SAMPLE_BIDS");
    expect(simulatedFresh).toBe(src);

    const helpers = readFileSync(join(process.cwd(), "src/data/helpers.ts"), "utf8");
    expect(helpers).toContain("HOMEPAGE_SAMPLE_IDS");
    expect(helpers).not.toContain("HOME_SAMPLE_BIDS");
    expect(getHomepageSample().rows.length).toBeGreaterThan(0);
  });

  it("lets the production build succeed from generated ltb.ts plus live ID lookup", () => {
    const indexHtml = join(process.cwd(), ".output/public/index.html");
    const html = readFileSync(indexHtml, "utf8");
    expect(html).toContain("A look at three recent bids");
    const sample = getHomepageSample();
    expectCompleteActiveRows(sample.rows, BUILD_DATE_ISO);
    for (const row of sample.rows) {
      expect(html).toContain(row.title);
      expect(html).toContain(row.agency);
      expect(html).toContain(formatHomepageLocation(row.county, row.stateCode));
    }
    expect(html).not.toMatch(/<tr>\s*<td class="bid-agency"><\/td>/);
  });

  it("keeps the homepage loader on helpers ID lookup", () => {
    const src = readFileSync(join(process.cwd(), "src/routes/index.tsx"), "utf8");
    expect(src).toContain("loadHomepageSample()");
    expect(src).toContain("A look at three recent bids");
    expect(src).not.toContain("stateData");
    expect(src).not.toContain("data/states/");
    expect(src).not.toContain("HOME_SAMPLE_BIDS");
  });
});
