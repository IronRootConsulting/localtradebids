/** Listing-state helpers. County lists for GA–MS live in stateCounties.ts so
 * nightly ltb.ts data pushes stay Florida-only and untouched. */
import { FLORIDA_COUNTIES, STATES, type County, type State } from "./ltb";
import {
  ALABAMA_COUNTIES,
  GEORGIA_COUNTIES,
  MISSISSIPPI_COUNTIES,
  NORTH_CAROLINA_COUNTIES,
  SOUTH_CAROLINA_COUNTIES,
  TENNESSEE_COUNTIES,
} from "./stateCounties";

export const HOME_STATE_SLUG = "florida";

const COUNTIES_BY_STATE_SLUG: Record<string, County[]> = {
  florida: FLORIDA_COUNTIES,
  georgia: GEORGIA_COUNTIES,
  "south-carolina": SOUTH_CAROLINA_COUNTIES,
  "north-carolina": NORTH_CAROLINA_COUNTIES,
  tennessee: TENNESSEE_COUNTIES,
  alabama: ALABAMA_COUNTIES,
  mississippi: MISSISSIPPI_COUNTIES,
};

export const LISTING_STATE_SLUGS = Object.keys(COUNTIES_BY_STATE_SLUG);

export function isListingStateSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(COUNTIES_BY_STATE_SLUG, slug);
}

export function isHomeState(stateSlug: string): boolean {
  return stateSlug === HOME_STATE_SLUG;
}

export function countiesForStateSlug(stateSlug: string): County[] {
  return COUNTIES_BY_STATE_SLUG[stateSlug] ?? [];
}

export function getListingState(stateSlug: string): State | undefined {
  if (!isListingStateSlug(stateSlug)) return undefined;
  return STATES.find((s) => s.slug === stateSlug);
}

/** Live listing states that have routes and county lists. Prerender uses this. */
export function liveListingStates(): State[] {
  return STATES.filter((s) => s.live && isListingStateSlug(s.slug));
}

export function isLiveListingState(stateSlug: string): boolean {
  return getListingState(stateSlug)?.live === true;
}

export function statePath(stateSlug: string): string {
  return `/${stateSlug}`;
}

export function countyPath(stateSlug: string, countySlug: string): string {
  return `/${stateSlug}/${countySlug}`;
}

export function stateTradePath(stateSlug: string, tradeSlug: string): string {
  return `/${stateSlug}/trade/${tradeSlug}`;
}

export function countyTradePath(stateSlug: string, countySlug: string, tradeSlug: string): string {
  return `/${stateSlug}/${countySlug}/${tradeSlug}`;
}
