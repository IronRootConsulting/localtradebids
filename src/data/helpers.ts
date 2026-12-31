import {
  FLORIDA_COUNTIES, HOME_PUBLIC_PAGE, PUBLIC_PAGE_KEYS, REGIONS, STATE_SUMMARIES, STATES, TRADES,
  type Bid, type PublicPage, type PublicRow, type Region,
} from "./ltb";
import {
  countiesForStateSlug,
  HOME_STATE_SLUG,
  isHomeState,
  isListingStateSlug,
  LISTING_STATE_SLUGS,
  stateTradePath,
} from "./listingStates";
import { getLoadedPublicPage, getLoadedStatePages } from "./statePageCache";
import { HOMEPAGE_SAMPLE_IDS } from "./homepage-samples";
import { formatCountyName } from "../lib/countyName";

const PUBLIC_PAGE_KEY_SET = new Set(PUBLIC_PAGE_KEYS);

export const getCounty = (slug: string, stateSlug: string = HOME_STATE_SLUG) =>
  countiesForStateSlug(stateSlug).find((c) => c.slug === slug);
export const getTrade = (slug: string) => TRADES.find((t) => t.slug === slug);
export const getState = (slug: string) => STATES.find((s) => s.slug === slug);
export const countyLabel = (name: string) => formatCountyName(name);

/** Calendar date in America/New_York at build / module-eval time (YYYY-MM-DD). */
export function buildDateISO(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return `${y}-${m}-${d}`;
}

export const BUILD_DATE_ISO = buildDateISO();

/** Dated bids stay open through the due date. Blank and "Upon Contract" dues have no ISO date and stay open. */
export const isOpenBid = (bid: Bid, asOf: string = BUILD_DATE_ISO) =>
  !bid.dueDateISO || bid.dueDateISO >= asOf;

const dueSortKey = (bid: Bid) => bid.dueDateISO || "9999-99-99";

export const sortByDue = (bids: Bid[]) =>
  [...bids].sort(
    (a, b) => dueSortKey(a).localeCompare(dueSortKey(b)) || a.title.localeCompare(b.title),
  );

export const openBids = (bids: Bid[], asOf: string = BUILD_DATE_ISO) =>
  sortByDue(bids.filter((b) => isOpenBid(b, asOf)));

/* Public listing pages render Bede's export (per-state JSON) as-is. */

export type PageType = "home" | "county" | "trade" | "county_trade";
export type PageSample = {
  rows: Bid[];
  openCount: number;
  shownCount: number;
  moreCount: number;
  statewideCount: number;
  /** Bids inside openCount that are local to the page (localCount + statewideCount + unlistedCount = openCount). */
  localCount: number;
  /** Shown sample rows in the "In your area" section (rows before any statewide rows). */
  localRows: Bid[];
  /** Shown sample rows in the "Open statewide" section, labeled Statewide. */
  statewideRows: Bid[];
  /**
   * Bids inside openCount with no county listed ("Federal, location not listed" or
   * "<State> (county not listed)", SAM.gov badge Option A). Only home and statewide
   * trade pages have them; always 0 on county and county+trade pages.
   */
  unlistedCount: number;
  /** Shown unlisted rows (after local and statewide rows), each keeping its own label. */
  unlistedRows: Bid[];
};

export const HOME_PAGE_KEY = "home";

/** Florida home stays keyed "home"; other state homes use the state slug. */
export const stateHomePageKey = (stateSlug: string = HOME_STATE_SLUG) =>
  isHomeState(stateSlug) ? HOME_PAGE_KEY : stateSlug;

export const countyPageKey = (countySlug: string, stateSlug: string = HOME_STATE_SLUG) =>
  isHomeState(stateSlug) ? countySlug : `${stateSlug}/${countySlug}`;

export const tradePageKey = (tradeSlug: string, stateSlug: string = HOME_STATE_SLUG) =>
  isHomeState(stateSlug) ? tradeSlug : `${stateSlug}/${tradeSlug}`;

export const countyTradePageKey = (
  countySlug: string,
  tradeSlug: string,
  stateSlug: string = HOME_STATE_SLUG,
) =>
  isHomeState(stateSlug)
    ? `${countySlug}/${tradeSlug}`
    : `${stateSlug}/${countySlug}/${tradeSlug}`;

const TRADE_SLUGS = new Set(TRADES.map((t) => t.slug));

export function pageTypeOf(pageKey: string, stateSlug?: string): PageType {
  // Florida county keys have no state prefix; Florida's Washington County keys look like
  // Washington state keys, so a caller that knows the state passes it.
  if (stateSlug && isHomeState(stateSlug)) {
    if (pageKey === HOME_PAGE_KEY) return "home";
    const flParts = pageKey.split("/");
    if (flParts.length === 1) return TRADE_SLUGS.has(pageKey) ? "trade" : "county";
    return "county_trade";
  }
  if (pageKey === HOME_PAGE_KEY) return "home";
  if (isListingStateSlug(pageKey) && !isHomeState(pageKey)) return "home";
  const parts = pageKey.split("/");
  if (parts.length === 1) {
    return TRADE_SLUGS.has(pageKey) ? "trade" : "county";
  }
  if (parts.length === 2) {
    const [first, second] = parts;
    if (first && isListingStateSlug(first) && !isHomeState(first)) {
      return second && TRADE_SLUGS.has(second) ? "trade" : "county";
    }
    return "county_trade";
  }
  return "county_trade";
}

export const hasPublicPage = (pageKey: string, stateSlug?: string) => {
  if (stateSlug) {
    const pages = getLoadedStatePages(stateSlug);
    if (pages) return Object.prototype.hasOwnProperty.call(pages, pageKey);
    // Homepage search stays off the bid JSON files, so use the lean per-state key list.
    // Florida's "washington" must not match Washington State's "washington" home key.
    const summaryKeys = STATE_SUMMARIES[stateSlug]?.pageKeys;
    if (summaryKeys) return summaryKeys.includes(pageKey);
  }
  return PUBLIC_PAGE_KEY_SET.has(pageKey);
};

function countyByName(name: string) {
  const florida = FLORIDA_COUNTIES.find((x) => x.name === name);
  if (florida) return florida;
  for (const stateSlug of LISTING_STATE_SLUGS) {
    if (isHomeState(stateSlug)) continue;
    const hit = countiesForStateSlug(stateSlug).find((x) => x.name === name);
    if (hit) return hit;
  }
  return undefined;
}

export function rowToBid(r: PublicRow): Bid {
  const [title, agency, county, trade, due, url, id] = r;
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : "";
  const c = countyByName(county);
  return {
    id,
    title,
    agency,
    county,
    countySlug: c ? c.slug : "",
    trade,
    dueDate: due,
    dueDateISO: iso,
    sourceUrl: url,
  };
}

const EMPTY_SAMPLE: PageSample = {
  rows: [], openCount: 0, shownCount: 0, moreCount: 0, statewideCount: 0,
  localCount: 0, localRows: [], statewideRows: [], unlistedCount: 0, unlistedRows: [],
};

/**
 * One export page tuple to a PageSample. Older exports have 7 elements (no unlisted
 * section); the unlisted-county export adds statewide_shown and unlisted_count.
 * Rows are local, then statewide, then unlisted, in Bede's order.
 */
export function pageSampleFromTuple(page: PublicPage): PageSample {
  const [openCount, shownCount, moreCount, raw] = page;
  const statewideCount = page[4] ?? 0;
  const localShown = page[6] ?? raw.length;
  const statewideShown = page[7] ?? raw.length - localShown;
  const unlistedCount = page[8] ?? 0;
  const localCount = page[5] ?? openCount - statewideCount - unlistedCount;
  const rows = raw.map(rowToBid);
  return {
    rows, openCount, shownCount, moreCount, statewideCount, localCount,
    localRows: rows.slice(0, localShown),
    statewideRows: rows.slice(localShown, localShown + statewideShown),
    unlistedCount,
    unlistedRows: rows.slice(localShown + statewideShown),
  };
}

/**
 * Lookup into Bede's export. Rows keep Bede's order. A page missing from the export
 * has 0 open bids.
 */
export function getPageSample(pageKey: string, stateSlug?: string): PageSample {
  const page =
    pageKey === HOME_PAGE_KEY
      ? HOME_PUBLIC_PAGE
      : hasPublicPage(pageKey) || stateSlug
        ? getLoadedPublicPage(pageKey, stateSlug)
        : undefined;
  if (!page) return { ...EMPTY_SAMPLE, rows: [], localRows: [], statewideRows: [], unlistedRows: [] };
  return pageSampleFromTuple(page);
}

export type HomepageSampleBid = Bid & { stateCode: string };

export type HomepagePageSample = Omit<PageSample, "rows" | "localRows" | "statewideRows" | "unlistedRows"> & {
  rows: HomepageSampleBid[];
  localRows: HomepageSampleBid[];
  statewideRows: HomepageSampleBid[];
  unlistedRows: HomepageSampleBid[];
};

export type PublishedListing = {
  id: string;
  stateSlug: string;
  stateCode: string;
  row: PublicRow;
};

const HOMEPAGE_PREFERRED_TRADES = new Set(["sitework-heavy-civil", "commercial-general-contracting"]);
const STATE_CODE_BY_SLUG = new Map(STATES.map((s) => [s.slug, s.code]));

function publishedDueISO(due: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : "";
}

function isActivePublishedDue(due: string, asOf: string): boolean {
  const iso = publishedDueISO(due);
  return !iso || iso >= asOf;
}

function isCompletePublishedRow(row: PublicRow): boolean {
  const [title, agency, county, trade, , url, id] = row;
  return Boolean(id && title && agency && county && trade && url);
}

export function listingsFromStatePages(
  stateSlug: string,
  pages: Record<string, PublicPage>,
): PublishedListing[] {
  const stateCode = STATE_CODE_BY_SLUG.get(stateSlug) ?? "";
  const seen = new Set<string>();
  const listings: PublishedListing[] = [];
  for (const page of Object.values(pages)) {
    for (const row of page[3]) {
      const id = row[6];
      if (!id || seen.has(id)) continue;
      seen.add(id);
      listings.push({ id, stateSlug, stateCode, row });
    }
  }
  return listings;
}

/** Published listings from whatever state JSON pages are already loaded. */
export function listingsFromLoadedStates(
  slugs: readonly string[] = LISTING_STATE_SLUGS,
): PublishedListing[] {
  const listings: PublishedListing[] = [];
  for (const slug of slugs) {
    const pages = getLoadedStatePages(slug);
    if (pages) listings.push(...listingsFromStatePages(slug, pages));
  }
  return listings;
}

function listingIsUsable(listing: PublishedListing, asOf: string): boolean {
  return isCompletePublishedRow(listing.row) && isActivePublishedDue(listing.row[4], asOf);
}

function fallbackRank(
  listing: PublishedListing,
  usedStates: ReadonlySet<string>,
): [number, number, string, string] {
  const differentState = usedStates.has(listing.stateSlug) ? 0 : 1;
  const preferredTrade = HOMEPAGE_PREFERRED_TRADES.has(listing.row[3]) ? 1 : 0;
  return [differentState, preferredTrade, listing.stateSlug, listing.id];
}

function compareFallbackRank(
  a: [number, number, string, string],
  b: [number, number, string, string],
): number {
  return b[0] - a[0] || b[1] - a[1] || a[2].localeCompare(b[2]) || a[3].localeCompare(b[3]);
}

function pickHomepageFallback(
  listings: readonly PublishedListing[],
  usedIds: ReadonlySet<string>,
  usedStates: ReadonlySet<string>,
  asOf: string,
): PublishedListing | undefined {
  let best: PublishedListing | undefined;
  let bestRank: [number, number, string, string] | undefined;
  for (const listing of listings) {
    if (usedIds.has(listing.id) || !listingIsUsable(listing, asOf)) continue;
    // Fallback rows must come from a different state than the samples already chosen.
    if (usedStates.has(listing.stateSlug)) continue;
    const rank = fallbackRank(listing, usedStates);
    if (!bestRank || compareFallbackRank(rank, bestRank) < 0) {
      best = listing;
      bestRank = rank;
    }
  }
  return best;
}

function homepageSampleFromRows(rows: HomepageSampleBid[]): HomepagePageSample {
  return {
    rows,
    openCount: rows.length,
    shownCount: rows.length,
    moreCount: 0,
    statewideCount: 0,
    localCount: rows.length,
    localRows: rows,
    statewideRows: [],
    unlistedCount: 0,
    unlistedRows: [],
  };
}

/**
 * Look up homepage sample IDs in published listings. Present, active IDs are kept.
 * A missing or past-due ID is replaced with another active bid from a different
 * state, preferring sitework/civil or commercial GC. Unfilled slots are dropped.
 */
export function resolveHomepageSamples(
  listings: readonly PublishedListing[],
  asOf: string = BUILD_DATE_ISO,
  sampleIds: readonly string[] = HOMEPAGE_SAMPLE_IDS,
): HomepageSampleBid[] {
  const byId = new Map<string, PublishedListing>();
  for (const listing of listings) {
    if (!byId.has(listing.id)) byId.set(listing.id, listing);
  }

  const resolved: Array<PublishedListing | null> = sampleIds.map((id) => {
    const hit = byId.get(id);
    return hit && listingIsUsable(hit, asOf) ? hit : null;
  });

  const usedIds = new Set(resolved.filter((row): row is PublishedListing => row !== null).map((row) => row.id));
  const usedStates = new Set(
    resolved.filter((row): row is PublishedListing => row !== null).map((row) => row.stateSlug),
  );

  for (let i = 0; i < resolved.length; i++) {
    if (resolved[i]) continue;
    const pick = pickHomepageFallback(listings, usedIds, usedStates, asOf);
    if (!pick) continue;
    resolved[i] = pick;
    usedIds.add(pick.id);
    usedStates.add(pick.stateSlug);
  }

  return resolved
    .filter((row): row is PublishedListing => row !== null)
    .map((listing) => ({ ...rowToBid(listing.row), stateCode: listing.stateCode }));
}

/** Resolve homepage samples from the published state pages already in memory. */
export function getHomepageSample(
  asOf: string = BUILD_DATE_ISO,
  listings: readonly PublishedListing[] = listingsFromLoadedStates(),
): HomepagePageSample {
  return homepageSampleFromRows(resolveHomepageSamples(listings, asOf));
}

/** Load published state JSON, then resolve homepage samples by listing ID. */
export async function loadHomepageSample(asOf: string = BUILD_DATE_ISO): Promise<HomepagePageSample> {
  const { loadAllLiveStateData } = await import("./stateData");
  await loadAllLiveStateData();
  return getHomepageSample(asOf);
}

export const countiesWithBids = (stateSlug: string = HOME_STATE_SLUG) =>
  countiesForStateSlug(stateSlug).filter((c) => hasPublicPage(countyPageKey(c.slug, stateSlug), stateSlug));

export const tradesWithBidsIn = (countySlug: string, stateSlug: string = HOME_STATE_SLUG) =>
  TRADES.filter((t) => hasPublicPage(countyTradePageKey(countySlug, t.slug, stateSlug), stateSlug));

export const tradesWithStatewideBids = (stateSlug: string = HOME_STATE_SLUG) =>
  TRADES.filter((t) => hasPublicPage(tradePageKey(t.slug, stateSlug), stateSlug));

/** Path for a statewide trade page, served by /$state/trade/$trade. */
export const statewideTradePath = (tradeSlug: string, stateSlug: string = HOME_STATE_SLUG) =>
  stateTradePath(stateSlug, tradeSlug);

export const statewideTradeParams = (tradeSlug: string) =>
  ({ county: "trade", trade: tradeSlug }) as const;

export function formatDue(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || "Not listed";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return "Not listed";
  return `${m}/${d}/${y}`;
}

export function formatUpdated(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return "";
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const month = months[Number(m) - 1];
  if (!month) return "";
  return `${month} ${Number(d)}, ${y}, ET`;
}

export const regionForCounty = (countySlug: string): Region | undefined =>
  REGIONS.find((r) => r.countySlugs.includes(countySlug));

export const countiesInRegion = (region: Region) =>
  region.countySlugs
    .map((slug) => FLORIDA_COUNTIES.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

/** Up to 4 other counties in the same region with a public page (for a trade if given). */
export function nearbyCounties(
  countySlug: string,
  tradeSlug?: string,
  limit = 4,
  stateSlug: string = HOME_STATE_SLUG,
) {
  if (!isHomeState(stateSlug)) return [];
  const region = regionForCounty(countySlug);
  if (!region) return [];
  const others = region.countySlugs.filter((s) => s !== countySlug);
  const withBids = others.filter((s) =>
    hasPublicPage(
      tradeSlug ? countyTradePageKey(s, tradeSlug, stateSlug) : countyPageKey(s, stateSlug),
      stateSlug,
    ),
  );
  return withBids
    .slice(0, limit)
    .map((slug) => FLORIDA_COUNTIES.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
}


export const regionsByNumber = () =>
  [...REGIONS].sort((a, b) => a.number - b.number);
