import { describe, expect, it } from "vitest";
import {
  PROMO_CODE_REQUEST_FIELD,
  WORKER_ERROR_JSON_KEY,
  normalizePromoCode,
  readWorkerErrorMessage,
} from "@/lib/promoCode";

describe("promo code Worker contract", () => {
  it("uses the centralized request field name and error key", () => {
    expect(PROMO_CODE_REQUEST_FIELD).toBe("promo_code");
    expect(WORKER_ERROR_JSON_KEY).toBe("error");
  });

  it("trims and uppercases codes", () => {
    expect(normalizePromoCode("  ltb10 ")).toBe("LTB10");
    expect(normalizePromoCode("")).toBe("");
  });

  it("reads a JSON error string and ignores other bodies", () => {
    expect(readWorkerErrorMessage({ error: "That promo code is not valid." })).toBe(
      "That promo code is not valid.",
    );
    expect(readWorkerErrorMessage({ error: "  " })).toBeNull();
    expect(readWorkerErrorMessage({ message: "nope" })).toBeNull();
    expect(readWorkerErrorMessage("That promo code is not valid.")).toBeNull();
  });
});
