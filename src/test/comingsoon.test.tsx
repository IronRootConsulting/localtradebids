/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { COMING_SOON_REDIRECT_TO } from "@/routes/coming-soon";

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
    }: {
      to: string;
      children: React.ReactNode;
      className?: string;
    }) => (
      <a href={typeof to === "string" ? to : "/"} className={className}>
        {children}
      </a>
    ),
  };
});

import { Route } from "@/routes/coming-soon";

afterEach(() => cleanup());

describe("coming-soon redirects to the states directory", () => {
  it("sends visitors to /states/", () => {
    expect(COMING_SOON_REDIRECT_TO).toBe("/states/");
    const Page = Route.options.component;
    if (!Page) throw new Error("coming-soon route is missing a component");
    render(<Page />);
    expect(screen.getByRole("link", { name: "See all states" }).getAttribute("href")).toBe(
      "/states/",
    );
    expect(screen.queryByLabelText("Your state")).toBeNull();
    expect(screen.queryByRole("button", { name: "Add me to the list" })).toBeNull();
  });

  it("uses a static meta refresh, canonical to /states/, and noindex", () => {
    const src = readFileSync(join(process.cwd(), "src/routes/coming-soon.tsx"), "utf8");
    expect(src).toContain('httpEquiv: "refresh"');
    expect(src).toContain("COMING_SOON_REDIRECT_TO");
    expect(src).toContain('pageUrl("/states")');
    expect(src).toContain("noindex: true");
    expect(src).not.toContain("coming-soon-waitlist");
  });
});
