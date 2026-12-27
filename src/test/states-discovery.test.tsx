/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { STATE_SUMMARIES, STATES } from "@/data/ltb";
import { countiesForStateSlug, liveListingStates } from "@/data/listingStates";
import { listingSignupSearchFromPath } from "@/lib/listingSignup";
import { STATIC_PRERENDER_PATHS } from "@/data/prerenderPages";
import { jurisdictionUnitLabel } from "@/lib/countyName";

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
      const unitLabel = jurisdictionUnitLabel(state.slug, countyCount);
      expect(
        screen.getByText(new RegExp(`^${openCount} open bids? · ${countyCount} ${unitLabel}$`)),
      ).toBeTruthy();
    }
    const upcoming = STATES.filter((s) => !s.live);
    expect(live.length + upcoming.length).toBe(STATES.length);
    expect(STATES.length).toBeGreaterThanOrEqual(50);
    if (upcoming.length > 0) {
      expect(screen.getByRole("link", { name: "Join the waitlist" }).getAttribute("href")).toBe(
        "/coming-soon/",
      );
      expect(screen.getByText(upcoming[0]!.name)).toBeTruthy();
    } else {
      expect(screen.queryByRole("heading", { name: "Coming soon" })).toBeNull();
    }
  }, 20000);

  it("filters live states by name or abbreviation and can show only states with open bids", () => {
    render(<StatesDirectoryPage />);
    fireEvent.change(screen.getByLabelText("Find a state"), { target: { value: "LA" } });
    expect(screen.getByRole("link", { name: /^Louisiana\b/ })).toBeTruthy();
    expect(screen.queryByRole("link", { name: /^Florida\b/ })).toBeNull();
    fireEvent.change(screen.getByLabelText("Find a state"), { target: { value: "" } });
    fireEvent.click(screen.getByLabelText("Only states with open bids"));
    for (const state of liveListingStates()) {
      const openCount = STATE_SUMMARIES[state.slug]?.openBids ?? 0;
      const link = screen.queryByRole("link", { name: new RegExp(`^${state.name}\\b`) });
      if (openCount > 0) expect(link).toBeTruthy();
      else expect(link).toBeNull();
    }
  }, 20000);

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
    if (STATES.some((s) => !s.live)) {
      expect(screen.getByRole("link", { name: "Other states" }).getAttribute("href")).toBe(
        "/coming-soon/",
      );
    } else {
      expect(screen.queryByRole("link", { name: "Other states" })).toBeNull();
    }
  });

  it("lists the other live states and /states/ on a state index bar", () => {
    render(<OtherLiveStatesBar currentSlug="georgia" />);
    expect(screen.getByRole("navigation", { name: "Browse other live states" })).toBeTruthy();
    for (const state of liveListingStates().filter((s) => s.slug !== "georgia")) {
      expect(screen.getByRole("link", { name: state.name })).toBeTruthy();
    }
    expect(screen.queryByRole("link", { name: "Georgia" })).toBeNull();
    expect(screen.getByRole("link", { name: "All states →" }).getAttribute("href")).toBe("/states/");
    expect(screen.getByText(/Browse other live states \(\d+\)/)).toBeTruthy();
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
