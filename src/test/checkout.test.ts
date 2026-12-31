import { describe, expect, it, vi } from "vitest";
import { SITE } from "@/config/site";
import { TRADES } from "@/data/ltb";
import {
  CHECKOUT_ERROR_BAD_REQUEST,
  CHECKOUT_ERROR_GENERIC,
  CHECKOUT_ERROR_MULTI_STATE,
  buildCheckoutPayload,
  isAllowedCheckoutUrl,
  startCheckout,
} from "@/lib/checkout";

const contact = {
  email: "jane@doeroofing.com",
  name: "Jane Doe",
  business: "Doe Roofing",
  clientReferenceId: "ltb_abcdefghijkl",
};

describe("checkout payload per plan", () => {
  it("local sends one state and exactly the home county as ST:slug", () => {
    const payload = buildCheckoutPayload({
      plan: "local",
      state: "FL",
      county: "collier",
      counties: ["lee", "hendry"],
      states: ["GA"],
      trades: ["roofing"],
      ...contact,
    });
    expect(payload).toEqual({
      plan_key: "local",
      states: ["FL"],
      counties: ["FL:collier"],
      trades: ["roofing"],
      email: contact.email,
      name: contact.name,
      business: contact.business,
      client_reference_id: contact.clientReferenceId,
      billing_interval: "month",
    });
    expect(payload.counties).toHaveLength(1);
    expect(payload).not.toHaveProperty("referrer_id");
    expect(payload).not.toHaveProperty("referral_link_id");
    expect(payload).not.toHaveProperty("promo_code");
  });

  it("trims and uppercases an optional promo code and sends referral_link_id with referrer_id", () => {
    const payload = buildCheckoutPayload({
      plan: "local",
      state: "FL",
      county: "collier",
      counties: [],
      states: [],
      trades: ["roofing"],
      ...contact,
      referrerId: "partner42",
      promoCode: "  ltb10  ",
    });
    expect(payload.promo_code).toBe("LTB10");
    expect(payload.referrer_id).toBe("partner42");
    expect(payload.referral_link_id).toBe("partner42");
    expect(payload.billing_interval).toBe("month");
  });

  it("multi-county sends 1-5 ST:slug counties in one state", () => {
    const payload = buildCheckoutPayload({
      plan: "multi-county",
      state: "GA",
      county: "",
      counties: ["fulton", "dekalb"],
      states: [],
      trades: ["electrical", "painting"],
      ...contact,
      referrerId: "partner42",
    });
    expect(payload.states).toEqual(["GA"]);
    expect(payload.counties).toEqual(["GA:fulton", "GA:dekalb"]);
    expect(payload.referrer_id).toBe("partner42");
    expect(payload.referral_link_id).toBe("partner42");
  });

  it("statewide and multi-state omit counties", () => {
    const statewide = buildCheckoutPayload({
      plan: "statewide",
      state: "OH",
      county: "franklin",
      counties: ["franklin"],
      states: [],
      trades: TRADES.map((t) => t.slug),
      ...contact,
    });
    expect(statewide.states).toEqual(["OH"]);
    expect(statewide).not.toHaveProperty("counties");
    expect(statewide.trades).toBe("all");

    const multi = buildCheckoutPayload({
      plan: "multi-state",
      state: "FL",
      county: "",
      counties: [],
      states: ["FL", "GA", "AL"],
      trades: ["roofing"],
      ...contact,
    });
    expect(multi.states).toEqual(["FL", "GA", "AL"]);
    expect(multi).not.toHaveProperty("counties");
  });
});

describe("checkout URL allowlist and errors", () => {
  it("allows only https://checkout.stripe.com/ URLs", () => {
    expect(isAllowedCheckoutUrl("https://checkout.stripe.com/c/pay/cs_123")).toBe(true);
    expect(isAllowedCheckoutUrl("https://buy.stripe.com/abc")).toBe(false);
    expect(isAllowedCheckoutUrl("http://checkout.stripe.com/c/pay/cs_123")).toBe(false);
    expect(isAllowedCheckoutUrl("https://evil.example/checkout.stripe.com/")).toBe(false);
  });

  it("returns the Stripe URL on 200", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ url: "https://checkout.stripe.com/c/pay/cs_ok" }),
    );
    const result = await startCheckout(
      buildCheckoutPayload({
        plan: "statewide",
        state: "FL",
        county: "",
        counties: [],
        states: [],
        trades: ["roofing"],
        ...contact,
      }),
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    );
    expect(result).toEqual({ ok: true, url: "https://checkout.stripe.com/c/pay/cs_ok" });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(SITE.checkoutEndpoint);
    expect(init.method).toBe("POST");
    expect(String((init.headers as Record<string, string>)["Content-Type"])).toBe(
      "application/json",
    );
  });

  it("treats a non-Stripe url as an error", async () => {
    const fetchImpl = vi.fn(async () => Response.json({ url: "https://buy.stripe.com/abc" }));
    const result = await startCheckout(
      buildCheckoutPayload({
        plan: "local",
        state: "FL",
        county: "collier",
        counties: [],
        states: [],
        trades: ["roofing"],
        ...contact,
      }),
      { fetchImpl: fetchImpl as unknown as typeof fetch },
    );
    expect(result).toEqual({ ok: false, message: CHECKOUT_ERROR_GENERIC });
  });

  it("maps 503, 400, and network errors to friendly messages", async () => {
    const payload = buildCheckoutPayload({
      plan: "multi-state",
      state: "FL",
      county: "",
      counties: [],
      states: ["FL", "CA"],
      trades: ["roofing"],
      ...contact,
    });
    const s503 = await startCheckout(payload, {
      fetchImpl: (async () => new Response("checkout not configured", { status: 503 })) as typeof fetch,
    });
    expect(s503).toEqual({ ok: false, message: CHECKOUT_ERROR_GENERIC });
    expect(JSON.stringify(s503)).not.toContain("checkout not configured");

    const s400 = await startCheckout(payload, {
      fetchImpl: (async () => new Response("states must be adjacent", { status: 400 })) as typeof fetch,
    });
    expect(s400).toEqual({ ok: false, message: CHECKOUT_ERROR_MULTI_STATE });
    expect(JSON.stringify(s400)).not.toContain("adjacent");

    const local400 = await startCheckout(
      { ...payload, plan_key: "local", states: ["FL"], counties: ["FL:collier"] },
      { fetchImpl: (async () => new Response("bad county", { status: 400 })) as typeof fetch },
    );
    expect(local400).toEqual({ ok: false, message: CHECKOUT_ERROR_BAD_REQUEST });

    const network = await startCheckout(payload, {
      fetchImpl: (async () => {
        throw new Error("offline");
      }) as typeof fetch,
    });
    expect(network).toEqual({ ok: false, message: CHECKOUT_ERROR_GENERIC });
  });

  it("keeps the promo object on a codes-on success and still requires a Stripe URL", async () => {
    const promo = {
      entered_code: "CREATORA",
      discount_applied: true,
      discount_source: "entered_code",
      percent_off: 15,
      discount_cents: 435,
      credit_source: "entered_code",
    };
    const result = await startCheckout(
      buildCheckoutPayload({
        plan: "local",
        state: "FL",
        county: "collier",
        counties: [],
        states: [],
        trades: ["roofing"],
        ...contact,
        promoCode: "CREATORA",
      }),
      {
        fetchImpl: (async () =>
          Response.json({
            url: "https://checkout.stripe.com/c/pay/cs_promo",
            promo,
          })) as typeof fetch,
      },
    );
    expect(result).toEqual({
      ok: true,
      url: "https://checkout.stripe.com/c/pay/cs_promo",
      promo,
    });
  });

  it.each([
    ["promo_code_invalid", "That code isn't valid. Check the code, or continue without it."],
    ["promo_code_annual", "Promo codes work on monthly plans only."],
    [
      "promo_code_returning",
      "This code is only for new subscribers, meaning no paid LocalTradeBids subscription in the last 6 months.",
    ],
    [
      "promo_code_check_unavailable",
      "We couldn't check that code right now. Try again, or continue without it.",
    ],
  ] as const)("maps %s to a plain-English promo error", async (code, message) => {
    const payload = buildCheckoutPayload({
      plan: "local",
      state: "FL",
      county: "collier",
      counties: [],
      states: [],
      trades: ["roofing"],
      ...contact,
      promoCode: "badcode",
    });
    const status = code === "promo_code_check_unavailable" ? 503 : 400;
    const result = await startCheckout(payload, {
      fetchImpl: (async () =>
        Response.json(
          {
            code,
            error: message,
            field: "promo_code",
            can_continue_without_code: true,
          },
          { status },
        )) as typeof fetch,
    });
    expect(result).toEqual({
      ok: false,
      message,
      workerError: true,
      canContinueWithoutCode: true,
      field: "promo_code",
    });
  });
});
