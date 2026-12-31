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

/** Approved county-page copy. Sample heading and sample line render only when the trade picker flag is on. */
export const FEATURED_FLORIDA_COUNTY_COPY: Record<FeaturedFloridaCountySlug, FeaturedCountyCopy> = {
  "palm-beach": {
    title: "Palm Beach County, FL Construction Bids | LocalTradeBids",
    meta: "See open public construction bids in Palm Beach County, FL: sitework, paving, utility and commercial GC work, with due dates and official links.",
    intro:
      "If your crew works in Palm Beach County, LocalTradeBids shows public bids from agencies such as the Town of Palm Beach, the Village of Wellington and the Palm Beach County School District. Bids shown for this county have included the E-3 Waste Water Pump Station Improvements and the Old Mosquito Control Building demolition. Check the due date on any job you might price, then follow the link to the official notice, because LocalTradeBids doesn't host bid documents. Not affiliated with any government agency.",
    siteworkHeading: "Palm Beach County sitework, paving and utility bids",
    gcHeading: "Commercial building and construction-manager bids in Palm Beach County",
    sampleHeading: "Get a free weekly sample of bids for your work in Palm Beach County",
    sampleLine:
      "Choose your trade to get a free weekly sample that can match your trade and Palm Beach County, with no card needed.",
  },
  "miami-dade": {
    title: "Miami-Dade County, FL Construction Bids | LocalTradeBids",
    meta: "Browse open public construction bids in Miami-Dade County, FL for sitework, paving, utility and commercial GC work, with due dates and official links.",
    intro:
      "Contractors looking for public work in Miami-Dade County can find notices here from agencies such as the City of Hialeah, the City of Miami, the City of Coral Gables and FDOT District 6. If you do grading, excavation, paving or water and sewer work, look under Sitework & Heavy Civil. Each listing shows the agency, project title, trade and due date, along with a link to the official notice. Not affiliated with any government agency.",
    siteworkHeading: "Miami-Dade County grading, paving and utility bids",
    gcHeading: "Miami-Dade County commercial general contracting bids",
    sampleHeading: "See what a free weekly sample looks like for Miami-Dade County",
    sampleLine:
      "Tell us the kind of work your crew does, and your free weekly sample can match that trade and Miami-Dade County without ever turning into a paid plan.",
  },
  hillsborough: {
    title: "Hillsborough County, FL Construction Bids | LocalTradeBids",
    meta: "Open public construction bids in Hillsborough County, FL for sitework, paving, utility and commercial GC jobs. Due dates and official links included.",
    intro:
      "LocalTradeBids lists public bids in Hillsborough County from agencies such as the City of Tampa, Hillsborough County, Plant City and the Hillsborough County Aviation Authority (TPA). Work shown here has ranged from pump station resiliency improvements to an elevator system replacement and parking garage rehabilitation. If you'd like bids for your trades and area sent to you on Mondays, that's what the paid LocalTradeBids email does. Not affiliated with any government agency.",
    siteworkHeading: "Heavy civil, paving and utility bids in Hillsborough County",
    gcHeading: "Hillsborough County bids for commercial renovations and building repairs",
    sampleHeading: "Try a free weekly sample for the work you do in Hillsborough County",
    sampleLine:
      "Sign up for a free weekly sample that can match your trade and Hillsborough County, so you can see the bids before deciding whether to pay for a plan.",
  },
  broward: {
    title: "Broward County, FL Construction Bids | LocalTradeBids",
    meta: "Find open public construction bids in Broward County, FL covering sitework, paving, utility and commercial GC work. Check due dates and official links.",
    intro:
      "If you work in Broward County, this page lists public bids from agencies such as FDOT District 4, Broward County BOCC, the City of Pompano Beach, the City of Miramar and the City of Sunrise. Sitework & Heavy Civil covers jobs like site prep, roads, bridges, demolition and concrete work, while Commercial General Contracting includes new buildings, renovations and design-build projects. Open the official notice linked from a listing before you start putting together your price. Not affiliated with any government agency.",
    siteworkHeading: "Broward County bids for roads, paving and utilities",
    gcHeading: "Commercial new-build and design-build bids in Broward County",
    sampleHeading: "Get a free look at weekly Broward County bids",
    sampleLine:
      "Your free weekly sample can match the trade you pick and Broward County, and you won't need a card to get it.",
  },
  volusia: {
    title: "Volusia County, FL Construction Bids | LocalTradeBids",
    meta: "Review open public construction bids in Volusia County, FL: sitework, paving, utility and commercial GC projects, plus due dates and official links.",
    intro:
      "Paving and road crews working in Volusia County can check this page, where public listings have included 2027 Roadway Resurfacing and the Tomoka Landfill roadway improvement. The agencies shown include Volusia County, the City of Ormond Beach, the Town of Pierson and the Volusia County Industrial Development Authority. If you run a commercial general contracting business, our Commercial General Contracting category covers new buildings, renovations, building repairs, design-build and construction-manager projects, but not single-family homes or housing rehab. Not affiliated with any government agency.",
    siteworkHeading: "Volusia County road, paving and sitework bids",
    gcHeading: "Commercial construction and renovation bids in Volusia County",
    sampleHeading: "Try the free weekly sample for Volusia County",
    sampleLine:
      "Pick your trade and we'll send a free weekly sample that can match that trade and Volusia County, with no card required and no switch to a paid plan.",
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

/** Use filled copy only when it is present and within the SEO length cap. */
export function filledIgnatiusCopy(value: string | undefined, max?: number): string | undefined {
  const text = (value ?? "").trim();
  if (!text) return undefined;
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
