import { TRADES } from "@/data/ltb";
import {
  countiesForStateSlug,
  isLiveListingState,
  liveListingStates,
} from "@/data/listingStates";
import { countiesForState, getCounty as getPickerCounty, isStateEnabled } from "@/data/states";

export type ListingSignupSearch = {
  state: string;
  county?: string;
  trade?: string;
};

const TRADE_SLUGS = new Set(TRADES.map((t) => t.slug));

/** Query params for /signup/ from a listing page. Omits empty county/trade. */
export function listingSignupSearch(input: {
  state: string;
  county?: string;
  trade?: string;
}): ListingSignupSearch {
  const search: ListingSignupSearch = { state: input.state };
  if (input.county) search.county = input.county;
  if (input.trade) search.trade = input.trade;
  return search;
}

/** Parse a listing pathname into signup prefill params, or null off listing pages. */
export function listingSignupSearchFromPath(pathname: string): ListingSignupSearch | null {
  const parts = pathname.split("/").filter(Boolean);
  const state = parts[0];
  if (!state || !isLiveListingState(state)) return null;
  if (parts.length === 1) return { state };
  if (parts[1] === "trade" && parts[2] && parts.length === 3 && TRADE_SLUGS.has(parts[2])) {
    return { state, trade: parts[2] };
  }
  if (parts.length === 2 && parts[1] && parts[1] !== "trade") {
    return { state, county: parts[1] };
  }
  if (
    parts.length === 3 &&
    parts[1] &&
    parts[1] !== "trade" &&
    parts[2] &&
    TRADE_SLUGS.has(parts[2])
  ) {
    return { state, county: parts[1], trade: parts[2] };
  }
  return { state };
}

/** Live listing states are selectable on signup even when states.json is Florida-only. */
export function isSignupStateEnabled(code: string): boolean {
  if (isStateEnabled(code)) return true;
  return liveListingStates().some((s) => s.code === code);
}

/** Accept a USPS code (GA) or listing slug (georgia) for a live or picker-enabled state. */
export function resolveSignupStateCode(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const upper = trimmed.toUpperCase();
  const lower = trimmed.toLowerCase();
  const live = liveListingStates().find((s) => s.code === upper || s.slug === lower);
  if (live) return live.code;
  if (isStateEnabled(upper)) return upper;
  return "";
}

export function signupCountyExists(stateCode: string, countySlug: string): boolean {
  if (getPickerCounty(stateCode, countySlug)) return true;
  const listing = liveListingStates().find((s) => s.code === stateCode);
  if (!listing) return false;
  return countiesForStateSlug(listing.slug).some((c) => c.slug === countySlug);
}

export function signupCountiesForState(
  stateCode: string,
): { slug: string; name: string }[] {
  const listing = liveListingStates().find((s) => s.code === stateCode);
  if (listing) {
    const listed = countiesForStateSlug(listing.slug);
    if (listed.length > 0) return listed.map((c) => ({ slug: c.slug, name: c.name }));
  }
  return countiesForState(stateCode).map((c) => ({ slug: c.slug, name: c.name }));
}

export function formatNameList(names: string[]): string {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0]!;
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}
