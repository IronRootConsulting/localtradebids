/**
 * Display names for county-equivalent jurisdictions.
 * Census / export names already include Parish, Borough, Census Area,
 * Municipality, City, City and County, or County when that is the real unit.
 * Append " County" only when the stored name is a bare county name.
 *
 * Virginia stores two real counties as "Charles City" and "James City"
 * (County stripped). Independent cities are stored as "Richmond City",
 * "Baltimore City", "Carson City", and so on, and must not gain " County".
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

function hasCountyEquivalentSuffix(lower: string): boolean {
  return COUNTY_EQUIVALENT_SUFFIXES.some(
    (suffix) => lower === suffix || lower.endsWith(` ${suffix}`),
  );
}

export function formatCountyName(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return trimmed;
  const lower = trimmed.toLowerCase();
  if (COUNTIES_NAMED_WITH_CITY.has(lower)) return `${trimmed} County`;
  if (hasCountyEquivalentSuffix(lower)) return trimmed;
  return `${trimmed} County`;
}

/** Card / heading unit for a listing state. DC is not in the 50-state set. */
export function jurisdictionUnitLabel(stateSlug: string, count: number): string {
  if (stateSlug === "louisiana") return count === 1 ? "parish" : "parishes";
  if (stateSlug === "alaska") {
    return count === 1 ? "borough or census area" : "boroughs & census areas";
  }
  return count === 1 ? "county" : "counties";
}

export function jurisdictionSectionHeading(stateSlug: string): string {
  if (stateSlug === "louisiana") return "By parish";
  if (stateSlug === "alaska") return "By borough or census area";
  return "By county";
}

export function jurisdictionSearchNoun(stateSlug: string): string {
  if (stateSlug === "louisiana") return "parish";
  if (stateSlug === "alaska") return "borough or census area";
  return "county";
}

export function indefiniteArticle(word: string): "a" | "an" {
  return /^[aeiou]/i.test(word.trim()) ? "an" : "a";
}
