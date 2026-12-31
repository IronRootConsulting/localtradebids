import { countyMeta, countyTitle, META_MAX, TITLE_MAX } from "@/lib/seo";

/** First five Florida county pages for the Dec 31 SEO pass. Other counties stay unchanged. */
export const FEATURED_FLORIDA_COUNTY_SLUGS = [
  "palm-beach",
  "miami-dade",
  "hillsborough",
  "broward",
  "volusia",
] as const;

export type FeaturedFloridaCountySlug = (typeof FEATURED_FLORIDA_COUNTY_SLUGS)[number];

export type FeaturedCountyCopy = {
  title: string;
  meta: string;
  intro: string;
  siteworkHeading: string;
  gcHeading: string;
  sampleHeading: string;
  sampleLine: string;
};

/**
 * Ignatius fills these slots. Until then each value is a marked placeholder and
 * must not appear in rendered titles, meta, or page copy.
 */
export const FEATURED_FLORIDA_COUNTY_COPY: Record<FeaturedFloridaCountySlug, FeaturedCountyCopy> = {
  "palm-beach": {
    title: "{{IGNATIUS_COPY: palm-beach title}}",
    meta: "{{IGNATIUS_COPY: palm-beach meta}}",
    intro: "{{IGNATIUS_COPY: palm-beach intro}}",
    siteworkHeading: "{{IGNATIUS_COPY: palm-beach sitework heading}}",
    gcHeading: "{{IGNATIUS_COPY: palm-beach commercial GC heading}}",
    sampleHeading: "{{IGNATIUS_COPY: palm-beach sample heading}}",
    sampleLine: "{{IGNATIUS_COPY: palm-beach sample line}}",
  },
  "miami-dade": {
    title: "{{IGNATIUS_COPY: miami-dade title}}",
    meta: "{{IGNATIUS_COPY: miami-dade meta}}",
    intro: "{{IGNATIUS_COPY: miami-dade intro}}",
    siteworkHeading: "{{IGNATIUS_COPY: miami-dade sitework heading}}",
    gcHeading: "{{IGNATIUS_COPY: miami-dade commercial GC heading}}",
    sampleHeading: "{{IGNATIUS_COPY: miami-dade sample heading}}",
    sampleLine: "{{IGNATIUS_COPY: miami-dade sample line}}",
  },
  hillsborough: {
    title: "{{IGNATIUS_COPY: hillsborough title}}",
    meta: "{{IGNATIUS_COPY: hillsborough meta}}",
    intro: "{{IGNATIUS_COPY: hillsborough intro}}",
    siteworkHeading: "{{IGNATIUS_COPY: hillsborough sitework heading}}",
    gcHeading: "{{IGNATIUS_COPY: hillsborough commercial GC heading}}",
    sampleHeading: "{{IGNATIUS_COPY: hillsborough sample heading}}",
    sampleLine: "{{IGNATIUS_COPY: hillsborough sample line}}",
  },
  broward: {
    title: "{{IGNATIUS_COPY: broward title}}",
    meta: "{{IGNATIUS_COPY: broward meta}}",
    intro: "{{IGNATIUS_COPY: broward intro}}",
    siteworkHeading: "{{IGNATIUS_COPY: broward sitework heading}}",
    gcHeading: "{{IGNATIUS_COPY: broward commercial GC heading}}",
    sampleHeading: "{{IGNATIUS_COPY: broward sample heading}}",
    sampleLine: "{{IGNATIUS_COPY: broward sample line}}",
  },
  volusia: {
    title: "{{IGNATIUS_COPY: volusia title}}",
    meta: "{{IGNATIUS_COPY: volusia meta}}",
    intro: "{{IGNATIUS_COPY: volusia intro}}",
    siteworkHeading: "{{IGNATIUS_COPY: volusia sitework heading}}",
    gcHeading: "{{IGNATIUS_COPY: volusia commercial GC heading}}",
    sampleHeading: "{{IGNATIUS_COPY: volusia sample heading}}",
    sampleLine: "{{IGNATIUS_COPY: volusia sample line}}",
  },
};

const FEATURED_SET = new Set<string>(FEATURED_FLORIDA_COUNTY_SLUGS);

export function isFeaturedFloridaCounty(stateSlug: string, countySlug: string): boolean {
  return stateSlug === "florida" && FEATURED_SET.has(countySlug);
}

export function featuredCountyCopy(
  stateSlug: string,
  countySlug: string,
): FeaturedCountyCopy | undefined {
  if (!isFeaturedFloridaCounty(stateSlug, countySlug)) return undefined;
  return FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug];
}

/** Placeholder slots stay out of production output; a filled string is used only when it fits. */
export function filledIgnatiusCopy(value: string | undefined, max?: number): string | undefined {
  const text = (value ?? "").trim();
  if (!text || text.startsWith("{{IGNATIUS_COPY:")) return undefined;
  if (typeof max === "number" && text.length > max) return undefined;
  return text;
}

export function featuredCountyTitle(countyName: string, countySlug: string, stateCode = "FL"): string {
  const filled = filledIgnatiusCopy(
    FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.title,
    TITLE_MAX,
  );
  return filled ?? countyTitle(countyName, stateCode);
}

export function featuredCountyMeta(
  countyName: string,
  countySlug: string,
  hasStatewide: boolean,
  stateCode = "FL",
): string {
  const filled = filledIgnatiusCopy(
    FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.meta,
    META_MAX,
  );
  return filled ?? countyMeta(countyName, hasStatewide, stateCode);
}

export const FEATURED_TRADE_LINK_ORDER = [
  "sitework-heavy-civil",
  "commercial-general-contracting",
] as const;

/** Nearby featured counties that share a border, including pairs in different regions. */
export const FEATURED_COUNTY_BORDERS: Record<string, readonly string[]> = {
  "palm-beach": ["broward"],
  "miami-dade": ["broward"],
  hillsborough: [],
  broward: ["palm-beach", "miami-dade"],
  volusia: [],
};

export function featuredSiteworkHeading(countySlug: string): string {
  return (
    filledIgnatiusCopy(FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.siteworkHeading) ??
    "Sitework & Heavy Civil bids"
  );
}

export function featuredGcHeading(countySlug: string): string {
  return (
    filledIgnatiusCopy(FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.gcHeading) ??
    "Commercial General Contracting bids"
  );
}

export function featuredIntro(countySlug: string): string | undefined {
  return filledIgnatiusCopy(FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.intro);
}

export function featuredSampleHeading(countySlug: string): string | undefined {
  return filledIgnatiusCopy(
    FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.sampleHeading,
  );
}

export function featuredSampleLine(countySlug: string): string | undefined {
  return filledIgnatiusCopy(FEATURED_FLORIDA_COUNTY_COPY[countySlug as FeaturedFloridaCountySlug]?.sampleLine);
}

