import { mapPlanParam, MAX_MULTI_COUNTIES, MAX_MULTI_STATES, type PlanKey } from "@/config/planCopy";
import { TRADES } from "@/data/ltb";
import {
  resolveSignupStateCode,
  signupCountyExists,
} from "@/lib/listingSignup";
import { splitList } from "@/lib/planArea";

export const PREFILL_PARAMS = ["plan", "state", "area", "county", "trades", "trade"] as const;

export type SignupPrefill = {
  plan: PlanKey | "";
  state: string;
  county: string;
  counties: string[];
  states: string[];
  trades: string[];
};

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
  return mapPlanParam(value);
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

function emptyPrefill(): SignupPrefill {
  return {
    plan: "statewide",
    state: "",
    county: "",
    counties: [],
    states: [],
    trades: [],
  };
}

/** Parse resume-prefill params. Never reads name, business, or email. */
export function parseSignupPrefill(
  search: URLSearchParams | Record<string, string | null | undefined>,
): SignupPrefill {
  const result = emptyPrefill();

  const explicitPlan = parsePlanParam(readParam(search, "plan"));
  result.plan = explicitPlan || "statewide";

  const listingCounty = readParam(search, "county").toLowerCase();
  if (listingCounty && !explicitPlan) result.plan = "local";

  const area = readParam(search, "area").toLowerCase();

  if (result.plan === "multi-state") {
    const fromState = splitList(readParam(search, "state")).map((code) =>
      resolveSignupStateCode(code),
    );
    const fromArea = splitList(area).map((code) => resolveSignupStateCode(code));
    const codes = [...fromState, ...fromArea].filter(Boolean);
    const unique: string[] = [];
    for (const code of codes) {
      if (!unique.includes(code)) unique.push(code);
    }
    result.states = unique.slice(0, MAX_MULTI_STATES);
    result.state = result.states[0] ?? "";
    return finishTrades(result, search);
  }

  const stateCode = resolveSignupStateCode(readParam(search, "state"));
  if (stateCode) result.state = stateCode;

  const countySlug = listingCounty || (result.plan === "local" ? area : "");
  if (result.state) {
    if (countySlug && result.plan === "local" && signupCountyExists(result.state, countySlug)) {
      result.county = countySlug;
    } else if (result.plan === "multi-county") {
      const slugs = splitList(listingCounty || area);
      result.counties = slugs
        .filter((slug) => signupCountyExists(result.state, slug))
        .slice(0, MAX_MULTI_COUNTIES);
    }
  }

  return finishTrades(result, search);
}

function finishTrades(
  result: SignupPrefill,
  search: URLSearchParams | Record<string, string | null | undefined>,
): SignupPrefill {
  const tradesRaw = readParam(search, "trades") || readParam(search, "trade");
  result.trades = collectTrades(tradesRaw);
  return result;
}

export function readPrefillFromLocation(): SignupPrefill {
  if (typeof window === "undefined") return emptyPrefill();
  return parseSignupPrefill(new URLSearchParams(window.location.search));
}
