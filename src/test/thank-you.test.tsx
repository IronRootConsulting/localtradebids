/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { PLAN_COPY } from "@/config/planCopy";
import { PAID_SUMMARY_KEY, savePaidSummary } from "@/lib/paidSummary";

vi.mock("@tanstack/react-router", () => ({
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
  createFileRoute: () => (opts: unknown) => opts,
}));

import { ThankYouView } from "@/routes/thank-you";

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

describe("thank-you from=paid", () => {
  it("renders the saved summary and then deletes the sessionStorage key", async () => {
    savePaidSummary({
      planName: "Local Area",
      price: 29,
      area: "Collier County, FL (plus bordering counties)",
      trades: "Roofing",
      email: "jane@doeroofing.com",
    });
    render(<ThankYouView search={{ from: "paid", session_id: "cs_test_secret_session" }} />);
    expect(
      await screen.findByRole("heading", {
        name: PLAN_COPY.paidThankYou.headline,
      }),
    ).toBeTruthy();
    expect(screen.getByText(/Local Area, \$29\/mo/)).toBeTruthy();
    expect(screen.getByText(/Collier County, FL \(plus bordering counties\)/)).toBeTruthy();
    expect(screen.getByText(/Roofing/)).toBeTruthy();
    expect(screen.getByText(/jane@doeroofing.com/)).toBeTruthy();
    expect(screen.queryByText(/cs_test_secret_session/)).toBeNull();
    expect(document.body.textContent).not.toContain("cs_test_secret_session");
    expect(screen.getByText(/bids@send\.localtradebids\.com/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "support@localtradebids.com" })).toBeTruthy();
    expect(document.body.textContent).not.toContain("A real person reads every message.");
    expect(document.body.textContent).not.toContain(
      "When Monday is a federal holiday, it comes Tuesday instead.",
    );
    expect(sessionStorage.getItem(PAID_SUMMARY_KEY)).toBeNull();
  });

  it("uses the copy fallbacks when the summary is missing or malformed", async () => {
    sessionStorage.setItem(PAID_SUMMARY_KEY, "{not-json");
    render(<ThankYouView search={{ from: "paid" }} />);
    expect(await screen.findByText(PLAN_COPY.paidThankYou.planFallback)).toBeTruthy();
    expect(screen.getByText(PLAN_COPY.paidThankYou.areaFallback)).toBeTruthy();
    expect(screen.getByText(PLAN_COPY.paidThankYou.tradesFallback)).toBeTruthy();
    expect(screen.getByText(new RegExp(PLAN_COPY.paidThankYou.emailFallback))).toBeTruthy();
    expect(sessionStorage.getItem(PAID_SUMMARY_KEY)).toBeNull();
  });

  it("keeps the sample and waitlist cases", () => {
    const { unmount } = render(<ThankYouView search={{ email: "a@b.example" }} />);
    expect(screen.getByRole("heading", { name: "You're signed up for the weekly sample" })).toBeTruthy();
    unmount();
    render(<ThankYouView search={{ from: "state", email: "a@b.example", state: "Ohio" }} />);
    expect(screen.getByRole("heading", { name: "You're on the list" })).toBeTruthy();
  });
});
