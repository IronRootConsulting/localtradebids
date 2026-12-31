import { describe, expect, it } from "vitest";
import {
  BILLING_INTERVAL_REQUEST_FIELD,
  GRADUATE_ERROR_MESSAGES,
  PROMO_CODE_REQUEST_FIELD,
  PROMO_ERROR_MESSAGES,
  REFERRAL_LINK_ID_REQUEST_FIELD,
  graduateErrorMessage,
  normalizePromoCode,
  promoErrorMessage,
  readCheckoutPromo,
  readWorkerErrorBody,
} from "@/lib/promoCode";

describe("checkout Worker contract fields", () => {
  it("uses the contract request field names", () => {
    expect(PROMO_CODE_REQUEST_FIELD).toBe("promo_code");
    expect(REFERRAL_LINK_ID_REQUEST_FIELD).toBe("referral_link_id");
    expect(BILLING_INTERVAL_REQUEST_FIELD).toBe("billing_interval");
  });

  it("trims and uppercases codes", () => {
    expect(normalizePromoCode("  ltb10 ")).toBe("LTB10");
    expect(normalizePromoCode("")).toBe("");
  });

  it("maps every promo error code", () => {
    for (const [code, message] of Object.entries(PROMO_ERROR_MESSAGES)) {
      expect(promoErrorMessage({ code, error: "ignored", field: "promo_code" })).toBe(message);
    }
    expect(promoErrorMessage({ error: "must be a valid email", field: "email" })).toBeNull();
  });

  it("reads the success promo object", () => {
    expect(
      readCheckoutPromo({
        url: "https://checkout.stripe.com/c/pay/cs_ok",
        promo: {
          entered_code: "CREATORA",
          discount_applied: true,
          discount_source: "entered_code",
          percent_off: 15,
          discount_cents: 435,
          credit_source: "entered_code",
        },
      }),
    ).toEqual({
      entered_code: "CREATORA",
      discount_applied: true,
      discount_source: "entered_code",
      percent_off: 15,
      discount_cents: 435,
      credit_source: "entered_code",
    });
  });

  it("maps every graduate error code and the flag-off 404", () => {
    for (const [code, message] of Object.entries(GRADUATE_ERROR_MESSAGES)) {
      expect(graduateErrorMessage(400, { code, field: "instructor_code" }).message).toBe(message);
    }
    expect(graduateErrorMessage(404, { error: "not found" }).message).toBe("This offer isn't open yet.");
    expect(graduateErrorMessage(400, { error: "must be a valid email", field: "email" })).toEqual({
      message: "must be a valid email",
      field: "email",
    });
    expect(graduateErrorMessage(429, { error: "too many requests" }).message).toBe(
      "Too many attempts. Please wait a minute and try again.",
    );
  });

  it("reads code, field, and can_continue_without_code from a Worker body", () => {
    expect(
      readWorkerErrorBody({
        code: "promo_code_invalid",
        error: "That code isn't valid. Check the code, or continue without it.",
        field: "promo_code",
        can_continue_without_code: true,
      }),
    ).toMatchObject({
      code: "promo_code_invalid",
      field: "promo_code",
      can_continue_without_code: true,
    });
  });
});
