import { SITE, type PlanKey } from "@/config/site";
import { TRADES } from "@/data/ltb";
import { splitList } from "@/lib/planArea";
import {
  BILLING_INTERVAL_MONTH,
  BILLING_INTERVAL_REQUEST_FIELD,
  PROMO_CODE_REQUEST_FIELD,
  REFERRAL_LINK_ID_REQUEST_FIELD,
  normalizePromoCode,
  promoErrorMessage,
  readCheckoutPromo,
  readWorkerErrorBodyFromResponse,
  type CheckoutPromo,
} from "@/lib/promoCode";

export const CHECKOUT_URL_PREFIX = "https://checkout.stripe.com/";

export const CHECKOUT_ERROR_GENERIC =
  "We couldn't start checkout right now. Please try again in a few minutes or contact us.";

export const CHECKOUT_ERROR_BAD_REQUEST =
  "Please check your area picks and try again.";

export const CHECKOUT_ERROR_MULTI_STATE =
  "Please check your area picks. Multi-State plans need states that border each other.";

export type CheckoutPayload = {
  plan_key: PlanKey;
  states: string[];
  counties?: string[];
  trades: string[] | "all";
  email: string;
  name: string;
  business: string;
  client_reference_id: string;
  referrer_id?: string;
  promo_code?: string;
  referral_link_id?: string;
  billing_interval?: string;
};

export type CheckoutResult =
  | { ok: true; url: string; promo?: CheckoutPromo }
  | {
      ok: false;
      message: string;
      workerError?: boolean;
      canContinueWithoutCode?: boolean;
      field?: string;
    };

const ALL_TRADE_SLUGS = TRADES.map((t) => t.slug);

export function countyKey(state: string, slug: string): string {
  return `${state}:${slug}`;
}

export function tradesForCheckout(selected: string[]): string[] | "all" {
  if (
    ALL_TRADE_SLUGS.length > 0 &&
    ALL_TRADE_SLUGS.every((slug) => selected.includes(slug))
  ) {
    return "all";
  }
  return selected;
}

export function buildCheckoutPayload(input: {
  plan: PlanKey;
  state: string;
  county: string;
  counties: string[];
  states: string[];
  trades: string[];
  email: string;
  name: string;
  business: string;
  clientReferenceId: string;
  referrerId?: string;
  promoCode?: string;
}): CheckoutPayload {
  const payload: CheckoutPayload = {
    plan_key: input.plan,
    states: [],
    trades: tradesForCheckout(input.trades),
    email: input.email,
    name: input.name,
    business: input.business,
    client_reference_id: input.clientReferenceId,
  };

  if (input.plan === "local") {
    payload.states = [input.state];
    payload.counties = [countyKey(input.state, input.county)];
  } else if (input.plan === "multi-county") {
    payload.states = [input.state];
    payload.counties = input.counties.map((slug) => countyKey(input.state, slug));
  } else if (input.plan === "multi-state") {
    payload.states = [...input.states];
  } else {
    payload.states = [input.state];
  }

  const referrer = (input.referrerId ?? "").trim();
  if (referrer) {
    payload.referrer_id = referrer;
    (payload as Record<string, unknown>)[REFERRAL_LINK_ID_REQUEST_FIELD] = referrer;
  }
  const promo = normalizePromoCode(input.promoCode ?? "");
  if (promo) {
    (payload as Record<string, unknown>)[PROMO_CODE_REQUEST_FIELD] = promo;
  }
  (payload as Record<string, unknown>)[BILLING_INTERVAL_REQUEST_FIELD] = BILLING_INTERVAL_MONTH;
  return payload;
}

export function isAllowedCheckoutUrl(url: string): boolean {
  return url.startsWith(CHECKOUT_URL_PREFIX);
}

export function checkoutErrorMessage(status: number, plan: PlanKey): string {
  if (status === 400) {
    return plan === "multi-state" ? CHECKOUT_ERROR_MULTI_STATE : CHECKOUT_ERROR_BAD_REQUEST;
  }
  return CHECKOUT_ERROR_GENERIC;
}

export async function startCheckout(
  payload: CheckoutPayload,
  options: {
    fetchImpl?: typeof fetch;
    endpoint?: string;
  } = {},
): Promise<CheckoutResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const endpoint = options.endpoint ?? SITE.checkoutEndpoint;
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.status !== 200) {
      const workerBody = await readWorkerErrorBodyFromResponse(response);
      const promoMessage = promoErrorMessage(workerBody);
      if (promoMessage) {
        return {
          ok: false,
          message: promoMessage,
          workerError: true,
          canContinueWithoutCode: workerBody?.can_continue_without_code === true,
          field: workerBody?.field || PROMO_CODE_REQUEST_FIELD,
        };
      }
      return { ok: false, message: checkoutErrorMessage(response.status, payload.plan_key) };
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      return { ok: false, message: CHECKOUT_ERROR_GENERIC };
    }
    const url =
      body && typeof body === "object" && "url" in body && typeof body.url === "string"
        ? body.url
        : "";
    if (!isAllowedCheckoutUrl(url)) {
      return { ok: false, message: CHECKOUT_ERROR_GENERIC };
    }
    const promo = readCheckoutPromo(body);
    return promo ? { ok: true, url, promo } : { ok: true, url };
  } catch {
    return { ok: false, message: CHECKOUT_ERROR_GENERIC };
  }
}

export function tradesFromPicks(trades: string): string[] {
  return splitList(trades);
}
