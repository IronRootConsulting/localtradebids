/** Listing-state helpers. The 50 US states and the District of Columbia are valid listing states.
 * Florida counties stay in FLORIDA_COUNTIES in ltb.ts; the other county lists live in stateCounties.ts. */
import { FLORIDA_COUNTIES, STATES, type County, type State } from "./ltb";
import {
  ALABAMA_COUNTIES,
  ALASKA_COUNTIES,
  ARIZONA_COUNTIES,
  ARKANSAS_COUNTIES,
  CALIFORNIA_COUNTIES,
  COLORADO_COUNTIES,
  CONNECTICUT_COUNTIES,
  DELAWARE_COUNTIES,
  DISTRICT_OF_COLUMBIA_COUNTIES,
  GEORGIA_COUNTIES,
  HAWAII_COUNTIES,
  IDAHO_COUNTIES,
  ILLINOIS_COUNTIES,
  INDIANA_COUNTIES,
  IOWA_COUNTIES,
  KANSAS_COUNTIES,
  KENTUCKY_COUNTIES,
  LOUISIANA_COUNTIES,
  MAINE_COUNTIES,
  MARYLAND_COUNTIES,
  MASSACHUSETTS_COUNTIES,
  MICHIGAN_COUNTIES,
  MINNESOTA_COUNTIES,
  MISSISSIPPI_COUNTIES,
  MISSOURI_COUNTIES,
  MONTANA_COUNTIES,
  NEBRASKA_COUNTIES,
  NEVADA_COUNTIES,
  NEW_HAMPSHIRE_COUNTIES,
  NEW_JERSEY_COUNTIES,
  NEW_MEXICO_COUNTIES,
  NEW_YORK_COUNTIES,
  NORTH_CAROLINA_COUNTIES,
  NORTH_DAKOTA_COUNTIES,
  OHIO_COUNTIES,
  OKLAHOMA_COUNTIES,
  OREGON_COUNTIES,
  PENNSYLVANIA_COUNTIES,
  RHODE_ISLAND_COUNTIES,
  SOUTH_CAROLINA_COUNTIES,
  SOUTH_DAKOTA_COUNTIES,
  TENNESSEE_COUNTIES,
  TEXAS_COUNTIES,
  UTAH_COUNTIES,
  VERMONT_COUNTIES,
  VIRGINIA_COUNTIES,
  WASHINGTON_COUNTIES,
  WEST_VIRGINIA_COUNTIES,
  WISCONSIN_COUNTIES,
  WYOMING_COUNTIES,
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
  alaska: ALASKA_COUNTIES,
  arizona: ARIZONA_COUNTIES,
  arkansas: ARKANSAS_COUNTIES,
  california: CALIFORNIA_COUNTIES,
  colorado: COLORADO_COUNTIES,
  connecticut: CONNECTICUT_COUNTIES,
  delaware: DELAWARE_COUNTIES,
  "district-of-columbia": DISTRICT_OF_COLUMBIA_COUNTIES,
  hawaii: HAWAII_COUNTIES,
  idaho: IDAHO_COUNTIES,
  illinois: ILLINOIS_COUNTIES,
  indiana: INDIANA_COUNTIES,
  iowa: IOWA_COUNTIES,
  kansas: KANSAS_COUNTIES,
  kentucky: KENTUCKY_COUNTIES,
  louisiana: LOUISIANA_COUNTIES,
  maine: MAINE_COUNTIES,
  maryland: MARYLAND_COUNTIES,
  massachusetts: MASSACHUSETTS_COUNTIES,
  michigan: MICHIGAN_COUNTIES,
  minnesota: MINNESOTA_COUNTIES,
  missouri: MISSOURI_COUNTIES,
  montana: MONTANA_COUNTIES,
  nebraska: NEBRASKA_COUNTIES,
  nevada: NEVADA_COUNTIES,
  "new-hampshire": NEW_HAMPSHIRE_COUNTIES,
  "new-jersey": NEW_JERSEY_COUNTIES,
  "new-mexico": NEW_MEXICO_COUNTIES,
  "new-york": NEW_YORK_COUNTIES,
  "north-dakota": NORTH_DAKOTA_COUNTIES,
  ohio: OHIO_COUNTIES,
  oklahoma: OKLAHOMA_COUNTIES,
  oregon: OREGON_COUNTIES,
  pennsylvania: PENNSYLVANIA_COUNTIES,
  "rhode-island": RHODE_ISLAND_COUNTIES,
  "south-dakota": SOUTH_DAKOTA_COUNTIES,
  texas: TEXAS_COUNTIES,
  utah: UTAH_COUNTIES,
  vermont: VERMONT_COUNTIES,
  virginia: VIRGINIA_COUNTIES,
  washington: WASHINGTON_COUNTIES,
  "west-virginia": WEST_VIRGINIA_COUNTIES,
  wisconsin: WISCONSIN_COUNTIES,
  wyoming: WYOMING_COUNTIES,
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

/** Derived coverage label. DC is not a state, so 50 live states plus DC reads "50 states + DC". */
export function liveCoverageLabel(states: readonly State[] = liveListingStates()): string {
  const dcLive = states.some((s) => s.code === "DC");
  const stateCount = states.filter((s) => s.code !== "DC").length;
  const statesPart = `${stateCount} ${stateCount === 1 ? "state" : "states"}`;
  return dcLive ? `${statesPart} + DC` : statesPart;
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
