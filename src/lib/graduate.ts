import {
  normalizePromoCode,
  readWorkerErrorFromResponse,
} from "@/lib/promoCode";
import { isAllowedCheckoutUrl } from "@/lib/checkout";
import { isValidEmail, normalizeEmail, normalizeName } from "@/lib/submitPicks";

/** Graduate signup Worker endpoint.
 * TODO: the Worker owner will confirm this URL and the JSON field names. */
export const GRADUATE_ENDPOINT =
  "https://ltb-checkout.ironrootconsulting.workers.dev/graduate";

/** JSON field for the instructor / graduate code. Worker owner will confirm. */
export const GRADUATE_CODE_REQUEST_FIELD = "graduate_code";

export const GRADUATE_ERROR_GENERIC =
  "We couldn't start the graduate offer right now. Please try again in a few minutes or contact us.";

export type GraduatePayload = {
  name: string;
  email: string;
  state: string;
  county: string;
  trades: string[];
  graduate_code: string;
};

export type GraduateResult =
  | { ok: true; url?: string }
  | { ok: false; message: string; workerError?: boolean };

export function buildGraduatePayload(input: {
  name: string;
  email: string;
  state: string;
  county: string;
  trades: string[];
  graduateCode: string;
}): GraduatePayload {
  const payload: GraduatePayload = {
    name: normalizeName(input.name),
    email: normalizeEmail(input.email),
    state: input.state,
    county: input.county,
    trades: input.trades,
    graduate_code: "",
  };
  const code = normalizePromoCode(input.graduateCode);
  (payload as Record<string, unknown>)[GRADUATE_CODE_REQUEST_FIELD] = code;
  return payload;
}

export function graduateFormIsValid(input: {
  name: string;
  email: string;
  state: string;
  county: string;
  trades: string[];
  graduateCode: string;
}): boolean {
  return (
    Boolean(normalizeName(input.name)) &&
    isValidEmail(input.email) &&
    Boolean(input.state) &&
    Boolean(input.county) &&
    input.trades.length > 0 &&
    Boolean(normalizePromoCode(input.graduateCode))
  );
}

export async function startGraduateSignup(
  payload: GraduatePayload,
  options: {
    fetchImpl?: typeof fetch;
    endpoint?: string;
  } = {},
): Promise<GraduateResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const endpoint = options.endpoint ?? GRADUATE_ENDPOINT;
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.status !== 200) {
      const workerError = await readWorkerErrorFromResponse(response);
      if (workerError) {
        return { ok: false, message: workerError, workerError: true };
      }
      return { ok: false, message: GRADUATE_ERROR_GENERIC };
    }
    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      return { ok: true };
    }
    const url =
      body && typeof body === "object" && "url" in body && typeof body.url === "string"
        ? body.url
        : "";
    if (url) {
      if (!isAllowedCheckoutUrl(url)) {
        return { ok: false, message: GRADUATE_ERROR_GENERIC };
      }
      return { ok: true, url };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: GRADUATE_ERROR_GENERIC };
  }
}
