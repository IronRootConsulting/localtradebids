/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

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

import { PAID_THANK_YOU, ThankYouView } from "@/routes/thank-you";

afterEach(() => cleanup());

describe("thank-you from=paid", () => {
  it("shows the paid confirmation and does not display session_id", () => {
    render(
      <ThankYouView search={{ from: "paid", session_id: "cs_test_secret_session" }} />,
    );
    expect(screen.getByRole("heading", { name: "You're in" })).toBeTruthy();
    expect(screen.getByText(PAID_THANK_YOU)).toBeTruthy();
    expect(screen.queryByText(/cs_test_secret_session/)).toBeNull();
    expect(document.body.textContent).not.toContain("cs_test_secret_session");
  });

  it("keeps the sample and waitlist cases", () => {
    const { unmount } = render(<ThankYouView search={{ email: "a@b.example" }} />);
    expect(screen.getByRole("heading", { name: "You're signed up for the weekly sample" })).toBeTruthy();
    unmount();
    render(<ThankYouView search={{ from: "state", email: "a@b.example", state: "Ohio" }} />);
    expect(screen.getByRole("heading", { name: "You're on the list" })).toBeTruthy();
  });
});
