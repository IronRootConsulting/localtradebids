/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { STATES, type PublicPage, type PublicRow } from "@/data/ltb";
import {
  countyPageKey,
  countyTradePageKey,
  getPageSample,
  pageTypeOf,
  resolveHomepageSamples,
  rowToBid,
  stateHomePageKey,
  tradePageKey,
  type PublishedListing,
} from "@/data/helpers";
import {
  countiesForStateSlug,
  isListingStateSlug,
  isLiveListingState,
  liveCoverageLabel,
  liveListingStates,
} from "@/data/listingStates";
import { prerenderPaths } from "@/data/prerenderPages";
import { registerStatePages } from "@/data/statePageCache";
import { SIGNUP_STATES, stateName } from "@/data/states";
import { formatCountyName, formatHomepageLocation } from "@/lib/countyName";
import { BidTable } from "@/components/site/ui";
import {
  CountyIndexPage,
  loadCountyPage,
  requireLiveListingState,
  StateIndexPage,
} from "@/components/site/listingPages";
import { readStateDataFile } from "./publicPages";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
    className,
  }: {
    to: string;
    params?: { state?: string; county?: string; trade?: string };
    children: React.ReactNode;
    className?: string;
  }) => {
    let href = typeof to === "string" ? to : "/";
    if (params?.state) href = href.replace("$state", params.state);
    if (params?.county) href = href.replace("$county", params.county);
    if (params?.trade) href = href.replace("$trade", params.trade);
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  },
}));

afterEach(() => {
  cleanup();
  registerStatePages("district-of-columbia", readStateDataFile("district-of-columbia").pages);
});

const DC_SLUG = "district-of-columbia";
const DC_COUNTY = countiesForStateSlug(DC_SLUG)[0]!;

const fixtureRow = (
  title: string,
  agency: string,
  county: string,
  trade: string,
  id: string,
): PublicRow => [title, agency, county, trade, "2027-06-01", `https://example.gov/bids/${id}`, id];

describe("District of Columbia listing region", () => {
  it("lists DC in STATES and listing states with the expected name, abbr, and slug", () => {
    const dc = STATES.find((s) => s.slug === DC_SLUG);
    expect(dc).toEqual({
      slug: "district-of-columbia",
      name: "District of Columbia",
      code: "DC",
      live: true,
    });
    expect(isListingStateSlug(DC_SLUG)).toBe(true);
    expect(isLiveListingState(DC_SLUG)).toBe(true);
    expect(liveListingStates().some((s) => s.code === "DC")).toBe(true);
    expect(liveCoverageLabel()).toBe("50 states + DC");
    expect(SIGNUP_STATES.find((s) => s.code === "DC")?.name).toBe("District of Columbia");
    expect(stateName("DC")).toBe("District of Columbia");
    expect(countiesForStateSlug(DC_SLUG)).toEqual([
      { slug: "district-of-columbia", name: "District of Columbia" },
    ]);
  });

  it("prerenders the DC state route and district page", () => {
    const paths = prerenderPaths();
    expect(paths).toContain("/district-of-columbia");
    expect(paths).toContain("/district-of-columbia/district-of-columbia");
    expect(paths).toContain("/district-of-columbia/trade/roofing");
  });

  it("renders the DC route with a non-negative live bid count and no County suffix", () => {
    const data = readStateDataFile(DC_SLUG);
    expect(data.state).toBe(DC_SLUG);

    const homeSample = getPageSample(stateHomePageKey(DC_SLUG), DC_SLUG);
    expect(Number.isInteger(homeSample.openCount)).toBe(true);
    expect(homeSample.openCount).toBeGreaterThanOrEqual(0);

    render(<StateIndexPage stateSlug={DC_SLUG} />);
    expect(screen.getByRole("heading", { name: "Government bids in Washington, DC" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "By district" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Washington, DC" })).toBeTruthy();
    expect(screen.queryByText(/District of Columbia County/)).toBeNull();
    expect(screen.queryByText(/Washington, DC County/)).toBeNull();
    cleanup();

    const loaded = loadCountyPage(DC_SLUG, DC_COUNTY.slug);
    expect(Number.isInteger(loaded.sample.openCount)).toBe(true);
    expect(loaded.sample.openCount).toBeGreaterThanOrEqual(0);
    render(<CountyIndexPage state={loaded.state} county={loaded.county} sample={loaded.sample} />);
    expect(
      screen.getByRole("heading", {
        name:
          loaded.sample.statewideCount > 0
            ? "Government bids for Washington, DC"
            : "Government bids in Washington, DC",
      }),
    ).toBeTruthy();

    const emptyCopy =
      "No open bids are listed for Washington, DC right now. Get the free weekly sample, or check nearby Maryland or Virginia.";
    if (loaded.sample.openCount === 0) {
      expect(screen.getByText(emptyCopy)).toBeTruthy();
      expect(screen.queryByRole("table")).toBeNull();
    } else {
      expect(screen.queryByText(emptyCopy)).toBeNull();
      expect(screen.getByRole("table")).toBeTruthy();
      expect(loaded.sample.rows.length).toBeGreaterThan(0);
      for (const row of loaded.sample.rows) {
        expect(screen.getAllByText(row.title).length).toBeGreaterThan(0);
      }
    }
    expect(screen.queryByText(/nearby county/)).toBeNull();
    expect(screen.queryByText(/District of Columbia County/)).toBeNull();
    expect(requireLiveListingState(DC_SLUG).code).toBe("DC");
  });

  it("renders the DC empty state from a fixture with zero bids", () => {
    const emptyPage: PublicPage = [0, 0, 0, [], 0, 0, 0];
    registerStatePages(DC_SLUG, {
      [stateHomePageKey(DC_SLUG)]: emptyPage,
      [countyPageKey(DC_COUNTY.slug, DC_SLUG)]: emptyPage,
    });

    expect(getPageSample(stateHomePageKey(DC_SLUG), DC_SLUG).openCount).toBe(0);
    const loaded = loadCountyPage(DC_SLUG, DC_COUNTY.slug);
    expect(loaded.sample.openCount).toBe(0);
    render(<CountyIndexPage state={loaded.state} county={loaded.county} sample={loaded.sample} />);
    expect(
      screen.getByRole("heading", {
        name: "Government bids in Washington, DC",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "No open bids are listed for Washington, DC right now. Get the free weekly sample, or check nearby Maryland or Virginia.",
      ),
    ).toBeTruthy();
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.queryByText(/nearby county/)).toBeNull();
    expect(screen.queryByText(/District of Columbia County/)).toBeNull();
    expect(screen.getAllByText("Washington, DC").length).toBeGreaterThan(0);
  });

  it("accepts a fixture DC bid row without treating DC as a county", () => {
    const roof = fixtureRow(
      "DC roof replacement",
      "District of Columbia",
      "District of Columbia",
      "roofing",
      "dc-fixture-1",
    );
    const hvac = fixtureRow(
      "DC HVAC upgrade",
      "DC Public Schools",
      "District of Columbia",
      "plumbing-hvac",
      "dc-fixture-2",
    );
    const home: PublicPage = [2, 1, 1, [roof], 0, 2, 1];
    const county: PublicPage = [2, 1, 1, [roof], 0, 2, 1];
    const roofPage: PublicPage = [1, 1, 0, [roof], 0, 1, 1];
    const pages: Record<string, PublicPage> = {
      [stateHomePageKey(DC_SLUG)]: home,
      [countyPageKey(DC_COUNTY.slug, DC_SLUG)]: county,
      [tradePageKey("roofing", DC_SLUG)]: roofPage,
      [countyTradePageKey(DC_COUNTY.slug, "roofing", DC_SLUG)]: roofPage,
      [tradePageKey("plumbing-hvac", DC_SLUG)]: [1, 1, 0, [hvac], 0, 1, 1],
      [countyTradePageKey(DC_COUNTY.slug, "plumbing-hvac", DC_SLUG)]: [1, 1, 0, [hvac], 0, 1, 1],
    };
    registerStatePages(DC_SLUG, pages);

    expect(pageTypeOf(DC_SLUG, DC_SLUG)).toBe("home");
    expect(pageTypeOf(`${DC_SLUG}/${DC_COUNTY.slug}`, DC_SLUG)).toBe("county");
    expect(pageTypeOf(`${DC_SLUG}/roofing`, DC_SLUG)).toBe("trade");
    expect(pageTypeOf(`${DC_SLUG}/${DC_COUNTY.slug}/roofing`, DC_SLUG)).toBe("county_trade");

    const bid = rowToBid(roof);
    expect(bid.county).toBe("District of Columbia");
    expect(bid.countySlug).toBe("district-of-columbia");
    expect(formatCountyName(bid.county)).toBe("Washington, DC");
    expect(formatCountyName(bid.county)).not.toBe("District of Columbia County");

    const sample = getPageSample(stateHomePageKey(DC_SLUG), DC_SLUG);
    expect(sample.openCount).toBe(2);
    expect(sample.rows.map((r) => r.id)).toEqual(["dc-fixture-1"]);
    expect(getPageSample(countyPageKey(DC_COUNTY.slug, DC_SLUG), DC_SLUG).openCount).toBe(2);

    const allowed = new Set<string>([
      stateHomePageKey(DC_SLUG),
      tradePageKey("roofing", DC_SLUG),
      tradePageKey("plumbing-hvac", DC_SLUG),
      countyPageKey(DC_COUNTY.slug, DC_SLUG),
      countyTradePageKey(DC_COUNTY.slug, "roofing", DC_SLUG),
      countyTradePageKey(DC_COUNTY.slug, "plumbing-hvac", DC_SLUG),
    ]);
    for (const key of Object.keys(pages)) {
      expect(allowed.has(key), key).toBe(true);
    }
  });

  it("can use a DC bid as a homepage sample fallback and renders Washington, DC", () => {
    const keep: PublishedListing = {
      id: "keep-tx",
      stateSlug: "texas",
      stateCode: "TX",
      row: ["Texas roof", "City of Austin", "Travis", "roofing", "2099-01-01", "https://example.test/tx", "keep-tx"],
    };
    const dc: PublishedListing = {
      id: "dc-fallback-1",
      stateSlug: "district-of-columbia",
      stateCode: "DC",
      row: [
        "DC sitework",
        "District of Columbia",
        "District of Columbia",
        "sitework-heavy-civil",
        "2099-01-01",
        "https://example.test/dc",
        "dc-fallback-1",
      ],
    };
    const rows = resolveHomepageSamples([keep, dc], "2026-12-31", ["keep-tx", "missing-a", "missing-b"]);
    const fallback = rows.find((row) => row.id === "dc-fallback-1");
    expect(fallback).toBeTruthy();
    expect(fallback?.stateCode).toBe("DC");
    expect(fallback?.county).toBe("District of Columbia");
    expect(formatHomepageLocation(fallback!.county, fallback!.stateCode)).toBe("Washington, DC");
    expect(formatHomepageLocation(fallback!.county, fallback!.stateCode)).not.toContain("County");
    expect(formatHomepageLocation(fallback!.county, fallback!.stateCode)).not.toContain("DC, DC");

    render(<BidTable bids={rows} cols="home" />);
    expect(screen.getByText("Washington, DC")).toBeTruthy();
    expect(screen.queryByText(/District of Columbia County/)).toBeNull();
    expect(screen.queryByText(/Washington, DC, DC/)).toBeNull();
    expect(screen.getByText("Travis, TX")).toBeTruthy();
  });
});
