/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { SIGNUP_COPY } from "@/data/signupCopy";
import type { Picks } from "@/lib/submitPicks";
import { clearCountyAdjacencyCache } from "@/lib/adjacency";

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

import { PreferencesForm } from "@/components/site/PreferencesForm";

afterEach(() => {
  cleanup();
  clearCountyAdjacencyCache();
  vi.unstubAllGlobals();
});

function inputValue(label: string | RegExp) {
  return (screen.getByLabelText(label) as HTMLInputElement).value;
}

function isChecked(locator: HTMLElement) {
  return (locator as HTMLInputElement).checked;
}

describe("PR-01 Select all eight trades (Ignatius v2.1, Andrew 8:09 AM ET Nov 18)", () => {
  it("shows the exact label, unchecked by default, with Fire & Life Safety last", () => {
    render(<PreferencesForm />);
    const all = screen.getByRole("checkbox", { name: "Select all eight trades" });
    expect(isChecked(all)).toBe(false);
    const fls = screen.getByRole("checkbox", { name: "Fire & Life Safety" });
    expect(isChecked(fls)).toBe(false);
    const names = screen
      .getAllByRole("checkbox")
      .filter((el) => (el as HTMLInputElement).name === "trades")
      .map((el) => (el as HTMLInputElement).value);
    expect(names).toHaveLength(8);
    expect(names.at(-1)).toBe("fire-life-safety");
    expect(names.at(-2)).toBe("painting");
  });
  it("a seven-trade resume prefill leaves Fire & Life Safety and select-all unchecked", () => {
    render(
      <PreferencesForm
        initialSearch={{
          plan: "statewide",
          trades:
            "roofing,electrical,plumbing-hvac,sitework-heavy-civil,commercial-general-contracting,landscaping,painting",
        }}
      />,
    );
    expect(isChecked(screen.getByRole("checkbox", { name: "Painting" }))).toBe(true);
    expect(isChecked(screen.getByRole("checkbox", { name: "Fire & Life Safety" }))).toBe(false);
    expect(isChecked(screen.getByRole("checkbox", { name: "Select all eight trades" }))).toBe(false);
  });
});

describe("PreferencesForm resume prefill", () => {
  it("preselects Statewide when the URL has no plan or an invalid plan", () => {
    const { unmount } = render(<PreferencesForm />);
    expect(isChecked(screen.getByRole("radio", { name: "Statewide, all counties in one state, $69/mo" }))).toBe(true);
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("");
    expect(screen.queryByLabelText("Home county")).toBeNull();
    expect(screen.queryByText("Counties")).toBeNull();
    unmount();

    render(<PreferencesForm initialSearch={{ plan: "national", trades: "roofing" }} />);
    expect(isChecked(screen.getByRole("radio", { name: "Statewide, all counties in one state, $69/mo" }))).toBe(true);
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("");
    expect(isChecked(screen.getByRole("checkbox", { name: "Roofing" }))).toBe(true);
    expect(isChecked(screen.getByRole("radio", { name: "Local Area, home county plus bordering counties, $29/mo" }))).toBe(false);
  });

  it("starts with no state selected on a direct signup visit", () => {
    render(<PreferencesForm />);
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("");
    expect(screen.getByRole("option", { name: "Select a state" })).toBeTruthy();
  });

  it("fills the state from a listing-page signup link", () => {
    render(<PreferencesForm initialSearch={{ state: "georgia" }} />);
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("GA");
    expect(isChecked(screen.getByRole("radio", { name: "Statewide, all counties in one state, $69/mo" }))).toBe(true);
  });

  it("preselects a full set of plan, area, and trades after hydration and ignores ?delivery=", () => {
    render(
      <PreferencesForm
        initialSearch={{
          plan: "county",
          state: "FL",
          area: "collier",
          trades: "roofing,electrical",
          delivery: "daily",
        }}
      />,
    );
    expect(isChecked(screen.getByRole("radio", { name: "Local Area, home county plus bordering counties, $29/mo" }))).toBe(true);
    expect((screen.getByLabelText("Home county") as HTMLSelectElement).value).toBe("collier");
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("FL");
    expect(isChecked(screen.getByRole("checkbox", { name: "Roofing" }))).toBe(true);
    expect(isChecked(screen.getByRole("checkbox", { name: "Electrical" }))).toBe(true);
    expect(isChecked(screen.getByRole("checkbox", { name: "Painting" }))).toBe(false);
    // Weekly-only (Andrew, Dec 8, 2026): the Email delivery field is gone.
    expect(screen.queryByText("Email delivery")).toBeNull();
    expect(document.querySelector('[name="delivery"]')).toBeNull();
  });

  it("applies a partial prefill and leaves other fields empty", () => {
    render(
      <PreferencesForm initialSearch={{ plan: "region", delivery: "weekly" }} />,
    );
    expect(
      isChecked(screen.getByRole("radio", { name: "Multi-County, up to 5 counties in one state, $49/mo" })),
    ).toBe(true);
    expect(screen.getByText("Counties")).toBeTruthy();
    expect(isChecked(screen.getByRole("checkbox", { name: "Roofing" }))).toBe(false);
    // Weekly-only (Andrew, Dec 8, 2026): the Email delivery field is gone.
    expect(screen.queryByText("Email delivery")).toBeNull();
    expect(document.querySelector('[name="delivery"]')).toBeNull();
    expect(inputValue("Name")).toBe("");
    expect(inputValue("Business name")).toBe("");
    expect(inputValue("Email")).toBe("");
  });

  it("ignores a bad area or trade value and any delivery value, and keeps the valid ones", () => {
    render(
      <PreferencesForm
        initialSearch={{
          plan: "county",
          area: "atlantis",
          trades: "roofing,wizardry,electrical",
          delivery: "monthly",
        }}
      />,
    );
    expect(isChecked(screen.getByRole("radio", { name: "Local Area, home county plus bordering counties, $29/mo" }))).toBe(true);
    expect((screen.getByLabelText("Home county") as HTMLSelectElement).value).toBe("");
    expect(isChecked(screen.getByRole("checkbox", { name: "Roofing" }))).toBe(true);
    expect(isChecked(screen.getByRole("checkbox", { name: "Electrical" }))).toBe(true);
    // Weekly-only (Andrew, Dec 8, 2026): the Email delivery field is gone.
    expect(screen.queryByText("Email delivery")).toBeNull();
    expect(document.querySelector('[name="delivery"]')).toBeNull();
  });

  it("pre-selects listing-page state, county, and trade from ?state=&county=&trade=", () => {
    render(
      <PreferencesForm
        initialSearch={{
          state: "georgia",
          county: "fulton",
          trade: "roofing",
        }}
      />,
    );
    expect((screen.getByLabelText("State") as HTMLSelectElement).value).toBe("GA");
    expect(isChecked(screen.getByRole("radio", { name: "Local Area, home county plus bordering counties, $29/mo" }))).toBe(true);
    expect((screen.getByLabelText("Home county") as HTMLSelectElement).value).toBe("fulton");
    expect(isChecked(screen.getByRole("checkbox", { name: "Roofing" }))).toBe(true);
    expect(isChecked(screen.getByRole("checkbox", { name: "Electrical" }))).toBe(false);
  });

  it("never fills name, business, or email from the URL", () => {
    render(
      <PreferencesForm
        initialSearch={{
          plan: "statewide",
          name: "From the URL",
          business: "URL Construction",
          email: "stolen@example.com",
          trades: "painting",
        }}
      />,
    );
    expect(inputValue("Name")).toBe("");
    expect(inputValue("Business name")).toBe("");
    expect(inputValue("Email")).toBe("");
    expect(isChecked(screen.getByRole("checkbox", { name: "Painting" }))).toBe(true);
  });

  it("shows contact errors first on an empty submit and does not POST", async () => {
    const submitPicksFn = vi.fn(async () => {});
    const redirectTo = vi.fn();
    render(<PreferencesForm submitPicksFn={submitPicksFn} redirectTo={redirectTo} />);
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    const alerts = screen.getAllByRole("alert").map((el) => el.textContent);
    expect(alerts).toContain(SIGNUP_COPY.errorName);
    expect(alerts).toContain(SIGNUP_COPY.errorBusiness);
    expect(alerts).toContain(SIGNUP_COPY.errorEmail);
    expect(alerts).not.toContain(SIGNUP_COPY.errorCoverage);
    expect(alerts).toContain(SIGNUP_COPY.errorState);
    expect(alerts).toContain(SIGNUP_COPY.errorTrades);
    expect(alerts.some((t) => /daily|delivery/i.test(t ?? ""))).toBe(false);
    expect(submitPicksFn).not.toHaveBeenCalled();
    expect(redirectTo).not.toHaveBeenCalled();
    expect(document.activeElement?.id).toBe("prefs-name");
  });

  it("does not submit when contact fields are filled but no state is selected", async () => {
    const submitPicksFn = vi.fn(async () => {});
    const redirectTo = vi.fn();
    render(<PreferencesForm submitPicksFn={submitPicksFn} redirectTo={redirectTo} />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText("Business name"), { target: { value: "Doe Roofing" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "jane@doeroofing.com" } });
    fireEvent.click(screen.getByRole("checkbox", { name: "Roofing" }));
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    expect(screen.getByText(SIGNUP_COPY.errorState)).toBeTruthy();
    expect(submitPicksFn).not.toHaveBeenCalled();
    expect(redirectTo).not.toHaveBeenCalled();
  });

  it("submits v2 picks, generates a new ref, and redirects only to a Stripe Checkout URL", async () => {
    const posted: Picks[] = [];
    const redirects: string[] = [];
    const checkoutCalls: unknown[] = [];
    const generateRefFn = vi.fn(() => "ltb_newref000001");
    const setItem = vi.spyOn(window.sessionStorage, "setItem");
    render(
      <PreferencesForm
        initialSearch={{
          plan: "county",
          state: "FL",
          area: "collier",
          trades: "roofing",
          delivery: "daily",
          ref: "partner42",
          email: "url@evil.test",
        }}
        generateRefFn={generateRefFn}
        submitPicksFn={async (picks) => {
          posted.push(picks);
        }}
        startCheckoutFn={async (payload) => {
          checkoutCalls.push(payload);
          return { ok: true, url: "https://checkout.stripe.com/c/pay/cs_test_123" };
        }}
        redirectTo={(url) => redirects.push(url)}
        now={() => "2026-11-17T21:49:00.000Z"}
      />,
    );
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "  Jane Doe  " } });
    fireEvent.change(screen.getByLabelText("Business name"), { target: { value: " Doe Roofing " } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: " Jane@DoeRoofing.com " } });
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    await vi.waitFor(() => expect(posted).toHaveLength(1));
    await vi.waitFor(() => expect(redirects).toHaveLength(1));
    expect(generateRefFn).toHaveBeenCalledTimes(1);
    expect(posted[0]?.ref).toBe("ltb_newref000001");
    expect(posted[0]?.schema).toBe("v2");
    expect(posted[0]?.plan).toBe("local");
    expect(posted[0]?.state).toBe("FL");
    expect(posted[0]?.area).toBe("collier");
    expect(posted[0]?.trades).toBe("roofing");
    expect(posted[0]).not.toHaveProperty("delivery");
    expect(posted[0]?.name).toBe("Jane Doe");
    expect(posted[0]?.business).toBe("Doe Roofing");
    expect(posted[0]?.email).toBe("jane@doeroofing.com");
    expect(checkoutCalls).toHaveLength(1);
    expect(checkoutCalls[0]).toMatchObject({
      plan_key: "local",
      states: ["FL"],
      counties: ["FL:collier"],
      trades: ["roofing"],
      email: "jane@doeroofing.com",
      name: "Jane Doe",
      business: "Doe Roofing",
      client_reference_id: "ltb_newref000001",
      referrer_id: "partner42",
      referral_link_id: "partner42",
      billing_interval: "month",
    });
    expect(redirects[0]).toBe("https://checkout.stripe.com/c/pay/cs_test_123");
    expect(redirects[0]).not.toContain("buy.stripe.com");
    expect(redirects[0]).not.toContain("url@evil.test");
    expect(setItem).not.toHaveBeenCalled();
    expect(checkoutCalls[0]).not.toHaveProperty("promo_code");
    expect(checkoutCalls[0]).toHaveProperty("billing_interval", "month");
  });

  it("sends a trimmed uppercase promo code and shows a Worker error next to the field", async () => {
    const checkoutCalls: { promo_code?: string }[] = [];
    const redirects: string[] = [];
    render(
      <PreferencesForm
        initialSearch={{ plan: "local", state: "FL", area: "collier", trades: "roofing" }}
        submitPicksFn={async () => {}}
        startCheckoutFn={async (payload) => {
          checkoutCalls.push(payload);
          return {
            ok: false,
            message: "That code isn't valid. Check the code, or continue without it.",
            workerError: true,
            canContinueWithoutCode: true,
            field: "promo_code",
          };
        }}
        redirectTo={(url) => redirects.push(url)}
      />,
    );
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText("Business name"), { target: { value: "Doe Roofing" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "jane@doeroofing.com" } });
    fireEvent.change(screen.getByLabelText("Promo code"), { target: { value: "  ltb10 " } });
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    await vi.waitFor(() => expect(checkoutCalls).toHaveLength(1));
    expect(checkoutCalls[0]?.promo_code).toBe("LTB10");
    await vi.waitFor(() =>
      expect(screen.getByRole("alert").textContent).toBe(
        "That code isn't valid. Check the code, or continue without it.",
      ),
    );
    expect(screen.getByLabelText("Promo code").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("button", { name: SIGNUP_COPY.continueWithoutCode })).toBeTruthy();
    expect(redirects).toHaveLength(0);
  });

  it("clears the promo code and resubmits when Continue without code is clicked", async () => {
    const checkoutCalls: { promo_code?: string }[] = [];
    const redirects: string[] = [];
    render(
      <PreferencesForm
        initialSearch={{ plan: "local", state: "FL", area: "collier", trades: "roofing" }}
        submitPicksFn={async () => {}}
        startCheckoutFn={async (payload) => {
          checkoutCalls.push(payload);
          if (payload.promo_code) {
            return {
              ok: false,
              message: "That code isn't valid. Check the code, or continue without it.",
              workerError: true,
              canContinueWithoutCode: true,
              field: "promo_code",
            };
          }
          return { ok: true, url: "https://checkout.stripe.com/c/pay/cs_nocode" };
        }}
        redirectTo={(url) => redirects.push(url)}
      />,
    );
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText("Business name"), { target: { value: "Doe Roofing" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "jane@doeroofing.com" } });
    fireEvent.change(screen.getByLabelText("Promo code"), { target: { value: "BADCODE" } });
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    await vi.waitFor(() =>
      expect(screen.getByRole("button", { name: SIGNUP_COPY.continueWithoutCode })).toBeTruthy(),
    );
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.continueWithoutCode }));
    await vi.waitFor(() => expect(redirects).toEqual(["https://checkout.stripe.com/c/pay/cs_nocode"]));
    expect(checkoutCalls).toHaveLength(2);
    expect(checkoutCalls[1]).not.toHaveProperty("promo_code");
    expect((screen.getByLabelText("Promo code") as HTMLInputElement).value).toBe("");
  });

  it("shows a friendly error and re-enables submit after a mocked 503", async () => {
    render(
      <PreferencesForm
        initialSearch={{ plan: "local", state: "FL", area: "collier", trades: "roofing" }}
        submitPicksFn={async () => {}}
        startCheckoutFn={async () => ({
          ok: false,
          message: SIGNUP_COPY.checkoutError,
        })}
      />,
    );
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText("Business name"), { target: { value: "Doe Roofing" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "jane@doeroofing.com" } });
    fireEvent.click(screen.getByRole("button", { name: SIGNUP_COPY.submit }));
    await vi.waitFor(() => expect(screen.getByRole("alert").textContent).toBe(SIGNUP_COPY.checkoutError));
    expect((screen.getByRole("button", { name: SIGNUP_COPY.submit }) as HTMLButtonElement).disabled).toBe(
      false,
    );
  });

  it("caps Multi-County at 5 counties and Multi-State at 3 states", () => {
    const { unmount } = render(
      <PreferencesForm initialSearch={{ plan: "multi-county", state: "FL" }} />,
    );
    const boxes = screen.getAllByRole("checkbox").filter((el) => (el as HTMLInputElement).name === "counties");
    expect(boxes.length).toBeGreaterThan(5);
    for (const box of boxes.slice(0, 5)) fireEvent.click(box);
    expect(boxes.filter((el) => (el as HTMLInputElement).checked)).toHaveLength(5);
    expect((boxes[5] as HTMLInputElement).disabled).toBe(true);
    fireEvent.click(boxes[5]!);
    expect((boxes[5] as HTMLInputElement).checked).toBe(false);
    unmount();

    render(<PreferencesForm initialSearch={{ plan: "multi-state" }} />);
    const states = screen.getAllByRole("checkbox").filter((el) => (el as HTMLInputElement).name === "states");
    expect(states).toHaveLength(51);
    expect(states.some((el) => (el as HTMLInputElement).value === "DC")).toBe(true);
    fireEvent.click(states[0]!);
    fireEvent.click(states[1]!);
    fireEvent.click(states[2]!);
    expect(states.filter((el) => (el as HTMLInputElement).checked)).toHaveLength(3);
    expect((states[3] as HTMLInputElement).disabled).toBe(true);
    fireEvent.click(states[3]!);
    expect((states[3] as HTMLInputElement).checked).toBe(false);
  });

  it("shows Collier bordering counties after the state file loads", async () => {
    const fl = readFileSync("public/data/adjacency/FL.json", "utf8");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(fl, { status: 200 })),
    );
    render(
      <PreferencesForm initialSearch={{ plan: "local", state: "FL", area: "collier" }} />,
    );
    await vi.waitFor(() =>
      expect(screen.getByText(/Includes bordering counties:/).textContent).toContain("Lee County"),
    );
    expect(screen.getByText(/Includes bordering counties:/).textContent).toContain("Hendry County");
  });

  it("falls back to the plain bordering-counties line when adjacency fetch fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("offline");
      }),
    );
    render(
      <PreferencesForm initialSearch={{ plan: "local", state: "FL", area: "collier" }} />,
    );
    expect(screen.getByText(SIGNUP_COPY.localBorderNote)).toBeTruthy();
    await vi.waitFor(() => expect(screen.getByText(SIGNUP_COPY.localBorderNote)).toBeTruthy());
  });

  it("greys out states that do not connect to the current Multi-State picks", () => {
    render(<PreferencesForm initialSearch={{ plan: "multi-state" }} />);
    const georgia = screen.getByRole("checkbox", { name: "Georgia" });
    fireEvent.click(georgia);
    const california = screen.getByRole("checkbox", { name: "California" }) as HTMLInputElement;
    const florida = screen.getByRole("checkbox", { name: "Florida" }) as HTMLInputElement;
    expect(california.disabled).toBe(true);
    expect(florida.disabled).toBe(false);
    expect(california.getAttribute("aria-describedby")).toBe("states-border-hint");
    fireEvent.click(florida);
    const northCarolina = screen.getByRole("checkbox", { name: "North Carolina" }) as HTMLInputElement;
    expect(northCarolina.disabled).toBe(false);
  });
});
