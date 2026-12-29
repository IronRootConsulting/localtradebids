import type { PlanKey } from "@/config/site";
import { TRADES } from "@/data/ltb";
import { getRegion } from "@/data/states";
import {
  resolveSignupStateCode,
  signupCountyExists,
} from "@/lib/listingSignup";
export const PREFILL_PARAMS = ["plan", "state", "area", "county", "trades", "trade"] as const;

export type SignupPrefill = {
  plan: PlanKey | "";
  state: string;
  county: string;
  region: string;
  trades: string[];
};

const PLAN_VALUES: PlanKey[] = ["county", "region", "statewide"];
const TRADE_SLUGS = new Set(TRADES.map((t) => t.slug));

function readParam(
  search: URLSearchParams | Record<string, string | null | undefined>,
  key: string,
): string {
  if (search instanceof URLSearchParams) return (search.get(key) ?? "").trim();
  const raw = search[key];
  return (raw ?? "").trim();
}

export function parsePlanParam(value: string | null | undefined): PlanKey | "" {
  const v = (value ?? "").trim();
  return PLAN_VALUES.includes(v as PlanKey) ? (v as PlanKey) : "";
}

function collectTrades(raw: string): string[] {
  const trades: string[] = [];
  if (!raw) return trades;
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    const slug = part.trim();
    if (TRADE_SLUGS.has(slug) && !seen.has(slug)) {
      seen.add(slug);
      trades.push(slug);
    }
  }
  return trades;
}

/** Parse resume-prefill params. Never reads name, business, or email. */
export function parseSignupPrefill(
  search: URLSearchParams | Record<string, string | null | undefined>,
): SignupPrefill {
  const result: SignupPrefill = {
    plan: "statewide",
    state: "",
    county: "",
    region: "",
    trades: [],
  };

  const explicitPlan = parsePlanParam(readParam(search, "plan"));
  result.plan = explicitPlan || "statewide";

  const stateCode = resolveSignupStateCode(readParam(search, "state"));
  if (stateCode) result.state = stateCode;

  const listingCounty = readParam(search, "county").toLowerCase();
  if (listingCounty && !explicitPlan) result.plan = "county";

  const area = readParam(search, "area").toLowerCase();
  const countySlug = listingCounty || (result.plan === "county" ? area : "");
  // County and region areas belong to a chosen state. Do not assume Florida.
  if (result.state) {
    if (countySlug && result.plan === "county" && signupCountyExists(result.state, countySlug)) {
      result.county = countySlug;
    } else if (area && result.plan === "region" && getRegion(result.state, area)) {
      result.region = area;
    }
  }

  const tradesRaw = readParam(search, "trades") || readParam(search, "trade");
  result.trades = collectTrades(tradesRaw);

  return result;
}

export function readPrefillFromLocation(): SignupPrefill {
  if (typeof window === "undefined") {
    return { plan: "statewide", state: "", county: "", region: "", trades: [] };
  }
  return parseSignupPrefill(new URLSearchParams(window.location.search));
}
