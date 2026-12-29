/** @vitest-environment jsdom */
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { HOME_HERO_CTA_LABEL, HomeHeroCta } from "@/components/site/HomeHeroCta";
import { PLAN_COPY } from "@/config/planCopy";

afterEach(() => cleanup());

describe("home hero CTA", () => {
  it("renders Get the free sample and See plans", () => {
    expect(HOME_HERO_CTA_LABEL).toBe("See plans");
    render(<HomeHeroCta />);
    const sample = screen.getByRole("link", { name: PLAN_COPY.heroSampleCta });
    const plans = screen.getByRole("link", { name: PLAN_COPY.heroPlansCta });
    expect(sample.getAttribute("href")).toBe("#sample-band");
    expect(plans.getAttribute("href")).toBe("/pricing/");
  });
});
