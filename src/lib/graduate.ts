import { isAllowedCheckoutUrl } from "@/lib/checkout";
import {
  graduateErrorMessage,
  normalizePromoCode,
  readWorkerErrorBodyFromResponse,
} from "@/lib/promoCode";
import {
  generateRef,
  isValidEmail,
  normalizeEmail,
  normalizeName,
} from "@/lib/submitPicks";

/** Graduate checkout Worker endpoint. Returns 404 while the flag is off. */
export const GRADUATE_ENDPOINT =
  "https://ltb-checkout.ironrootconsulting.workers.dev/graduate-checkout";

export const INSTRUCTOR_CODE_REQUEST_FIELD = "instructor_code";

export const GRADUATE_ERROR_GENERIC =
  "We couldn't start the graduate offer right now. Please try again in a few minutes or contact us.";

export const GRADUATE_OFFER_CLOSED = "This offer isn't open yet.";

export type GraduatePayload = {
  instructor_code: string;
  email: string;
  states: string[];
  counties: string[];
  trades?: string[];
  name?: string;
  client_reference_id: string;
  plan_key: "local_area";
};

export type GraduateSuccess = {
  url: string;
  offer: string;
  trial_days: number;
  plan_key: string;
  card_required: boolean;
};

export type GraduateResult =
  | { ok: true; url: string; offer: string; trial_days: number; card_required: boolean }
  | { ok: false; message: string; field?: string };

export function buildGraduatePayload(input: {
  name: string;
  email: string;
  state: string;
  county: string;
  trades: string[];
  graduateCode: string;
  clientReferenceId?: string;
}): GraduatePayload {
  const payload: GraduatePayload = {
    instructor_code: normalizePromoCode(input.graduateCode),
    email: normalizeEmail(input.email),
    states: [input.state],
    counties: [`${input.state}:${input.county}`],
    client_reference_id: input.clientReferenceId ?? generateRef(),
    plan_key: "local_area",
  };
  const name = normalizeName(input.name);
  if (name) payload.name = name;
  if (input.trades.length > 0) payload.trades = input.trades;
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

function readGraduateSuccess(body: unknown): GraduateSuccess | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  if (typeof record["url"] !== "string") return null;
  return {
    url: record["url"],
    offer: typeof record["offer"] === "string" ? record["offer"] : "",
    trial_days: typeof record["trial_days"] === "number" ? record["trial_days"] : 0,
    plan_key: typeof record["plan_key"] === "string" ? record["plan_key"] : "",
    card_required: record["card_required"] === true,
  };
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
      const workerBody = await readWorkerErrorBodyFromResponse(response);
      const mapped = graduateErrorMessage(response.status, workerBody);
      return mapped.field
        ? { ok: false, message: mapped.message, field: mapped.field }
        : { ok: false, message: mapped.message };
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      return { ok: false, message: GRADUATE_ERROR_GENERIC };
    }
    const success = readGraduateSuccess(body);
    if (!success || success.offer !== "graduate" || !isAllowedCheckoutUrl(success.url)) {
      return { ok: false, message: GRADUATE_ERROR_GENERIC };
    }
    return {
      ok: true,
      url: success.url,
      offer: success.offer,
      trial_days: success.trial_days,
      card_required: success.card_required,
    };
  } catch {
    return { ok: false, message: GRADUATE_ERROR_GENERIC };
  }
}
