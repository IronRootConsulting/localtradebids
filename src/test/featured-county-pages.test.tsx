/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
    className,
  }: {
    to: string;
    params?: Record<string, string>;
    children: React.ReactNode;
    className?: string;
  }) => {
    let href = typeof to === "string" ? to : "/";
    if (params) {
      href = href
        .replace("$state", params["state"] ?? "")
        .replace("$county", params["county"] ?? "")
        .replace("$trade", params["trade"] ?? "");
    }
    if (!href.endsWith("/") && href !== "/") href += "/";
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  },
}));

import {
  CountyIndexPage,
  countyPageHead,
  loadCountyPage,
} from "@/components/site/listingPages";
import {
  FEATURED_FLORIDA_COUNTY_COPY,
  FEATURED_FLORIDA_COUNTY_SLUGS,
  featuredCountyMeta,
  featuredCountyTitle,
} from "@/data/floridaCountySeo";
import { countyMeta, countyTitle, META_MAX, TITLE_MAX } from "@/lib/seo";
import { SITE } from "@/config/site";
import { SAMPLE_DETAILS, SAMPLE_DETAILS_TRADE_PICKER } from "@/components/site/ui";

afterEach(() => {
  cleanup();
  SITE.sampleTradePicker = false;
});

const COUNTY_NAMES: Record<(typeof FEATURED_FLORIDA_COUNTY_SLUGS)[number], string> = {
  "palm-beach": "Palm Beach",
  "miami-dade": "Miami-Dade",
  hillsborough: "Hillsborough",
  broward: "Broward",
  volusia: "Volusia",
};

describe("five Florida county pages", () => {
  it("uses the approved titles, meta, and intros, all inside the SEO limits", () => {
    for (const slug of FEATURED_FLORIDA_COUNTY_SLUGS) {
      const copy = FEATURED_FLORIDA_COUNTY_COPY[slug];
      const name = COUNTY_NAMES[slug];
      expect(copy.title.length).toBeLessThanOrEqual(TITLE_MAX);
      expect(copy.meta.length).toBeLessThanOrEqual(META_MAX);
      expect(featuredCountyTitle(name, slug)).toBe(copy.title);
      expect(featuredCountyMeta(name, slug, false)).toBe(copy.meta);
      expect(copy.intro.split(/\s+/).length).toBeGreaterThanOrEqual(60);
      expect(copy.intro.split(/\s+/).length).toBeLessThanOrEqual(120);
    }
    expect(FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].title).toBe(
      "Palm Beach County, FL Construction Bids | LocalTradeBids",
    );
  });

  it("changes titles only through the featured helper, leaving other counties on countyTitle", () => {
    const hillsborough = loadCountyPage("florida", "hillsborough");
    const orange = loadCountyPage("florida", "orange");
    const hillsHead = countyPageHead(hillsborough, "florida");
    const orangeHead = countyPageHead(orange, "florida");
    const hillsTitle = hillsHead.meta.find((m) => "title" in m && m.title)?.title;
    const orangeTitle = orangeHead.meta.find((m) => "title" in m && m.title)?.title;
    expect(hillsTitle).toBe(FEATURED_FLORIDA_COUNTY_COPY.hillsborough.title);
    expect(orangeTitle).toBe(countyTitle("Orange"));
    expect(orangeHead.meta.find((m) => "name" in m && m.name === "description")?.content).toBe(
      countyMeta("Orange", orange.sample.statewideCount > 0),
    );
  });

  it("renders approved county copy and keeps the current sample heading while the flag is off", () => {
    const palm = loadCountyPage("florida", "palm-beach");
    render(<CountyIndexPage state={palm.state} county={palm.county} sample={palm.sample} />);
    expect(screen.getByText(FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].intro)).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].siteworkHeading }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].gcHeading }),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "Sitework & Heavy Civil bids across Florida" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Government bids in Broward County" })).toBeTruthy();
    const showBids = screen.getByText("Show bids for:");
    const tradeList = showBids.nextElementSibling;
    const tradeHrefs = [...(tradeList?.querySelectorAll("a") ?? [])].map((a) => a.textContent ?? "");
    expect(tradeHrefs[0]).toMatch(/Sitework/);
    expect(tradeHrefs[1]).toMatch(/Commercial GC/);
    expect(screen.getByRole("heading", { name: "See it before you pay" })).toBeTruthy();
    expect(screen.getByText(SAMPLE_DETAILS)).toBeTruthy();
    expect(screen.queryByText(SAMPLE_DETAILS_TRADE_PICKER)).toBeNull();
    expect(screen.queryByText(FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].sampleHeading)).toBeNull();
    const sample = screen.getByRole("heading", { name: "See it before you pay" });
    const paid = screen.getByRole("heading", { name: "Get these by email" });
    expect(sample.compareDocumentPosition(paid) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    cleanup();

    const orange = loadCountyPage("florida", "orange");
    render(<CountyIndexPage state={orange.state} county={orange.county} sample={orange.sample} />);
    expect(screen.queryByRole("heading", { name: "Sitework & Heavy Civil bids" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "More bid pages" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Government bids in Broward County" })).toBeNull();
    const orangePaid = screen.getByRole("heading", { name: "Get these by email" });
    const orangeSample = screen.getByRole("heading", { name: "See it before you pay" });
    expect(orangePaid.compareDocumentPosition(orangeSample) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("shows the county sample heading and line only when the trade picker flag is on", () => {
    SITE.sampleTradePicker = true;
    const palm = loadCountyPage("florida", "palm-beach");
    render(<CountyIndexPage state={palm.state} county={palm.county} sample={palm.sample} />);
    expect(
      screen.getByRole("heading", { name: FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].sampleHeading }),
    ).toBeTruthy();
    expect(screen.getByText(FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].sampleLine)).toBeTruthy();
    expect(screen.getByText(SAMPLE_DETAILS_TRADE_PICKER)).toBeTruthy();
    expect(screen.queryByText(SAMPLE_DETAILS)).toBeNull();
    expect(screen.queryByRole("heading", { name: "See it before you pay" })).toBeNull();
  });

  it("does not put static bid counts in the county copy source", () => {
    const src = readFileSync(join(process.cwd(), "src/data/floridaCountySeo.ts"), "utf8");
    expect(src).toContain(FEATURED_FLORIDA_COUNTY_COPY["palm-beach"].intro);
    expect(src).not.toMatch(/\b\d+ open\b/);
    const listing = readFileSync(join(process.cwd(), "src/components/site/listingPages.tsx"), "utf8");
    expect(listing).toContain("isFeaturedFloridaCounty");
  });
});
