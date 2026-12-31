/** Prerender paths for the static GitHub Pages build.
 * Driven by STATES[].live: only live listing states emit state/county/trade pages.
 * Florida keeps its historical county+trade URL set, unioned with current export keys.
 */
import { STATE_SUMMARIES, TRADES } from "./ltb";
import { FLORIDA_COUNTY_TRADE_KEYS } from "./floridaCountyTradePaths";
import {
  countiesForStateSlug,
  countyPath,
  countyTradePath,
  isHomeState,
  isListingStateSlug,
  liveListingStates,
  statePath,
  stateTradePath,
} from "./listingStates";
import { countyTradePageKey } from "./helpers";
import { isSampleTradePickerOn } from "../config/site";

export const STATIC_PRERENDER_PATHS = [
  "/",
  "/coming-soon",
  "/contact",
  "/faq",
  "/how-it-works",
  "/pricing",
  "/privacy",
  "/referral-terms",
  "/signup",
  "/states",
  "/terms",
  "/thank-you",
  "/manage",
  "/unsubscribe",
  "/graduate",
] as const;

export const SAMPLE_PREFERENCES_PATH = "/sample-preferences";

function pageKeysForState(stateSlug: string): string[] {
  return STATE_SUMMARIES[stateSlug]?.pageKeys ?? [];
}

function floridaCountyTradeKeys(): string[] {
  const keys = new Set<string>(FLORIDA_COUNTY_TRADE_KEYS);
  for (const key of pageKeysForState("florida")) {
    const parts = key.split("/");
    if (parts.length === 2 && parts[0] && parts[1] && !isListingStateSlug(parts[0])) {
      keys.add(key);
    }
  }
  return [...keys].sort();
}

function otherStateCountyTradeKeys(stateSlug: string): string[] {
  const prefix = `${stateSlug}/`;
  const keys: string[] = [];
  for (const key of pageKeysForState(stateSlug)) {
    if (!key.startsWith(prefix)) continue;
    const rest = key.slice(prefix.length);
    if (rest.includes("/")) keys.push(rest);
  }
  return keys.sort();
}

export function prerenderPaths(): string[] {
  const paths: string[] = [...STATIC_PRERENDER_PATHS];
  if (isSampleTradePickerOn()) paths.push(SAMPLE_PREFERENCES_PATH);
  for (const state of liveListingStates()) {
    const counties = countiesForStateSlug(state.slug);
    if (counties.length === 0) continue;
    paths.push(statePath(state.slug));
    for (const county of counties) paths.push(countyPath(state.slug, county.slug));
    const countyTrade = isHomeState(state.slug)
      ? floridaCountyTradeKeys()
      : otherStateCountyTradeKeys(state.slug);
    for (const key of countyTrade) {
      const [county, trade] = key.split("/");
      if (county && trade) paths.push(countyTradePath(state.slug, county, trade));
    }
    for (const trade of TRADES) paths.push(stateTradePath(state.slug, trade.slug));
  }
  // Florida county URLs are /florida/<county>/, so /washington/ is only Washington State.
  return [...new Set(paths)];
}

export function prerenderPages(): { path: string }[] {
  return prerenderPaths().map((path) => ({ path }));
}

/** County+trade export key for a live state, used by tests. */
export function countyTradeExportKey(stateSlug: string, countySlug: string, tradeSlug: string) {
  return countyTradePageKey(countySlug, tradeSlug, stateSlug);
}
