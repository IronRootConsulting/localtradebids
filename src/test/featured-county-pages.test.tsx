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

afterEach(() => {
  cleanup();
  SITE.sampleTradePicker = false;
});

describe("five Florida county pages", () => {
  it("keeps Ignatius slots marked and unused until filled, with fallbacks inside SEO limits", () => {
    for (const slug of FEATURED_FLORIDA_COUNTY_SLUGS) {
      const copy = FEATURED_FLORIDA_COUNTY_COPY[slug];
      expect(copy.title).toBe(`{{IGNATIUS_COPY: ${slug} title}}`);
      expect(copy.meta).toBe(`{{IGNATIUS_COPY: ${slug} meta}}`);
      expect(copy.intro).toBe(`{{IGNATIUS_COPY: ${slug} intro}}`);
      const name = slug
        .split("-")
        .map((part) => part[0]!.toUpperCase() + part.slice(1))
        .join(" ")
        .replace("Miami Dade", "Miami-Dade")
        .replace("Palm Beach", "Palm Beach");
      const title = featuredCountyTitle(name === "Miami-Dade" ? "Miami-Dade" : name, slug);
      const meta = featuredCountyMeta(name === "Miami-Dade" ? "Miami-Dade" : name, slug, false);
      expect(title.length).toBeLessThanOrEqual(TITLE_MAX);
      expect(meta.length).toBeLessThanOrEqual(META_MAX);
      expect(title).not.toContain("IGNATIUS_COPY");
      expect(meta).not.toContain("IGNATIUS_COPY");
      expect(title).toBe(countyTitle(name === "Miami-Dade" ? "Miami-Dade" : name));
    }
  });

  it("changes titles only through the featured helper, leaving other counties on countyTitle", () => {
    const hillsborough = loadCountyPage("florida", "hillsborough");
    const orange = loadCountyPage("florida", "orange");
    const hillsHead = countyPageHead(hillsborough, "florida");
    const orangeHead = countyPageHead(orange, "florida");
    const hillsTitle = hillsHead.meta.find((m) => "title" in m && m.title)?.title;
    const orangeTitle = orangeHead.meta.find((m) => "title" in m && m.title)?.title;
    expect(hillsTitle).toBe(countyTitle("Hillsborough"));
    expect(orangeTitle).toBe(countyTitle("Orange"));
    expect(orangeHead.meta.find((m) => "name" in m && m.name === "description")?.content).toBe(
      countyMeta("Orange", orange.sample.statewideCount > 0),
    );
  });

  it("adds trade blocks and nearby links on Palm Beach and leaves Orange unchanged", () => {
    const palm = loadCountyPage("florida", "palm-beach");
    render(<CountyIndexPage state={palm.state} county={palm.county} sample={palm.sample} />);
    expect(screen.queryByText(/IGNATIUS_COPY/)).toBeNull();
    expect(screen.getByRole("heading", { name: "Sitework & Heavy Civil bids" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Commercial General Contracting bids" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Sitework & Heavy Civil bids across Florida" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Government bids in Broward County" })).toBeTruthy();
    const showBids = screen.getByText("Show bids for:");
    const tradeList = showBids.nextElementSibling;
    const tradeHrefs = [...(tradeList?.querySelectorAll("a") ?? [])].map((a) => a.textContent ?? "");
    expect(tradeHrefs[0]).toMatch(/Sitework/);
    expect(tradeHrefs[1]).toMatch(/Commercial GC/);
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

  it("does not put static bid counts or Ignatius placeholders in county page source output helpers", () => {
    const src = readFileSync(join(process.cwd(), "src/data/floridaCountySeo.ts"), "utf8");
    expect(src).toContain("{{IGNATIUS_COPY: palm-beach intro}}");
    expect(src).not.toMatch(/\b\d+ open\b/);
    const listing = readFileSync(join(process.cwd(), "src/components/site/listingPages.tsx"), "utf8");
    expect(listing).toContain("isFeaturedFloridaCounty");
    expect(listing).not.toContain("IGNATIUS_COPY");
  });
});
