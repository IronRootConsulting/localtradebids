/** Checkout Worker contract (VINCENT-CHECKOUT-CONTRACT.md, Dec 30, 2026).
 * Request field names and error parsing live here so a follow-up can adjust them
 * in one place.
 */

export const PROMO_CODE_REQUEST_FIELD = "promo_code";
export const REFERRAL_LINK_ID_REQUEST_FIELD = "referral_link_id";
export const BILLING_INTERVAL_REQUEST_FIELD = "billing_interval";
export const BILLING_INTERVAL_MONTH = "month";

export const WORKER_ERROR_JSON_KEY = "error";
export const WORKER_ERROR_CODE_KEY = "code";
export const WORKER_ERROR_FIELD_KEY = "field";
export const CAN_CONTINUE_WITHOUT_CODE_KEY = "can_continue_without_code";

export const PROMO_ERROR_MESSAGES = {
  promo_code_invalid: "That code isn't valid. Check the code, or continue without it.",
  promo_code_annual: "Promo codes work on monthly plans only.",
  promo_code_returning:
    "This code is only for new subscribers, meaning no paid LocalTradeBids subscription in the last 6 months.",
  promo_code_check_unavailable:
    "We couldn't check that code right now. Try again, or continue without it.",
} as const;

export type PromoErrorCode = keyof typeof PROMO_ERROR_MESSAGES;

export const GRADUATE_ERROR_MESSAGES = {
  instructor_code_required: "Enter the code from your instructor.",
  instructor_code_invalid: "That instructor code isn't valid.",
  instructor_code_expired: "That instructor code has expired.",
  instructor_code_limit: "That instructor code has reached its limit of 30 uses.",
  graduate_already_used: "This offer can only be used once, and this email has already used it.",
  graduate_plan: "The graduate offer is 2 free months of Local Area.",
  graduate_unavailable: "Graduate signup isn't available right now. Please try again later.",
} as const;

export type GraduateErrorCode = keyof typeof GRADUATE_ERROR_MESSAGES;

export const SHARED_ERROR_MESSAGES = {
  "invalid JSON": "We couldn't send that request. Please try again.",
  "origin not allowed": "Checkout isn't available from this page.",
  "not found": "This offer isn't open yet.",
  "method not allowed": "We couldn't send that request. Please try again.",
  "request too large": "That request is too large. Please shorten your entries and try again.",
  "too many requests": "Too many attempts. Please wait a minute and try again.",
  "checkout unavailable": "Checkout isn't available right now. Please try again later.",
  "checkout not configured": "Checkout isn't available right now. Please try again later.",
} as const;

export type CheckoutPromo = {
  entered_code: string | null;
  discount_applied: boolean;
  discount_source: "entered_code" | "referral_link" | null;
  percent_off: number | null;
  discount_cents: number | null;
  credit_source: "entered_code" | "referral_link" | null;
};

export type WorkerErrorBody = {
  error?: string;
  code?: string;
  field?: string;
  can_continue_without_code?: boolean;
};

export function normalizePromoCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function isPromoErrorCode(code: string): code is PromoErrorCode {
  return code in PROMO_ERROR_MESSAGES;
}

export function isGraduateErrorCode(code: string): code is GraduateErrorCode {
  return code in GRADUATE_ERROR_MESSAGES;
}

export function readWorkerErrorBody(body: unknown): WorkerErrorBody | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const error = record[WORKER_ERROR_JSON_KEY];
  const code = record[WORKER_ERROR_CODE_KEY];
  const field = record[WORKER_ERROR_FIELD_KEY];
  const canContinue = record[CAN_CONTINUE_WITHOUT_CODE_KEY];
  const parsed: WorkerErrorBody = {
    can_continue_without_code: canContinue === true,
  };
  if (typeof error === "string" && error.trim()) parsed.error = error.trim();
  if (typeof code === "string" && code.trim()) parsed.code = code.trim();
  if (typeof field === "string" && field.trim()) parsed.field = field.trim();
  return parsed;
}

export async function readWorkerErrorBodyFromResponse(
  response: Response,
): Promise<WorkerErrorBody | null> {
  try {
    return readWorkerErrorBody(await response.json());
  } catch {
    return null;
  }
}

export function promoErrorMessage(body: WorkerErrorBody | null): string | null {
  if (!body?.code || !isPromoErrorCode(body.code)) return null;
  return PROMO_ERROR_MESSAGES[body.code];
}

export function graduateErrorMessage(
  status: number,
  body: WorkerErrorBody | null,
): { message: string; field?: string } {
  if (status === 404) {
    return { message: "This offer isn't open yet." };
  }
  if (body?.code && isGraduateErrorCode(body.code)) {
    const defaultField =
      body.code === "graduate_already_used"
        ? "email"
        : body.code === "graduate_plan"
          ? "plan_key"
          : body.code.startsWith("instructor_code_")
            ? "instructor_code"
            : undefined;
    const field = body.field || defaultField;
    return field
      ? { message: GRADUATE_ERROR_MESSAGES[body.code], field }
      : { message: GRADUATE_ERROR_MESSAGES[body.code] };
  }
  if (body?.error && body.error in SHARED_ERROR_MESSAGES) {
    const message = SHARED_ERROR_MESSAGES[body.error as keyof typeof SHARED_ERROR_MESSAGES];
    return body.field ? { message, field: body.field } : { message };
  }
  if (body?.error) {
    return body.field ? { message: body.error, field: body.field } : { message: body.error };
  }
  return { message: "We couldn't start the graduate offer right now. Please try again in a few minutes or contact us." };
}

export function readCheckoutPromo(body: unknown): CheckoutPromo | undefined {
  if (!body || typeof body !== "object" || !("promo" in body)) return undefined;
  const promo = (body as { promo: unknown }).promo;
  if (!promo || typeof promo !== "object") return undefined;
  const record = promo as Record<string, unknown>;
  const source = (value: unknown): CheckoutPromo["discount_source"] =>
    value === "entered_code" || value === "referral_link" ? value : null;
  return {
    entered_code: typeof record["entered_code"] === "string" ? record["entered_code"] : null,
    discount_applied: record["discount_applied"] === true,
    discount_source: source(record["discount_source"]),
    percent_off: typeof record["percent_off"] === "number" ? record["percent_off"] : null,
    discount_cents: typeof record["discount_cents"] === "number" ? record["discount_cents"] : null,
    credit_source: source(record["credit_source"]),
  };
}

/** Kept for older call sites that only need the error string. */
export function readWorkerErrorMessage(body: unknown): string | null {
  const parsed = readWorkerErrorBody(body);
  return parsed?.error ? parsed.error : null;
}

export async function readWorkerErrorFromResponse(response: Response): Promise<string | null> {
  const body = await readWorkerErrorBodyFromResponse(response);
  return body?.error ? body.error : null;
}
