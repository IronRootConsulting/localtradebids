/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { STATE_SUMMARIES, STATES } from "@/data/ltb";
import { countiesForStateSlug, liveListingStates } from "@/data/listingStates";
import { listingSignupSearchFromPath } from "@/lib/listingSignup";
import { STATIC_PRERENDER_PATHS } from "@/data/prerenderPages";

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({
      to,
      params,
      children,
      className,
    }: {
      to: string;
      params?: { state?: string };
      children: React.ReactNode;
      className?: string;
    }) => {
      const href = typeof to === "string" ? to.replace("$state", params?.state ?? "") : "/";
      return (
        <a href={href} className={className}>
          {children}
        </a>
      );
    },
    useRouterState: ({
      select,
    }: {
      select: (s: { location: { pathname: string } }) => string;
    }) => select({ location: { pathname: "/" } }),
  };
});

import { StatesDirectoryPage } from "@/components/site/StatesDirectory";
import { OtherLiveStatesBar } from "@/components/site/listingPages";
import { Header, Footer } from "@/components/site/Layout";

const ROOT = process.cwd();

afterEach(() => cleanup());

describe("states directory and discovery links", () => {
  it("includes /states in static prerender paths", () => {
    expect(STATIC_PRERENDER_PATHS).toContain("/states");
  });

  it("lists live states first with open-bid and county counts, then upcoming states", () => {
    render(<StatesDirectoryPage />);
    const live = liveListingStates();
    for (const state of live) {
      expect(screen.getAllByRole("link", { name: new RegExp(`^${state.name}\\b`) }).length).toBeGreaterThan(0);
      const openCount = STATE_SUMMARIES[state.slug]?.openBids ?? 0;
      const countyCount = countiesForStateSlug(state.slug).length;
      expect(
        screen.getByText(new RegExp(`${openCount} open bids? · ${countyCount} county|counties`.replace("county|counties", countyCount === 1 ? "county" : "counties"))),
      ).toBeTruthy();
    }
    expect(screen.getByRole("link", { name: "Join the waitlist" }).getAttribute("href")).toBe(
      "/coming-soon/",
    );
    const upcoming = STATES.filter((s) => !s.live);
    expect(upcoming.length).toBeGreaterThan(0);
    expect(screen.getByText(upcoming[0]!.name)).toBeTruthy();
  });

  it("puts States in the header and footer instead of a Florida-only nav link", () => {
    const layout = readFileSync(`${ROOT}/src/components/site/Layout.tsx`, "utf8");
    expect(layout).toContain('label: "States"');
    expect(layout).toContain('to: "/states/"');
    expect(layout).not.toContain('label: "Florida"');
    render(
      <>
        <Header />
        <Footer />
      </>,
    );
    expect(screen.getAllByRole("link", { name: "States" }).length).toBeGreaterThan(0);
  });

  it("lists the other live states and /states/ on a state index bar", () => {
    render(<OtherLiveStatesBar currentSlug="georgia" />);
    expect(screen.getByRole("navigation", { name: "Browse other live states" })).toBeTruthy();
    for (const state of liveListingStates().filter((s) => s.slug !== "georgia")) {
      expect(screen.getByRole("link", { name: state.name })).toBeTruthy();
    }
    expect(screen.queryByRole("link", { name: "Georgia" })).toBeNull();
    expect(screen.getByRole("link", { name: "All states" }).getAttribute("href")).toBe("/states/");
  });

  it("builds signup prefill params from listing paths", () => {
    expect(listingSignupSearchFromPath("/georgia/")).toEqual({ state: "georgia" });
    expect(listingSignupSearchFromPath("/georgia/fulton/")).toEqual({
      state: "georgia",
      county: "fulton",
    });
    expect(listingSignupSearchFromPath("/georgia/trade/roofing/")).toEqual({
      state: "georgia",
      trade: "roofing",
    });
    expect(listingSignupSearchFromPath("/georgia/fulton/roofing/")).toEqual({
      state: "georgia",
      county: "fulton",
      trade: "roofing",
    });
    expect(listingSignupSearchFromPath("/pricing/")).toBeNull();
  });

  it("links coming-soon visitors to live states and the states directory", () => {
    const src = readFileSync(`${ROOT}/src/routes/coming-soon.tsx`, "utf8");
    expect(src).toContain("liveListingStates()");
    expect(src).toContain('to="/states/"');
    expect(src).toContain('to="/$state/"');
  });
});
