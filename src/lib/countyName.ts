/**
 * Display names for county-equivalent jurisdictions.
 * Census / export names already include Parish, Borough, Census Area,
 * Municipality, City, City and County, or County when that is the real unit.
 * Append " County" only when the stored name is a bare county name.
 *
 * Virginia stores two real counties as "Charles City" and "James City"
 * (County stripped). Independent cities are stored as "Richmond City",
 * "Baltimore City", "Carson City", and so on, and must not gain " County".
 *
 * District of Columbia is not a county. Show it as "Washington, DC".
 */
const COUNTIES_NAMED_WITH_CITY = new Set(["charles city", "james city"]);

const COUNTY_EQUIVALENT_SUFFIXES = [
  "city and county",
  "census area",
  "municipality",
  "borough",
  "parish",
  "county",
  "city",
] as const;

const DC_PLACE_NAMES = new Set([
  "district of columbia",
  "district of columbia county",
  "washington, dc",
  "washington dc",
  "washington, d.c.",
  "washington d.c.",
  "dc",
  "d.c.",
]);

export const DC_STATE_SLUG = "district-of-columbia";
export const DC_DISPLAY_NAME = "Washington, DC";

export function isDistrictOfColumbiaPlace(name: string): boolean {
  return DC_PLACE_NAMES.has(name.trim().toLowerCase());
}

function hasCountyEquivalentSuffix(lower: string): boolean {
  return COUNTY_EQUIVALENT_SUFFIXES.some(
    (suffix) => lower === suffix || lower.endsWith(` ${suffix}`),
  );
}

export function formatCountyName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return trimmed;
  if (isDistrictOfColumbiaPlace(trimmed)) return DC_DISPLAY_NAME;
  const lower = trimmed.toLowerCase();
  if (COUNTIES_NAMED_WITH_CITY.has(lower)) return `${trimmed} County`;
  if (hasCountyEquivalentSuffix(lower)) return trimmed;
  return `${trimmed} County`;
}

/** Bid-table County cell: keep export labels, but never show a DC County suffix. */
export function formatBidCountyLabel(name: string): string {
  const trimmed = name.trim();
  if (isDistrictOfColumbiaPlace(trimmed)) return DC_DISPLAY_NAME;
  return name;
}

/** Homepage Location cell. DC renders as Washington, DC with no extra state suffix. */
export function formatHomepageLocation(county: string, stateCode?: string): string {
  if (stateCode === "DC" || isDistrictOfColumbiaPlace(county)) return DC_DISPLAY_NAME;
  const place = formatBidCountyLabel(county);
  return stateCode ? `${place}, ${stateCode}` : place;
}

/** Card / heading unit for a listing state. */
export function jurisdictionUnitLabel(stateSlug: string, count: number): string {
  if (stateSlug === "louisiana") return count === 1 ? "parish" : "parishes";
  if (stateSlug === "alaska") {
    return count === 1 ? "borough or census area" : "boroughs & census areas";
  }
  if (stateSlug === DC_STATE_SLUG) return count === 1 ? "district" : "districts";
  return count === 1 ? "county" : "counties";
}

export function jurisdictionSectionHeading(stateSlug: string): string {
  if (stateSlug === "louisiana") return "By parish";
  if (stateSlug === "alaska") return "By borough or census area";
  if (stateSlug === DC_STATE_SLUG) return "By district";
  return "By county";
}

export function jurisdictionSearchNoun(stateSlug: string): string {
  if (stateSlug === "louisiana") return "parish";
  if (stateSlug === "alaska") return "borough or census area";
  if (stateSlug === DC_STATE_SLUG) return "district";
  return "county";
}

export function indefiniteArticle(word: string): "a" | "an" {
  return /^[aeiou]/i.test(word.trim()) ? "an" : "a";
}

/** Visible region name. DC reads as Washington, DC. */
export function listingRegionDisplayName(stateSlug: string, stateName: string): string {
  return stateSlug === DC_STATE_SLUG ? DC_DISPLAY_NAME : stateName;
}

/** County/district heading place. DC omits the repeated region name. */
export function listingPlaceHeading(
  countyName: string,
  stateSlug: string,
  stateName: string,
): string {
  const place = formatCountyName(countyName);
  if (stateSlug === DC_STATE_SLUG) return place;
  return `${place}, ${stateName}`;
}
