/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { pageUrlWithState } from "@/routes/coming-soon";
import { STATES } from "@/data/ltb";
import { liveListingStates } from "@/data/listingStates";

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
  };
});

import { ComingSoonView, comingSoonLiveLine } from "@/routes/coming-soon";

afterEach(() => cleanup());

describe("coming-soon state on consent log", () => {
  it("adds the state to the logged page URL", () => {
    expect(pageUrlWithState("GA", "https://localtradebids.com/coming-soon/")).toBe(
      "https://localtradebids.com/coming-soon/?state=GA",
    );
  });
  it("replaces an existing state param", () => {
    expect(pageUrlWithState("TX", "https://localtradebids.com/coming-soon/?state=GA")).toBe(
      "https://localtradebids.com/coming-soon/?state=TX",
    );
  });
});

describe("coming-soon live coverage copy", () => {
  it("states the live count while upcoming states remain", () => {
    const live = liveListingStates();
    const upcoming = STATES.filter((s) => !s.live);
    expect(live.length + upcoming.length).toBe(50);
    render(<ComingSoonView liveStates={live} upcomingStates={upcoming} />);
    expect(screen.getByText(new RegExp(`Live in ${live.length} states`))).toBeTruthy();
    expect(screen.getByRole("link", { name: "See all states" }).getAttribute("href")).toBe(
      "/states/",
    );
    if (upcoming.length > 0) {
      expect(comingSoonLiveLine(live.length, upcoming.length)).toContain(
        `live in ${live.length} states`,
      );
      expect(screen.getByLabelText("Your state")).toBeTruthy();
    }
  });

  it("shows an all-50-live message and hides the waitlist when no upcoming states remain", () => {
    const live = STATES.map((s) => ({ ...s, live: true }));
    render(<ComingSoonView liveStates={live} upcomingStates={[]} />);
    expect(screen.getAllByText(/All 50 states are now live/).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Browse states" }).getAttribute("href")).toBe(
      "/states/",
    );
    expect(screen.queryByLabelText("Your state")).toBeNull();
    expect(screen.queryByRole("button", { name: "Add me to the list" })).toBeNull();
    expect(comingSoonLiveLine(50, 0)).toBe("All 50 states are now live.");
  });
});
