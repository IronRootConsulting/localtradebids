import { STATES, TRADES } from "@/data/ltb";
import { countiesForStateSlug } from "@/data/listingStates";
import { isSampleStateCode } from "@/data/states";

/** Spec order for the free-sample trade checkboxes. Labels come from TRADES names. */
export const SAMPLE_TRADE_SLUGS = [
  "sitework-heavy-civil",
  "commercial-general-contracting",
  "roofing",
  "electrical",
  "plumbing-hvac",
  "landscaping",
  "painting",
  "fire-life-safety",
] as const;

export type SampleTradeSlug = (typeof SAMPLE_TRADE_SLUGS)[number];

/** Trade URL slugs from TRADES in src/data/ltb.ts. These are the only slug tokens the sample forms may write. */
export const TRADE_URL_SLUGS = TRADES.map((t) => t.slug);

const TRADE_SLUGS = new Set<string>(TRADE_URL_SLUGS);
const SAMPLE_TRADE_SLUG_SET = new Set<string>(SAMPLE_TRADE_SLUGS);

export type SamplePrefill = {
  state: string;
  county: string;
  trades: string[];
  allTrades: boolean;
};

export type SamplePrefillInput = {
  defaultState?: string;
  defaultCounty?: string;
  defaultTrade?: string;
};

function emptyPrefill(): SamplePrefill {
  return { state: "", county: "", trades: [], allTrades: false };
}

function readParam(
  search: URLSearchParams | Record<string, string | string[] | null | undefined>,
  key: string,
): string {
  if (search instanceof URLSearchParams) return (search.get(key) ?? "").trim();
  const raw = search[key];
  if (Array.isArray(raw)) return (raw[0] ?? "").trim();
  return (raw ?? "").trim();
}

function readAllParams(
  search: URLSearchParams | Record<string, string | string[] | null | undefined>,
  key: string,
): string[] {
  if (search instanceof URLSearchParams) return search.getAll(key).map((v) => v.trim()).filter(Boolean);
  const raw = search[key];
  if (Array.isArray(raw)) return raw.map((v) => v.trim()).filter(Boolean);
  const one = (raw ?? "").trim();
  return one ? [one] : [];
}

/** USPS code (FL), lowercase usps (fl), or listing slug (florida). Unknown values become "". */
export function resolveSampleStateCode(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const upper = trimmed.toUpperCase();
  if (isSampleStateCode(upper)) return upper;
  const lower = trimmed.toLowerCase();
  const listing = STATES.find((s) => s.slug === lower);
  if (listing && isSampleStateCode(listing.code)) return listing.code;
  return "";
}

export function sampleCountiesForState(stateCode: string): { slug: string; name: string }[] {
  const listing = STATES.find((s) => s.code === stateCode);
  if (!listing) return [];
  return countiesForStateSlug(listing.slug).map((c) => ({ slug: c.slug, name: c.name }));
}

export function sampleCountyExists(stateCode: string, countySlug: string): boolean {
  if (!stateCode || !countySlug) return false;
  return sampleCountiesForState(stateCode).some((c) => c.slug === countySlug);
}

function collectTradeTokens(values: string[]): { trades: string[]; allTrades: boolean } {
  const trades: string[] = [];
  const seen = new Set<string>();
  let allTrades = false;
  for (const value of values) {
    for (const part of value.split(",")) {
      const slug = part.trim().toLowerCase();
      if (!slug) continue;
      if (slug === "all") {
        allTrades = true;
        continue;
      }
      if (SAMPLE_TRADE_SLUG_SET.has(slug) && TRADE_SLUGS.has(slug) && !seen.has(slug)) {
        seen.add(slug);
        trades.push(slug);
      }
    }
  }
  if (allTrades) return { trades: [], allTrades: true };
  return { trades, allTrades: false };
}

function tradesFromSearch(
  search: URLSearchParams | Record<string, string | string[] | null | undefined>,
): { trades: string[]; allTrades: boolean; present: boolean } {
  const values = [...readAllParams(search, "trade"), ...readAllParams(search, "trades")];
  if (values.length === 0) return { trades: [], allTrades: false, present: false };
  return { ...collectTradeTokens(values), present: true };
}

/**
 * Query-string prefill for sample links: ?state=&county=&trade=
 * trade may repeat or be comma-separated. Unknown values are ignored.
 */
export function parseSamplePrefill(
  search: URLSearchParams | Record<string, string | string[] | null | undefined>,
): SamplePrefill {
  const result = emptyPrefill();
  const state = resolveSampleStateCode(readParam(search, "state"));
  if (state) result.state = state;

  const county = readParam(search, "county").toLowerCase();
  if (result.state && county && county !== "any" && sampleCountyExists(result.state, county)) {
    result.county = county;
  }

  const tradePick = tradesFromSearch(search);
  result.trades = tradePick.trades;
  result.allTrades = tradePick.allTrades;
  return result;
}

function pageTradePick(defaultTrade?: string): { trades: string[]; allTrades: boolean } {
  if (!defaultTrade) return { trades: [], allTrades: false };
  return collectTradeTokens([defaultTrade]);
}

/**
 * Page defaults first, then query-string values when they are present and valid.
 * County is kept only when it belongs to the resolved state.
 */
export function resolveSamplePrefill(
  page: SamplePrefillInput,
  search?: URLSearchParams | Record<string, string | string[] | null | undefined> | null,
): SamplePrefill {
  const query = search ? parseSamplePrefill(search) : emptyPrefill();
  const queryStatePresent = Boolean(search && resolveSampleStateCode(readParam(search, "state")));
  const queryCountyRaw = search ? readParam(search, "county").toLowerCase() : "";
  const queryTrade = search ? tradesFromSearch(search) : { trades: [], allTrades: false, present: false };

  const state = query.state || resolveSampleStateCode(page.defaultState ?? "") || "";

  let county = "";
  const queryCountyValid =
    Boolean(queryCountyRaw) &&
    queryCountyRaw !== "any" &&
    Boolean(state) &&
    sampleCountyExists(state, queryCountyRaw);
  if (queryCountyValid) {
    county = queryCountyRaw;
  } else if (queryCountyRaw === "any") {
    county = "";
  } else if (!queryStatePresent || query.state === resolveSampleStateCode(page.defaultState ?? "")) {
    const pageCounty = (page.defaultCounty ?? "").trim().toLowerCase();
    if (pageCounty && state && sampleCountyExists(state, pageCounty)) county = pageCounty;
  }

  let trades: string[] = [];
  let allTrades = false;
  if (queryTrade.present && (queryTrade.allTrades || queryTrade.trades.length > 0)) {
    trades = queryTrade.trades;
    allTrades = queryTrade.allTrades;
  } else {
    const fromPage = pageTradePick(page.defaultTrade);
    trades = fromPage.trades;
    allTrades = fromPage.allTrades;
  }

  return { state, county, trades, allTrades };
}

export function readSamplePrefillFromLocation(page: SamplePrefillInput = {}): SamplePrefill {
  if (typeof window === "undefined") return resolveSamplePrefill(page, null);
  return resolveSamplePrefill(page, new URLSearchParams(window.location.search));
}

/**
 * Consent `trades` value: `all`, one URL slug, or comma-separated URL slugs in picker order.
 * Never display names, and never `all` mixed with slugs.
 */
export function encodeSampleTrades(trades: string[], allTrades: boolean): string {
  if (allTrades) return "all";
  const selected = SAMPLE_TRADE_SLUGS.filter((slug) => trades.includes(slug) && TRADE_SLUGS.has(slug));
  return selected.join(",");
}

/**
 * Client-side check for a sample/preference `trades` field.
 * Valid: `all`, or one or more unique trade URL slugs joined by commas.
 * Invalid: display names, unknown tokens, empty, or `all` mixed with slugs (`roofing,all`).
 */
export function isValidSampleTradesValue(value: string): boolean {
  const raw = value.trim();
  if (raw === "all") return true;
  if (!raw || raw.includes(" ")) return false;
  const parts = raw.split(",");
  if (parts.length === 0) return false;
  const seen = new Set<string>();
  for (const part of parts) {
    if (!part || part === "all" || !TRADE_SLUGS.has(part) || seen.has(part)) return false;
    seen.add(part);
  }
  return true;
}

/** Paid signup writes comma-separated URL slugs only. It does not write the sample sentinel `all`. */
export function isValidPaidTradesValue(value: string): boolean {
  return value.trim() !== "all" && isValidSampleTradesValue(value);
}

export function encodeSampleCounty(county: string): string {
  return county.trim() ? county.trim() : "any";
}

export function sampleTradesInPickerOrder(): { slug: string; name: string }[] {
  return SAMPLE_TRADE_SLUGS.map((slug) => {
    const trade = TRADES.find((t) => t.slug === slug);
    return { slug, name: trade?.name ?? slug };
  });
}
