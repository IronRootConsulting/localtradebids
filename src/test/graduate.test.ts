import { describe, expect, it, vi } from "vitest";
import {
  GRADUATE_ENDPOINT,
  GRADUATE_OFFER_CLOSED,
  buildGraduatePayload,
  startGraduateSignup,
} from "@/lib/graduate";
import { GRADUATE_ERROR_MESSAGES } from "@/lib/promoCode";
import { GRADUATE_COPY } from "@/routes/graduate";

const input = {
  name: "Jane Doe",
  email: "jane@example.com",
  state: "FL",
  county: "collier",
  trades: ["roofing"],
  graduateCode: "  grad01 ",
  clientReferenceId: "ltb_abcdefghijkl",
};

describe("graduate signup", () => {
  it("posts instructor_code, email, one state, and the home county to /graduate-checkout", async () => {
    const payload = buildGraduatePayload(input);
    expect(payload).toEqual({
      instructor_code: "GRAD01",
      email: "jane@example.com",
      states: ["FL"],
      counties: ["FL:collier"],
      trades: ["roofing"],
      name: "Jane Doe",
      client_reference_id: "ltb_abcdefghijkl",
      plan_key: "local_area",
    });
    const fetchImpl = vi.fn(async () =>
      Response.json({
        url: "https://checkout.stripe.com/c/pay/cs_grad",
        offer: "graduate",
        trial_days: 60,
        plan_key: "local_area",
        card_required: false,
      }),
    );
    const result = await startGraduateSignup(payload, {
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(result).toEqual({
      ok: true,
      url: "https://checkout.stripe.com/c/pay/cs_grad",
      offer: "graduate",
      trial_days: 60,
      card_required: false,
    });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(GRADUATE_ENDPOINT);
    expect(GRADUATE_ENDPOINT).toContain("/graduate-checkout");
    expect(JSON.parse(String(init.body)).instructor_code).toBe("GRAD01");
  });

  it.each(Object.entries(GRADUATE_ERROR_MESSAGES))(
    "maps graduate error %s",
    async (code, message) => {
      const field =
        code === "graduate_already_used" ? "email" : code === "graduate_plan" ? "plan_key" : "instructor_code";
      const status = code === "graduate_unavailable" ? 503 : 400;
      const result = await startGraduateSignup(buildGraduatePayload(input), {
        fetchImpl: (async () => Response.json({ code, error: message, field }, { status })) as typeof fetch,
      });
      expect(result).toEqual({ ok: false, message, field });
    },
  );

  it("treats a 404 flag-off response as offer not open", async () => {
    const result = await startGraduateSignup(buildGraduatePayload(input), {
      fetchImpl: (async () => Response.json({ error: "not found" }, { status: 404 })) as typeof fetch,
    });
    expect(result).toEqual({ ok: false, message: GRADUATE_OFFER_CLOSED });
  });

  it.each([
    [400, { error: "invalid JSON" }, "We couldn't send that request. Please try again."],
    [400, { error: "must be a valid email", field: "email" }, "must be a valid email"],
    [403, { error: "origin not allowed" }, "Checkout isn't available from this page."],
    [405, { error: "method not allowed" }, "We couldn't send that request. Please try again."],
    [413, { error: "request too large" }, "That request is too large. Please shorten your entries and try again."],
    [429, { error: "too many requests" }, "Too many attempts. Please wait a minute and try again."],
    [502, { error: "checkout unavailable" }, "Checkout isn't available right now. Please try again later."],
  ] as const)("maps shared error %s", async (status, body, message) => {
    const result = await startGraduateSignup(buildGraduatePayload(input), {
      fetchImpl: (async () => Response.json(body, { status })) as typeof fetch,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.message).toBe(message);
      if ("field" in body) expect(result.field).toBe(body.field);
    }
  });

  it("page copy matches Terms §4.9, including the 7-day reminder email", () => {
    expect(GRADUATE_COPY.ending).toContain("We'll email you 7 days before the end to tell you it's ending.");
    expect(GRADUATE_COPY.ending).toContain("does not turn into a paid subscription");
    expect(GRADUATE_COPY.success).toContain("We'll email you 7 days before the end to tell you it's ending.");
    expect(GRADUATE_COPY.intro).toContain("We don't ask for a card or bank account.");
    expect(GRADUATE_COPY.offerClosed).toBe("This offer isn't open yet.");
  });
});
