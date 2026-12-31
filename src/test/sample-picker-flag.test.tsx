/** @vitest-environment jsdom */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { SITE } from "@/config/site";
import { prerenderPaths, SAMPLE_PREFERENCES_PATH } from "@/data/prerenderPages";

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
}));

import { SAMPLE_DETAILS, SAMPLE_DETAILS_TRADE_PICKER, SampleBand } from "@/components/site/ui";
import { SamplePreferencesForm } from "@/components/site/SamplePreferencesForm";

const PREVIEW_EMAIL = "preview@example.com";

function postedBody(fetchMock: ReturnType<typeof vi.fn>) {
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error("expected a consent POST");
  const init = call[1] as RequestInit | undefined;
  if (!init || !(init.body instanceof URLSearchParams)) throw new Error("expected consent POST");
  return init.body;
}

afterEach(() => {
  cleanup();
  SITE.sampleTradePicker = false;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState({}, "", "/");
});

beforeEach(() => {
  SITE.sampleTradePicker = false;
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.reject(new Error("live consent endpoint must not be called"))),
  );
});

describe("SAMPLE_TRADE_PICKER flag off", () => {
  it("defaults off and keeps the preferences path out of the explicit prerender list", () => {
    expect(SITE.sampleTradePicker).toBe(false);
    expect(prerenderPaths()).not.toContain(SAMPLE_PREFERENCES_PATH);
  });

  it("does not write a sample-prefs row while the flag is off", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    const { submitConsentLog } = await import("@/config/site");
    const sent = submitConsentLog({
      email: PREVIEW_EMAIL,
      marketingChecked: false,
      checkboxText: "",
      textVersion: "",
      formName: "sample-prefs",
      pageUrl: "https://localtradebids.com/sample-preferences/",
      state: "FL",
      county: "any",
      trades: "all",
    });
    expect(sent).toBeUndefined();
    expect(fetchMock).not.toHaveBeenCalled();
    render(<SamplePreferencesForm />);
    expect(screen.queryByRole("button", { name: "Update preferences" })).toBeNull();
  });

  it("keeps the current all-eight-trades sample line while the flag is off", () => {
    render(<SampleBand />);
    expect(screen.getByText(SAMPLE_DETAILS)).toBeTruthy();
    expect(screen.queryByText(SAMPLE_DETAILS_TRADE_PICKER)).toBeNull();
    expect(SAMPLE_DETAILS).toContain("across all eight trades");
  });

  it("hides trade and county pickers and still posts any/all", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand defaultState="FL" defaultCounty="palm-beach" defaultTrade="roofing" />);
    expect(screen.queryByRole("checkbox", { name: "All trades" })).toBeNull();
    expect(screen.queryByLabelText("County")).toBeNull();
    expect(screen.queryByRole("checkbox", { name: "Sitework & Heavy Civil" })).toBeNull();
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: PREVIEW_EMAIL } });
    fireEvent.click(screen.getByRole("button", { name: "Send me the sample" }));
    await screen.findByRole("status");
    const body = postedBody(fetchMock);
    expect(body.get(SITE.consentLogEntries.county)).toBe("any");
    expect(body.get(SITE.consentLogEntries.trades)).toBe("all");
    expect(body.get(SITE.consentLogEntries.formName)).toBe("sample-band");
  });
});

describe("SAMPLE_TRADE_PICKER flag on", () => {
  beforeEach(() => {
    SITE.sampleTradePicker = true;
  });

  it("shows the trade-picker sample line only while the flag is on", () => {
    render(<SampleBand />);
    expect(screen.getByText(SAMPLE_DETAILS_TRADE_PICKER)).toBeTruthy();
    expect(screen.queryByText(SAMPLE_DETAILS)).toBeNull();
    expect(SAMPLE_DETAILS_TRADE_PICKER).toContain(
      "Your free weekly sample lets you pick your trade, and you can choose a county if you'd like your sample to match that area.",
    );
    expect(SAMPLE_DETAILS_TRADE_PICKER).toContain("Only bids from sources we've cleared");
    expect(SAMPLE_DETAILS_TRADE_PICKER).not.toContain("across all eight trades");
  });

  it("requires a trade, defaults county to Whole state, and posts chosen slugs", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand defaultState="FL" />);
    expect((screen.getByLabelText("County") as HTMLSelectElement).value).toBe("");
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: PREVIEW_EMAIL } });
    fireEvent.click(screen.getByRole("button", { name: "Send me the sample" }));
    expect(screen.getByRole("alert").textContent).toBe("Please pick at least one trade, or All trades.");
    expect(fetchMock).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("checkbox", { name: "Sitework & Heavy Civil" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Roofing" }));
    fireEvent.change(screen.getByLabelText("County"), { target: { value: "volusia" } });
    fireEvent.click(screen.getByRole("button", { name: "Send me the sample" }));
    await screen.findByRole("status");
    const body = postedBody(fetchMock);
    expect(body.get(SITE.consentLogEntries.county)).toBe("volusia");
    expect(body.get(SITE.consentLogEntries.trades)).toBe("sitework-heavy-civil,roofing");
    expect(body.get(SITE.consentLogEntries.schema)).toBe("v2");
  });

  it("pre-fills county and trade from page defaults and query params", () => {
    window.history.replaceState({}, "", "/?state=FL&county=broward&trade=electrical,painting");
    render(<SampleBand defaultState="FL" defaultCounty="palm-beach" defaultTrade="roofing" />);
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("FL");
    expect((screen.getByLabelText("County") as HTMLSelectElement).value).toBe("broward");
    expect((screen.getByRole("checkbox", { name: "Electrical" }) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole("checkbox", { name: "Painting" }) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole("checkbox", { name: "Roofing" }) as HTMLInputElement).checked).toBe(false);
  });

  it("resets county when the state changes", () => {
    render(<SampleBand defaultState="FL" defaultCounty="palm-beach" />);
    expect((screen.getByLabelText("County") as HTMLSelectElement).value).toBe("palm-beach");
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "GA" } });
    expect((screen.getByLabelText("County") as HTMLSelectElement).value).toBe("");
    expect(screen.getByRole("option", { name: "Whole state" })).toBeTruthy();
  });

  it("posts sample-prefs with no marketing checkbox and does not call it a signup", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SamplePreferencesForm />);
    expect(screen.getByRole("heading", { name: "Update sample preferences" })).toBeTruthy();
    expect(screen.getByText(/does not start a new signup/)).toBeTruthy();
    expect(screen.queryByRole("checkbox", { name: /occasional news/i })).toBeNull();
    expect(screen.queryByText(/You're signed up/)).toBeNull();
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: PREVIEW_EMAIL } });
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "FL" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "All trades" }));
    fireEvent.click(screen.getByRole("button", { name: "Update preferences" }));
    const panel = await screen.findByRole("status");
    expect(panel.textContent).toContain("does not start a new signup");
    expect(panel.textContent).not.toContain("You're signed up");
    const body = postedBody(fetchMock);
    expect(body.get(SITE.consentLogEntries.formName)).toBe("sample-prefs");
    expect(body.get(SITE.consentLogEntries.trades)).toBe("all");
    expect(body.get(SITE.consentLogEntries.county)).toBe("any");
    expect(body.get(SITE.consentLogEntries.marketingOptIn)).toBe("unchecked");
    expect(body.get(SITE.consentLogEntries.checkboxText)).toBe("");
  });
});
