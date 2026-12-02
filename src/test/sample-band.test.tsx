/** @vitest-environment jsdom */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SITE } from "@/config/site";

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

import { SAMPLE_SUCCESS, SampleBand } from "@/components/site/ui";

const LIVE_CONSENT_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSftJ3Rz2pG1KOgAlse4IF8XRLQSaZ8MjAm4jHj4tfqBMFA77Q/formResponse";

const PREVIEW_EMAIL = "preview@example.com";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.reject(new Error("live consent endpoint must not be called"))),
  );
});

function emailField() {
  return screen.getByLabelText("Work email") as HTMLInputElement;
}

function submitButton() {
  return screen.getByRole("button", { name: "Send me the sample" }) as HTMLButtonElement;
}

function typeEmail(value: string) {
  fireEvent.change(emailField(), { target: { value } });
}

function postedCall(fetchMock: ReturnType<typeof vi.fn>) {
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error("expected a consent POST");
  const url = call[0];
  const init = call[1] as RequestInit | undefined;
  if (typeof url !== "string" || !init) throw new Error("expected fetch url and init");
  if (!(init.body instanceof URLSearchParams)) throw new Error("expected URLSearchParams body");
  return { url, init, body: init.body };
}

describe("free sample confirmation", () => {
  it("keeps the live consent endpoint, entry ids, and no-cors POST", () => {
    expect(SITE.consentLogUrl).toBe(LIVE_CONSENT_URL);
    expect(SITE.consentLogEntries).toEqual({
      email: "entry.1815272170",
      marketingOptIn: "entry.539084169",
      checkboxText: "entry.1958210437",
      textVersion: "entry.1376231362",
      formName: "entry.692823903",
      pageUrl: "entry.1057969194",
      state: "entry.453038927",
      county: "entry.282808761",
      trades: "entry.929925252",
      schema: "entry.151158185",
    });
    expect(SAMPLE_SUCCESS).toBe(
      "You're signed up. Your first sample arrives Monday, around 7:30 AM ET.",
    );
  });

  it("shows the form at rest", () => {
    render(<SampleBand />);
    expect(emailField().value).toBe("");
    expect(submitButton().disabled).toBe(false);
    expect(screen.getByRole("checkbox")).toBeTruthy();
    expect(screen.getByText(/By signing up, you agree to get the free weekly sample/)).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByText(SAMPLE_SUCCESS)).toBeNull();
    expect(screen.queryByText("Please enter a valid email address.")).toBeNull();
  });

  it("keeps the form and the existing invalid line when the email has no @", () => {
    const fetchMock = vi.mocked(fetch);
    render(<SampleBand />);
    typeEmail("not-an-email");
    fireEvent.click(submitButton());
    expect(screen.getByRole("alert").textContent).toBe("Please enter a valid email address.");
    expect(emailField().value).toBe("not-an-email");
    expect(submitButton()).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByText(SAMPLE_SUCCESS)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("does not replace the form for an empty email", () => {
    const fetchMock = vi.mocked(fetch);
    render(<SampleBand />);
    fireEvent.click(submitButton());
    expect(screen.getByText("Please enter a valid email address.")).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("replaces the form after the browser finishes the no-cors POST", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand />);
    typeEmail(PREVIEW_EMAIL);
    fireEvent.click(submitButton());

    const panel = await screen.findByRole("status");
    expect(panel.textContent).toBe(`${SAMPLE_SUCCESS}Work email${PREVIEW_EMAIL}`);
    expect(screen.getByText(PREVIEW_EMAIL).className).toContain("sample-confirm-email");
    expect(screen.queryByRole("button", { name: "Send me the sample" })).toBeNull();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByRole("link", { name: "Privacy Policy" })).toBeNull();
    expect(screen.queryByText("Please enter a valid email address.")).toBeNull();
    expect(screen.getByRole("heading", { name: "See it before you pay" })).toBeTruthy();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const { url, init, body } = postedCall(fetchMock);
    expect(url).toBe(LIVE_CONSENT_URL);
    expect(init.method).toBe("POST");
    expect(init.mode).toBe("no-cors");
    expect(init.credentials).toBe("omit");
    expect(body.get(SITE.consentLogEntries.email)).toBe(PREVIEW_EMAIL);
    expect(body.get(SITE.consentLogEntries.marketingOptIn)).toBe("unchecked");
    expect(body.get(SITE.consentLogEntries.formName)).toBe("sample-band");
    expect(body.get(SITE.consentLogEntries.state)).toBe("FL");
    expect(body.get(SITE.consentLogEntries.county)).toBe("any");
    expect(body.get(SITE.consentLogEntries.trades)).toBe("all");
    expect(body.get(SITE.consentLogEntries.schema)).toBe("v2");
    expect(body.get(SITE.consentLogEntries.checkboxText)).toContain("Optional. Unsubscribe anytime.");
  });

  it("still sends the marketing checkbox when it is checked", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand />);
    typeEmail(PREVIEW_EMAIL);
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(submitButton());
    await screen.findByRole("status");
    const { body } = postedCall(fetchMock);
    expect(body.get(SITE.consentLogEntries.marketingOptIn)).toBe("checked");
  });

  it("shows the panel even when the response status is an error, because no-cors cannot be read", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 500 })));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand />);
    typeEmail(PREVIEW_EMAIL);
    fireEvent.click(submitButton());
    expect((await screen.findByRole("status")).textContent).toContain(SAMPLE_SUCCESS);
    expect(screen.queryByRole("button", { name: "Send me the sample" })).toBeNull();
  });

  it("leaves the form in place with no new message when the browser cannot finish the request", async () => {
    const fetchMock = vi.fn(() => Promise.reject(new TypeError("Failed to fetch")));
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand />);
    typeEmail(PREVIEW_EMAIL);
    fireEvent.click(submitButton());
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(submitButton().disabled).toBe(false);
    });
    expect(emailField().value).toBe(PREVIEW_EMAIL);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByText(SAMPLE_SUCCESS)).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText(/couldn't|could not|failed|try again|not saved|error/i)).toBeNull();
  });

  it("keeps the form on screen until the browser finishes the request", async () => {
    let finish: (value: Response) => void = () => {};
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          finish = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<SampleBand />);
    typeEmail(PREVIEW_EMAIL);
    fireEvent.click(submitButton());
    await waitFor(() => {
      expect(submitButton().disabled).toBe(true);
    });
    expect(submitButton().textContent).toBe("Send me the sample");
    expect(screen.queryByRole("status")).toBeNull();
    finish(new Response(null, { status: 200 }));
    expect((await screen.findByRole("status")).textContent).toContain(PREVIEW_EMAIL);
    expect(screen.queryByRole("button", { name: "Send me the sample" })).toBeNull();
  });

  it("does not show the panel when the consent log is off and nothing is sent", () => {
    const prev = SITE.consentLogEnabled;
    SITE.consentLogEnabled = false;
    try {
      const fetchMock = vi.mocked(fetch);
      render(<SampleBand />);
      typeEmail(PREVIEW_EMAIL);
      fireEvent.click(submitButton());
      expect(fetchMock).not.toHaveBeenCalled();
      expect(screen.queryByRole("status")).toBeNull();
      expect(submitButton()).toBeTruthy();
    } finally {
      SITE.consentLogEnabled = prev;
    }
  });
});
