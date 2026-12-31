import { isUnlistedLabel, locationBadge } from "@/data/locationLabels";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  countiesWithBids,
  isOpenBid,
  statewideTradePath,
  tradesWithBidsIn,
  tradesWithStatewideBids,
  buildDateISO,
  regionForCounty,
  regionsByNumber,
  countyPageKey,
  HOME_PAGE_KEY,
  countyTradePageKey,
  formatDue,
  getPageSample,
  hasPublicPage,
  pageSampleFromTuple,
  pageTypeOf,
  sortByDue,
  stateHomePageKey,
  tradePageKey,
} from "@/data/helpers";
import {
  FLORIDA_COUNTIES,
  PUBLIC_PAGES_AS_OF,
  REGIONS,
  TRADES,
  type Bid,
  type PublicPage,
  type PublicRow,
} from "@/data/ltb";
import {
  countiesForStateSlug,
  isHomeState,
  liveListingStates,
} from "@/data/listingStates";
import {
  readAllPublicPageEntries,
  readStatePages,
  splitManifestPagesByState,
} from "./publicPages";

const PUBLIC_PAGE_ENTRIES = readAllPublicPageEntries();
import {
  PLANS,
  STATE_A_BUTTON_HELPER,
  STATE_A_PLANS_OPEN_SOON,
  STATE_B_BUTTON_HELPER,
  autorenewHtml,
} from "@/components/site/PricingCards";
import {
  MARKETING_OPT_IN_DEFAULT_CHECKED,
  MARKETING_OPT_IN_TEXT,
  MARKETING_OPT_IN_VERSION,
  SAMPLE_CONDITIONS,
  SAMPLE_CONSENT_OPT_IN,
  SAMPLE_DETAILS,
  SAMPLE_SUCCESS,
  HOME_PANEL_LINE,
  MoreForSubscribers,
  countLineText,
  statewideIncludedText,
  noOpenBidsText,
  moreForSubscribersText,
} from "@/components/site/ui";
import { FOOTER_AFFILIATION } from "@/components/site/Layout";
import {
  countyTitle,
  countyTradeMeta,
  countyTradeTitle,
  countyMeta,
  fitTitle,
  META_MAX,
  TITLE_MAX,
  statewideTradeTitle,
  statewideTradeMeta,
  robotsContent,
} from "@/lib/seo";
import { SITE, buildConsentLogPayload, sampleFilters } from "@/config/site";
import { CANCEL_FALLBACK_TEXT, CANCEL_STEPS_TEXT, PLAN_CHANGES_TEXT } from "@/routes/manage";
import { PRIVACY_HTML } from "@/routes/privacy";
import { COVERAGE_LINE } from "@/routes/how-it-works";
import { DELIVERY_LINE } from "@/components/site/PricingCards";
import { REFUND_HTML, TERMS_HTML, TERMS_LAST_UPDATED } from "@/routes/terms";

describe("trades and prices", () => {
  it("has the eight approved trades and slugs (Fire & Life Safety after Painting)", () => {
    expect(TRADES.map((t) => t.slug)).toEqual([
      "roofing",
      "electrical",
      "plumbing-hvac",
      "sitework-heavy-civil",
      "commercial-general-contracting",
      "landscaping",
      "painting",
      "fire-life-safety",
    ]);
    expect(TRADES.map((t) => t.name)).toEqual([
      "Roofing",
      "Electrical",
      "Plumbing & HVAC",
      "Sitework & Heavy Civil",
      "Commercial General Contracting",
      "Landscaping",
      "Painting",
      "Fire & Life Safety",
    ]);
  });

  it("has no General Construction slug or name", () => {
    const blob = JSON.stringify(TRADES);
    expect(blob).not.toMatch(/general-construction/i);
    expect(blob).not.toMatch(/General Construction/);
    expect(TRADES.map((t) => t.slug)).not.toContain("general-construction");
  });

  it("has approved prices 29/49/69/89 and no PROPOSED flag on plans", () => {
    expect(PLANS.map((p) => p.price)).toEqual([29, 49, 69, 89]);
    expect(JSON.stringify(PLANS)).not.toMatch(/PROPOSED/);
  });

  it("lists all 67 Florida counties", () => {
    expect(FLORIDA_COUNTIES).toHaveLength(67);
  });
});

describe("regions (Bede map)", () => {
  it("has 10 regions covering every Florida county once", () => {
    expect(REGIONS).toHaveLength(10);
    expect(regionsByNumber().map((r) => r.number)).toEqual([
      1, 2, 3, 4, 6, 7, 8, 9, 10, 11,
    ]);
    const slugs = REGIONS.flatMap((r) => r.countySlugs);
    expect(slugs).toHaveLength(67);
    expect(new Set(slugs).size).toBe(67);
    expect(regionForCounty("collier")?.name).toBe(
      "Southwest Florida Regional Planning Council",
    );
  });
});

describe("bid gate", () => {
  it("treats today or later as open, and hides past-due rows", () => {
    const today = "2026-11-17";
    const bid = (due: string): Bid => ({
      id: "x",
      title: "t",
      agency: "a",
      county: "Collier",
      countySlug: "collier",
      trade: "roofing",
      dueDate: due,
      dueDateISO: due,
      sourceUrl: "https://example.com",
    });
    expect(isOpenBid(bid("2026-11-17"), today)).toBe(true);
    expect(isOpenBid(bid("2026-11-18"), today)).toBe(true);
    expect(isOpenBid(bid("2026-11-16"), today)).toBe(false);
    const uponContract: Bid = { ...bid("Upon Contract"), dueDateISO: "" };
    expect(isOpenBid(uponContract, today)).toBe(true);
    expect(isOpenBid({ ...bid("Open/Continuous"), dueDateISO: "" }, today)).toBe(true);
    expect(isOpenBid({ ...bid(""), dueDateISO: "" }, today)).toBe(true);
    const dated = bid("2026-11-18");
    const openEnded: Bid = { ...bid("Upon Contract"), id: "upon", title: "Open until contracted", dueDateISO: "" };
    expect(sortByDue([openEnded, dated]).map((b) => b.id)).toEqual(["x", "upon"]);
    expect(formatDue("2026-11-18")).toBe("11/18/2026");
    expect(formatDue("")).toBe("Not listed");
  });

  it("builds statewide trade paths without ?trade=", () => {
    expect(statewideTradePath("roofing")).toBe("/florida/trade/roofing");
    expect(statewideTradePath("landscaping")).toBe("/florida/trade/landscaping");
  });
});

describe("SEO titles and metas", () => {
  it("fits titles to 60 characters for every county and trade", () => {
    for (const c of FLORIDA_COUNTIES) {
      expect(countyTitle(c.name).length).toBeLessThanOrEqual(TITLE_MAX);
      expect(countyTitle(c.name)).not.toMatch(/Official/i);
      expect(countyMeta(c.name).length).toBeLessThanOrEqual(META_MAX);
      expect(countyMeta(c.name, true).length).toBeLessThanOrEqual(META_MAX);
      expect(countyMeta(c.name, true)).toContain("plus statewide bids");
      for (const t of TRADES) {
        const title = countyTradeTitle(t, c.name);
        expect(title.length).toBeLessThanOrEqual(TITLE_MAX);
        expect(title).not.toMatch(/Official/i);
        expect(countyTradeMeta(t, c.name).length).toBeLessThanOrEqual(META_MAX);
        expect(countyTradeMeta(t, c.name, true).length).toBeLessThanOrEqual(META_MAX);
        expect(countyTradeMeta(t, c.name, true)).toContain("plus statewide");
      }
    }
    for (const t of TRADES) {
      expect(statewideTradeTitle(t).length).toBeLessThanOrEqual(TITLE_MAX);
      expect(statewideTradeMeta(t).length).toBeLessThanOrEqual(META_MAX);
    }
  });

  it("drops the brand when a county+trade title still exceeds 60", () => {
    const trade = TRADES.find((t) => t.slug === "plumbing-hvac")!;
    const title = countyTradeTitle(trade, "Hillsborough");
    expect(title).toBe("Hillsborough County, FL Plumbing & HVAC Bids");
    expect(title.length).toBeLessThanOrEqual(60);
  });

  it("returns noindex, follow for zero-bid pages when the site is not in draft", () => {
    const prev = SITE.draft;
    SITE.draft = false;
    expect(robotsContent(true)).toBe("noindex, follow");
    expect(robotsContent(false)).toBe("index, follow");
    SITE.draft = true;
    expect(robotsContent(true)).toBe("noindex, nofollow");
    SITE.draft = prev;
  });
});

describe("v5 copy strings (verbatim)", () => {
  it("matches sample-band lines from copy v5", () => {
    expect(SAMPLE_CONDITIONS).toBe(
      "No card needed, and it never turns into a paid plan. " +
        "Sample emails also include information about our paid plans.",
    );
    expect(SAMPLE_CONSENT_OPT_IN).toBe(
      "By signing up, you agree to get the free weekly sample by email. " +
        "Unsubscribe anytime with the link in any email. See our Privacy Policy.",
    );
    expect(SAMPLE_DETAILS).toBe(
      "Every Monday, around 7:30 AM ET: up to 10 of the newest open bids statewide, " +
        "across all eight trades. Only bids from sources we've cleared, and never " +
        "past-due bids. Free, with no purchase needed. Every sample email has an " +
        "unsubscribe link and our mailing address.",
    );
    expect(SAMPLE_SUCCESS).toBe(
      "You're signed up. Your first sample arrives Monday, around 7:30 AM ET.",
    );
    expect(MARKETING_OPT_IN_TEXT).toBe(
      "Also email me occasional news and plan updates from LocalTradeBids. " +
        "Optional. Unsubscribe anytime.",
    );
    expect(MARKETING_OPT_IN_VERSION).toBe("more-rev2-marketing-optin-v1");
  });

  it("matches the footer non-affiliation line (More rev3.7.1 fill sheet L6)", () => {
    expect(FOOTER_AFFILIATION).toBe(
      "LocalTradeBids is an independent service of IronRoot Consulting LLC. We are not a " +
        "government agency or an official bid portal, and we are not affiliated with " +
        "or endorsed by any agency we list. Agency names identify the source of each " +
        "notice and belong to their owners.",
    );
  });

  it("matches More rev2 State A prices line, A1, and Stripe helper", () => {
    expect(STATE_A_PLANS_OPEN_SOON).toBe(
      "Local Area $29, Multi-County $49, Statewide $69 and Multi-State $89 per month, billed monthly. Plans renew automatically every month until you cancel. This site is a preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details. Paid plans aren't open yet.",
    );
    expect(STATE_B_BUTTON_HELPER).toBe(
      "You'll check out on a page hosted by Stripe.",
    );
    expect(autorenewHtml(29)).toContain("$29 per month, billed monthly.");
    expect(autorenewHtml(49)).toContain("$49 per month, billed monthly.");
    expect(autorenewHtml(69)).toContain(
      "Renews automatically every month at this price until you cancel.",
    );
    expect(autorenewHtml(29)).not.toContain("$[29 / 49 / 69 / 89]");
    expect(autorenewHtml(29)).toMatch(/Refund Policy<\/a>\.$/);
  });

  it("plan-change and cancel wording (More rev3.7.1 fill sheet L9: no preferences link)", () => {
    expect(PLAN_CHANGES_TEXT).toContain("Upgrades take effect right away");
    expect(PLAN_CHANGES_TEXT).toContain(
      "Downgrades take effect on your next billing date",
    );
    expect(PLAN_CHANGES_TEXT).toContain("no credit or refund is given for the change");
    expect(PLAN_CHANGES_TEXT).not.toContain("[PLACEHOLDER");
    expect(PLAN_CHANGES_TEXT).toContain(
      "To change your area or trades within your plan, reply to any digest email or write to support@localtradebids.com.",
    );
    expect(PLAN_CHANGES_TEXT).not.toContain("[PENDING Andrew: downgrade credits]");
    expect(CANCEL_STEPS_TEXT).toContain(
      "Open the link and click Cancel subscription.",
    );
    expect(CANCEL_FALLBACK_TEXT).toContain("We'll cancel within 2 business days");
  });

  it("go-live: checkout on, live payment links set, live portal URL set", () => {
    expect(SITE.checkoutLive).toBe(true);
    expect(SITE.checkoutEndpoint).toBe(
      "https://ltb-checkout.ironrootconsulting.workers.dev/checkout",
    );
    expect(SITE).not.toHaveProperty("paymentLinks");
    expect(SITE.billingPortalUrl).toBe("https://billing.stripe.com/p/login/eVqdRbctF1OJ4jma5N0kE00");
  });
});

describe("fitTitle helper", () => {
  it("prefers the full title when it already fits", () => {
    const s = "Short title | LocalTradeBids";
    expect(fitTitle(s, "X | LocalTradeBids")).toBe(s);
  });
});

describe("build date", () => {
  it("formats YYYY-MM-DD in America/New_York", () => {
    expect(buildDateISO(new Date("2026-11-17T12:00:00-05:00"))).toBe("2026-11-17");
  });
});

describe("consent log", () => {
  it("builds a payload with all 10 Google Form entry fields", () => {
    const body = buildConsentLogPayload({
      email: "you@company.com",
      marketingChecked: false,
      checkboxText: MARKETING_OPT_IN_TEXT,
      textVersion: MARKETING_OPT_IN_VERSION,
      formName: "sample-band",
      pageUrl: "https://localtradebids.com/",
    });
    const ids = SITE.consentLogEntries;
    expect(body.get(ids.email)).toBe("you@company.com");
    expect(body.get(ids.marketingOptIn)).toBe("unchecked");
    expect(body.get(ids.checkboxText)).toBe(MARKETING_OPT_IN_TEXT);
    expect(body.get(ids.textVersion)).toBe(MARKETING_OPT_IN_VERSION);
    expect(body.get(ids.formName)).toBe("sample-band");
    expect(body.get(ids.pageUrl)).toBe("https://localtradebids.com/");
    expect([...body.keys()].sort()).toEqual(
      Object.values(ids).slice().sort(),
    );
    expect([...body.keys()]).toHaveLength(10);
    expect(body.get(ids.schema)).toBe("v2");
    expect(body.get(ids.state)).toBe("");
    const checked = buildConsentLogPayload({
      email: "you@company.com",
      marketingChecked: true,
      checkboxText: MARKETING_OPT_IN_TEXT,
      textVersion: MARKETING_OPT_IN_VERSION,
      formName: "coming-soon-waitlist",
      pageUrl: "https://localtradebids.com/coming-soon",
    });
    expect(checked.get(ids.marketingOptIn)).toBe("checked");
  });

  it("records sample trade/county with all/any sentinels, checked or not (Bede format)", () => {
    expect(sampleFilters("GA", "", "")).toEqual({ state: "GA", trades: "all", county: "any" });
    expect(sampleFilters("DC", "roofing", "miami-dade")).toEqual({
      state: "DC",
      trades: "roofing",
      county: "miami-dade",
    });
    const ids = SITE.consentLogEntries;
    for (const marketingChecked of [false, true]) {
      const body = buildConsentLogPayload({
        email: "test@example.com",
        marketingChecked,
        checkboxText: MARKETING_OPT_IN_TEXT,
        textVersion: MARKETING_OPT_IN_VERSION,
        formName: "sample-band",
        pageUrl: "https://localtradebids.com/",
        ...sampleFilters("GA", "plumbing-hvac", "st-johns"),
      });
      expect(body.get(ids.formName)).toBe("sample-band");
      expect(body.get(ids.state)).toBe("GA");
      expect(body.get(ids.trades)).toBe("plumbing-hvac");
      expect(body.get(ids.county)).toBe("st-johns");
      expect(body.get(ids.schema)).toBe("v2");
      expect(body.get(ids.marketingOptIn)).toBe(marketingChecked ? "checked" : "unchecked");
    }
    for (const id of Object.values(ids)) expect(id).toMatch(/^entry\.\d+$/);
  });

  it("dropdown values are valid Bede slugs", () => {
    const ok = /^[a-z]+(-[a-z]+)*$/;
    expect(TRADES.every((t) => ok.test(t.slug))).toBe(true);
    expect(FLORIDA_COUNTIES.every((c) => ok.test(c.slug))).toBe(true);
    expect(FLORIDA_COUNTIES).toHaveLength(67);
  });

  it("keeps the marketing checkbox unchecked by default", () => {
    expect(MARKETING_OPT_IN_DEFAULT_CHECKED).toBe(false);
  });
});

describe("trade scope lines", () => {
  it("has a v5 scope line for every trade", () => {
    expect(TRADES.every((tr) => tr.scope.length > 0)).toBe(true);
    expect(TRADES.find((tr) => tr.slug === "landscaping")?.scope).toContain(
      "Not landscape architecture or design",
    );
    expect(TRADES.find((tr) => tr.slug === "painting")?.scope).toContain(
      "pressure washing",
    );
  });
});

describe("Landscaping blurb v1 (Andrew approved 7:28 AM ET Nov 18, Ignatius sha 52ec7d1e)", () => {
  it("uses the approved text verbatim", () => {
    expect(TRADES.find((tr) => tr.slug === "landscaping")?.scope).toBe(
      "Mowing, edging, planting, mulch, lawn care and grounds maintenance, plus tree trimming and removal, right-of-way vegetation and debris clearing, and herbicide spraying. Not landscape architecture or design, pest control, tree sales, or equipment, plant, mulch, tree and herbicide purchases (supply only).",
    );
  });
});

describe("Fire & Life Safety 8th trade copy v2.1 (Andrew approved 8:09 AM ET Nov 18, Ignatius sha 2d40c175)", () => {
  const SCOPE =
    "Fire alarm, fire sprinkler, standpipe and fire suppression systems, including kitchen hood suppression, plus fire extinguisher service: installation, repair, replacement, inspection, testing, maintenance and fire alarm monitoring. Not design, engineering, consulting or plan-review contracts, fire stations, fire apparatus or vehicles, hydrants, lawn or irrigation sprinklers, security alarm monitoring, or equipment and extinguisher purchases (supply only).";
  const fls = TRADES.find((tr) => tr.slug === "fire-life-safety");
  it("uses the Option B scope line verbatim, without the bold label", () => {
    expect(fls?.scope).toBe(SCOPE);
    expect(fls?.scope).not.toContain("Fire & Life Safety:");
    expect(fls?.scope).not.toMatch(/emergency lighting/i);
  });
  it("keeps Fire & Life Safety everywhere except the SEO title short form", () => {
    expect(fls?.name).toBe("Fire & Life Safety");
    expect(fls?.lc).toBe("fire and life safety");
    expect(fls?.lcShort).toBe("fire and life safety");
    expect(fls?.shortName).toBe("Fire Safety");
    expect(fls?.sheetKey).toBe("fire_life_safety");
    expect(TRADES.indexOf(fls!)).toBe(TRADES.findIndex((t) => t.slug === "painting") + 1);
  });
  it("statewide page SEO: 58-char title, 154-char meta", () => {
    expect(statewideTradeTitle(fls!)).toBe("Florida Fire & Life Safety Bids by County | LocalTradeBids");
    expect(statewideTradeMeta(fls!)).toBe(
      "Public fire and life safety bids from government agencies across Florida, listed by county with due dates and official links. Get a weekly email.",
    );
  });
  it("county+trade titles fit 60 for all 67 counties (Fire Safety short form only when needed)", () => {
    for (const c of FLORIDA_COUNTIES) {
      const t = countyTradeTitle(fls!, c.name);
      expect(t.length).toBeLessThanOrEqual(60);
      if (!t.includes("Fire & Life Safety")) expect(t).toContain("Fire Safety");
    }
  });
});

type ExportRow = { opportunity_id: string; url: string };
type ExportPage = {
  page_key: string;
  open_count: number;
  shown_count: number;
  more_count: number;
  statewide_count?: number;
  local_count?: number;
  unlisted_count?: number;
  local_rows?: ExportRow[];
  statewide_rows?: ExportRow[];
  unlisted_rows?: ExportRow[];
};
type ExportSnapshot = {
  as_of: string;
  exported_rows: number;
  open: number;
  statewide: number;
  page_count: number;
  per_trade: Record<string, number>;
  pages: ExportPage[];
};
// In-repo snapshot written next to ltb.ts by capbuild/gen_public_pages.py. Never an absolute box path.
const SNAPSHOT = JSON.parse(readFileSync(new URL("../data/ltb-export-manifest.json", import.meta.url), "utf8")) as ExportSnapshot;
const EXPORT = SNAPSHOT;
const MANIFEST = SNAPSHOT;
const exp = (key: string) => EXPORT.pages.find((p) => p.page_key === key);
const TRADE_SLUGS = new Set(TRADES.map((t) => t.slug));
const LIVE_LISTING_STATES = liveListingStates();

function liveRoutePageKeys(): Set<string> {
  const keys = new Set<string>();
  for (const state of LIVE_LISTING_STATES) {
    keys.add(stateHomePageKey(state.slug));
    for (const trade of TRADES) keys.add(tradePageKey(trade.slug, state.slug));
    for (const county of countiesForStateSlug(state.slug)) {
      keys.add(countyPageKey(county.slug, state.slug));
      for (const trade of TRADES) keys.add(countyTradePageKey(county.slug, trade.slug, state.slug));
    }
  }
  return keys;
}

/** Canonical county of a live listing state, Statewide, an unlisted label, or a slash-joined county list (CFTOD is Orange/Osceola). */
function isLiveStateBidCounty(county: string, stateSlug: string): boolean {
  const names = new Set(countiesForStateSlug(stateSlug).map((c) => c.name));
  if (county === "Statewide" || isUnlistedLabel(county) || names.has(county)) return true;
  const parts = county.split("/");
  return parts.length >= 2 && parts.every((name) => names.has(name));
}

function perTradeManifestKey(stateSlug: string, tradeSlug: string): string {
  return isHomeState(stateSlug) ? tradeSlug : `${stateSlug}/${tradeSlug}`;
}

const UPON_CONTRACT_DUE = "Upon Contract";
const OPEN_ENDED_DUES = new Set(["", UPON_CONTRACT_DUE, "Open/Continuous"]);

/** A dated bid is active on the export date. Blank and verbatim open-ended dues stay open. */
function isActiveListingDue(due: string, asOf: string): boolean {
  if (OPEN_ENDED_DUES.has(due)) return true;
  return /^\d{4}-\d{2}-\d{2}$/.test(due) && due >= asOf;
}

function isHttpUrl(url: string): boolean {
  try {
    const protocol = new URL(url).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

const shownRows = (page: ExportPage): ExportRow[] => [
  ...(page.local_rows ?? []),
  ...(page.statewide_rows ?? []),
  ...(page.unlisted_rows ?? []),
];

const EMPTY_SAMPLE = {
  rows: [],
  openCount: 0,
  shownCount: 0,
  moreCount: 0,
  statewideCount: 0,
  localCount: 0,
  localRows: [],
  statewideRows: [],
  unlistedCount: 0,
  unlistedRows: [],
};

const fixtureRow = (
  title: string,
  agency: string,
  county: string,
  trade: string,
  id: string,
): PublicRow => [title, agency, county, trade, "2027-06-01", `https://example.gov/bids/${id}`, id];

describe("public pages render Bede's export as-is (checked against the export JSON and manifest, local and statewide sections)", () => {
  const entries = PUBLIC_PAGE_ENTRIES;
  const tradeSlugs = new Set(TRADES.map((t) => t.slug));
  const allowedPageKeys = liveRoutePageKeys();
  const more = (n?: number) => MoreForSubscribers({ more: n });
  const exportByState = splitManifestPagesByState(EXPORT.pages);
  const pageId = (state: string, key: string) => `${state}:${key}`;

  it("has the export page count and row count as of the export date", () => {
    expect(PUBLIC_PAGES_AS_OF).toBe(EXPORT.as_of);
    expect(entries).toHaveLength(MANIFEST.page_count);
    expect(entries).toHaveLength(EXPORT.pages.length);
    expect(entries.reduce((n, e) => n + getPageSample(e.key, e.state).rows.length, 0)).toBe(EXPORT.exported_rows);
  });

  it("statewide_count never exceeds open_count; local rows come before Statewide rows", () => {
    for (const e of entries) {
      const s = getPageSample(e.key, e.state);
      expect(s.statewideCount).toBeGreaterThanOrEqual(0);
      expect(s.statewideCount).toBeLessThanOrEqual(s.openCount);
      const t = pageTypeOf(e.key, e.state);
      if (t === "county" || t === "county_trade") {
        const firstSw = s.rows.findIndex((r) => r.county === "Statewide");
        if (firstSw >= 0) expect(s.rows.slice(firstSw).every((r) => r.county === "Statewide")).toBe(true);
        // SAM.gov badge Option A: no unlisted bids on county or county+trade pages.
        expect(s.unlistedCount).toBe(0);
        expect(s.unlistedRows).toEqual([]);
      }
    }
  });

  it("sections: local rows then statewide rows, counts add up, Statewide label only in the statewide section", () => {
    for (const e of entries) {
      const s = getPageSample(e.key, e.state);
      expect(s.localCount + s.statewideCount + s.unlistedCount).toBe(s.openCount);
      expect([...s.localRows, ...s.statewideRows, ...s.unlistedRows]).toEqual(s.rows);
      expect(s.statewideRows.every((r) => r.county === "Statewide")).toBe(true);
      expect(s.localRows.every((r) => r.county !== "Statewide" && !isUnlistedLabel(r.county))).toBe(true);
      expect(s.unlistedRows.every((r) => isUnlistedLabel(r.county))).toBe(true);
    }
  });

  it("page keys match route slugs", () => {
    expect(LIVE_LISTING_STATES.length).toBeGreaterThan(0);
    for (const e of entries) {
      const k = e.key;
      const stateSlug = e.state;
      expect(allowedPageKeys.has(k), pageId(stateSlug, k)).toBe(true);
      const t = pageTypeOf(k, stateSlug);
      expect(LIVE_LISTING_STATES.some((s) => s.slug === stateSlug), k).toBe(true);
      const countySlugs = new Set(countiesForStateSlug(stateSlug).map((c) => c.slug));
      if (t === "home") expect(k).toBe(stateHomePageKey(stateSlug));
      if (t === "county") {
        const countySlug = isHomeState(stateSlug) ? k : (k.split("/")[1] ?? "");
        expect(countySlugs.has(countySlug), k).toBe(true);
      }
      if (t === "trade") {
        const tradeSlug = isHomeState(stateSlug) ? k : (k.split("/")[1] ?? "");
        expect(tradeSlugs.has(tradeSlug), k).toBe(true);
      }
      if (t === "county_trade") {
        const parts = k.split("/");
        const countySlug = isHomeState(stateSlug) ? (parts[0] ?? "") : (parts[1] ?? "");
        const tradeSlug = isHomeState(stateSlug) ? (parts[1] ?? "") : (parts[2] ?? "");
        expect(countySlugs.has(countySlug), k).toBe(true);
        expect(tradeSlugs.has(tradeSlug), k).toBe(true);
      }
    }
  });

  it("every page shows shown_count rows and more = open - shown", () => {
    for (const e of entries) {
      const s = getPageSample(e.key, e.state);
      expect(s.rows).toHaveLength(s.shownCount);
      expect(s.moreCount).toBe(s.openCount - s.shownCount);
      expect(s.shownCount).toBe(Math.min(3, Math.max(1, Math.floor(s.openCount / 2))));
      if (s.moreCount > 0) {
        expect(more(s.moreCount)).not.toBeNull();
        expect(moreForSubscribersText(s.moreCount)).toBe(
          `+${s.moreCount} more open bids for subscribers.`,
        );
      } else {
        expect(more(s.moreCount)).toBeNull();
      }
    }
  });

  it("every page sample matches its export record, in Bede's order", () => {
    const jsonIds = entries.map((e) => pageId(e.state, e.key)).sort();
    const exportIds = LIVE_LISTING_STATES.flatMap((state) =>
      (exportByState[state.slug] ?? []).map((p) => pageId(state.slug, p.page_key)),
    ).sort();
    expect(jsonIds).toEqual(exportIds);
    for (const state of LIVE_LISTING_STATES) {
      for (const e of exportByState[state.slug] ?? []) {
        const s = getPageSample(e.page_key, state.slug);
        const listed = shownRows(e);
        const label = pageId(state.slug, e.page_key);
        expect([s.openCount, s.shownCount, s.moreCount], label).toEqual([
          e.open_count,
          e.shown_count,
          e.more_count,
        ]);
        expect(s.statewideCount, label).toBe(e.statewide_count ?? 0);
        expect(s.localCount, label).toBe(e.local_count ?? 0);
        expect(s.unlistedCount, label).toBe(e.unlisted_count ?? 0);
        expect(s.rows.map((r) => r.id), label).toEqual(listed.map((r) => r.opportunity_id));
        expect(s.rows.map((r) => r.sourceUrl), label).toEqual(listed.map((r) => r.url));
        expect(s.localRows, label).toHaveLength(e.local_rows?.length ?? 0);
        expect(s.statewideRows, label).toHaveLength(e.statewide_rows?.length ?? 0);
      }
    }
  });

  it("every listed bid is an active notice for a live listing state with a valid URL", () => {
    for (const e of entries) {
      for (const r of getPageSample(e.key, e.state).rows) {
        expect(r.title.length, e.key).toBeGreaterThan(0);
        expect(r.agency.length, e.key).toBeGreaterThan(0);
        expect(r.id.length, e.key).toBeGreaterThan(0);
        expect(TRADE_SLUGS.has(r.trade), `${e.key} ${r.trade}`).toBe(true);
        expect(isLiveStateBidCounty(r.county, e.state), `${e.key} ${r.county}`).toBe(true);
        expect(isActiveListingDue(r.dueDate, PUBLIC_PAGES_AS_OF), `${e.state}/${e.key} ${r.id} ${r.dueDate}`).toBe(true);
        expect(isOpenBid({ ...r }, PUBLIC_PAGES_AS_OF), `${e.key} ${r.id}`).toBe(true);
        if (OPEN_ENDED_DUES.has(r.dueDate) && r.dueDate !== "") {
          expect(r.dueDateISO, `${e.key} ${r.id}`).toBe("");
          expect(r.dueDateISO ? formatDue(r.dueDateISO) : r.dueDate || "Not listed").toBe(r.dueDate);
        }
        expect(isHttpUrl(r.sourceUrl), `${e.key} ${r.sourceUrl}`).toBe(true);
      }
    }
  });

  it("a multi-county label stays a local row, never Statewide", () => {
    for (const e of entries) {
      const s = getPageSample(e.key, e.state);
      for (const r of s.rows) {
        if (!r.county.includes("/") || isUnlistedLabel(r.county)) continue;
        expect(s.localRows, `${e.key} ${r.id}`).toContain(r);
        expect(r.county, e.key).not.toBe("Statewide");
        expect(locationBadge(r.county), e.key).toBe("");
      }
    }
  });

  it("a page missing from the export has 0 open bids (no-bids text path)", () => {
    expect(hasPublicPage("no-such-county/no-such-trade")).toBe(false);
    expect(getPageSample(countyTradePageKey("no-such-county", "no-such-trade"))).toEqual(EMPTY_SAMPLE);
    expect(getPageSample(countyPageKey("no-such-county"), "florida")).toEqual(EMPTY_SAMPLE);
    for (const state of LIVE_LISTING_STATES) {
      for (const c of countiesForStateSlug(state.slug)) {
        const countyKey = countyPageKey(c.slug, state.slug);
        if (!hasPublicPage(countyKey, state.slug)) {
          expect(getPageSample(countyKey, state.slug), countyKey).toEqual(EMPTY_SAMPLE);
        }
        for (const t of TRADES) {
          const key = countyTradePageKey(c.slug, t.slug, state.slug);
          if (!hasPublicPage(key, state.slug)) expect(getPageSample(key, state.slug).openCount, key).toBe(0);
        }
      }
    }
  });

  it("statewide trade pages follow the export's per-trade counts", () => {
    for (const state of LIVE_LISTING_STATES) {
      const statePages = exportByState[state.slug] ?? [];
      const tradePages = statePages.filter((p) => {
        if (isHomeState(state.slug)) return !p.page_key.includes("/") && tradeSlugs.has(p.page_key);
        const prefix = `${state.slug}/`;
        if (!p.page_key.startsWith(prefix)) return false;
        const rest = p.page_key.slice(prefix.length);
        return !rest.includes("/") && tradeSlugs.has(rest);
      });
      expect(tradesWithStatewideBids(state.slug).map((t) => t.slug).sort(), state.slug).toEqual(
        tradePages.map((p) => (isHomeState(state.slug) ? p.page_key : p.page_key.slice(state.slug.length + 1))).sort(),
      );
      for (const t of TRADES) {
        const recorded = MANIFEST.per_trade[perTradeManifestKey(state.slug, t.slug)] ?? 0;
        expect(getPageSample(tradePageKey(t.slug, state.slug), state.slug).openCount, `${state.slug}/${t.slug}`).toBe(recorded);
        const pageKey = tradePageKey(t.slug, state.slug);
        expect(tradePages.find((p) => p.page_key === pageKey)?.open_count ?? 0, pageKey).toBe(recorded);
      }
    }
  });

  it("county trade links and the county list follow the export", () => {
    for (const state of LIVE_LISTING_STATES) {
      const stateKeys = (exportByState[state.slug] ?? []).map((p) => p.page_key);
      for (const c of countiesForStateSlug(state.slug)) {
        const prefix = `${countyPageKey(c.slug, state.slug)}/`;
        const fromExport = stateKeys
          .filter((k) => k.startsWith(prefix))
          .map((k) => k.slice(prefix.length))
          .sort();
        expect(tradesWithBidsIn(c.slug, state.slug).map((t) => t.slug).sort(), `${state.slug}/${c.slug}`).toEqual(
          fromExport,
        );
      }
      const countyPages = stateKeys
        .filter((k) => countiesForStateSlug(state.slug).some((c) => countyPageKey(c.slug, state.slug) === k))
        .sort();
      expect(
        countiesWithBids(state.slug)
          .map((c) => countyPageKey(c.slug, state.slug))
          .sort(),
        state.slug,
      ).toEqual(countyPages);
    }
  });

  it("keeps /washington/ as Washington State and Florida Washington County on /florida/washington/", () => {
    expect(pageTypeOf("washington")).toBe("home");
    expect(pageTypeOf("washington", "washington")).toBe("home");
    expect(pageTypeOf("washington", "florida")).toBe("county");
    expect(pageTypeOf("washington/sitework-heavy-civil", "florida")).toBe("county_trade");
    expect(getPageSample("washington", "washington").openCount).toBe(
      (exportByState["washington"] ?? []).find((p) => p.page_key === "washington")?.open_count ?? 0,
    );
    expect(hasPublicPage("washington", "washington")).toBe(
      Object.prototype.hasOwnProperty.call(readStatePages("washington"), "washington"),
    );
    expect(hasPublicPage("washington", "florida")).toBe(
      Object.prototype.hasOwnProperty.call(readStatePages("florida"), "washington"),
    );
    const floridaWashington = getPageSample("washington", "florida");
    const washingtonState = getPageSample("washington", "washington");
    if (floridaWashington.openCount > 0 && washingtonState.openCount > 0) {
      expect(floridaWashington.rows.map((r) => r.id)).not.toEqual(washingtonState.rows.map((r) => r.id));
    }
  });
});

describe("listing rules with a synthetic export (no live bid required)", () => {
  const CFTOD = "Central Florida Tourism Oversight District";
  const CFTOD_COUNTY = "Orange/Osceola";

  it("a CFTOD bid maps to the Orange and Osceola pages as a local row, not Statewide", () => {
    const slugs = CFTOD_COUNTY.split("/").map((name) => FLORIDA_COUNTIES.find((c) => c.name === name)?.slug);
    expect(slugs).toEqual(["orange", "osceola"]);
    const cftod = fixtureRow("District roadway lighting", CFTOD, CFTOD_COUNTY, "electrical", "cftod-fixture");
    const statewide = fixtureRow(
      "Statewide roof maintenance",
      "Florida Department of Corrections (FDC)",
      "Statewide",
      "roofing",
      "sw-fixture",
    );
    const leonOnly = fixtureRow("Leon courthouse roof", "Leon County", "Leon", "roofing", "leon-fixture");
    // Same shape the export writes onto each mapped county page: the shared bid, then Statewide rows.
    const mapped: PublicPage = [2, 2, 0, [cftod, statewide], 1, 1, 1];
    const pages: Record<string, PublicPage> = {
      orange: mapped,
      osceola: mapped,
      leon: [1, 1, 0, [leonOnly], 0, 1, 1],
    };
    for (const slug of ["orange", "osceola"]) {
      const page = pages[slug];
      if (!page) throw new Error(slug);
      const s = pageSampleFromTuple(page);
      const hit = s.localRows.find((r) => r.agency === CFTOD);
      expect(hit?.county, slug).toBe(CFTOD_COUNTY);
      expect(hit?.id, slug).toBe("cftod-fixture");
      expect(s.statewideRows.map((r) => r.id), slug).toEqual(["sw-fixture"]);
      expect(s.localRows.some((r) => r.county === "Statewide"), slug).toBe(false);
      expect(isUnlistedLabel(hit?.county ?? ""), slug).toBe(false);
      expect(locationBadge(hit?.county ?? ""), slug).toBe("");
    }
    const leon = pages["leon"];
    if (!leon) throw new Error("leon");
    expect(pageSampleFromTuple(leon).rows.some((r) => r.agency === CFTOD)).toBe(false);
  });

  it("a 1-of-1 page shows its row and no more line", () => {
    const only = fixtureRow("One roof", "Leon County", "Leon", "roofing", "one-1");
    const s = pageSampleFromTuple([1, 1, 0, [only], 0, 1, 1]);
    expect([s.openCount, s.shownCount, s.moreCount]).toEqual([1, 1, 0]);
    expect(s.rows).toHaveLength(1);
    expect(s.rows[0]?.id).toBe("one-1");
    expect(MoreForSubscribers({ more: s.moreCount })).toBeNull();
  });

  it("a county page with no local bids shows only labeled Statewide rows", () => {
    const rows = ["a", "b", "c"].map((id) =>
      fixtureRow("Statewide job " + id, "Department of State (DOS)", "Statewide", "landscaping", id),
    );
    const s = pageSampleFromTuple([10, 3, 7, rows, 10, 0, 0]);
    expect([s.openCount, s.statewideCount, s.localCount]).toEqual([10, 10, 0]);
    expect(s.localRows).toHaveLength(0);
    expect(s.statewideRows).toHaveLength(3);
    expect(s.rows.every((r) => r.county === "Statewide")).toBe(true);
    expect(moreForSubscribersText(s.moreCount)).toBe("+7 more open bids for subscribers.");
    expect(MoreForSubscribers({ more: s.moreCount })).not.toBeNull();
  });
});

describe("count line grammar", () => {
  const u = "November 17, 2026, ET";
  it("uses singular bid for a count of 1", () => {
    expect(countLineText(1, u)).toBe("1 open bid listed as of November 17, 2026, ET.");
    expect(countLineText(1, u, "roofing")).toBe("1 open roofing bid as of November 17, 2026, ET.");
  });
  it("keeps plural for other counts", () => {
    expect(countLineText(2, u)).toBe("2 open bids listed as of November 17, 2026, ET.");
    expect(countLineText(7, u)).toBe("7 open bids listed as of November 17, 2026, ET.");
    expect(countLineText(20, u, "roofing")).toBe("20 open roofing bids as of November 17, 2026, ET.");
  });
  it("statewide note is singular, plural, or empty", () => {
    expect(statewideIncludedText(1)).toBe("This includes 1 statewide bid, labeled Statewide.");
    expect(statewideIncludedText(4)).toBe("This includes 4 statewide bids, labeled Statewide.");
    expect(statewideIncludedText(0)).toBe("");
  });
});

describe("legal pages: More weekly-only (Terms rev3.8.1, Privacy rev3.7.7, Refund rev3.7.6)", () => {
  it("Terms 2.1 is weekly only, with no daily option and no switching section", () => {
    expect(TERMS_HTML).toContain(
      "email paid subscribers a digest <strong>once a week, every Monday at around 7:30 AM Eastern Time, or Tuesday when Monday is a federal holiday, even when there are no new bids.</strong>",
    );
    expect(TERMS_HTML).not.toMatch(/daily/i);
    expect(TERMS_HTML).not.toContain("Switching delivery");
    expect(TERMS_HTML).not.toContain("Switching doesn't change your price or billing date.");
    expect(TERMS_HTML).not.toContain("there's no lower-frequency option");
    expect(TERMS_HTML).not.toContain("past 7 days");
  });
  it("Privacy 4 is weekly only and no single schedule", () => {
    expect(PRIVACY_HTML).toContain(
      "we send your bid digest once a week, every Monday at around 7:30 AM Eastern Time, or Tuesday when Monday is a federal holiday, even when there are no new bids.",
    );
    expect(PRIVACY_HTML).not.toMatch(/daily/i);
    expect(PRIVACY_HTML).not.toContain("delivery schedule");
    expect(PRIVACY_HTML).not.toContain("There's one delivery schedule for all plans.");
    expect(PRIVACY_HTML).toContain("Google LLC (Google Forms and Google Sheets)");
  });
  it("Refund 2 is weekly only", () => {
    expect(REFUND_HTML).toContain(
      "Agencies decide when to post. The weekly digest still comes, even when there are no new matching bids.",
    );
    expect(REFUND_HTML).not.toMatch(/daily/i);
    expect(REFUND_HTML).not.toContain("weekday digest");
  });
});

describe("LTB copy v5.3 + Home export record", () => {
  it("Home renders the export home record", () => {
    const s = getPageSample(HOME_PAGE_KEY);
    const eh = exp(HOME_PAGE_KEY);
    if (!eh) {
      expect(s).toEqual(EMPTY_SAMPLE);
      expect(MANIFEST.open).toBe(0);
      expect(MANIFEST.statewide).toBe(0);
      return;
    }
    expect([s.openCount, s.shownCount, s.moreCount]).toEqual([eh.open_count, eh.shown_count, eh.more_count]);
    expect(s.openCount).toBe(MANIFEST.open);
    expect(s.statewideCount).toBe(MANIFEST.statewide);
    expect(s.statewideCount).toBe(eh.statewide_count ?? 0);
    const shown = shownRows(eh);
    expect(s.rows.map((r) => r.id)).toEqual(shown.map((r) => r.opportunity_id));
    expect(s.rows.map((r) => r.sourceUrl)).toEqual(shown.map((r) => r.url));
    if (s.moreCount > 0) {
      expect(moreForSubscribersText(s.moreCount)).toBe(`+${eh.more_count} more open bids for subscribers.`);
    } else {
      expect(MoreForSubscribers({ more: s.moreCount })).toBeNull();
    }
  });

  it("no-bids text for county, county+trade and Home search", () => {
    expect(noOpenBidsText("Leon")).toBe(
      "No open bids are listed for Leon County right now. Get the free weekly sample, or check a nearby county.",
    );
    expect(noOpenBidsText("Brevard", "painting")).toBe(
      "No open painting bids are listed for Brevard County right now. Get the free weekly sample, or check a nearby county.",
    );
    expect(noOpenBidsText("Brevard", "Painting")).toContain("No open Painting bids are listed");
  });

  it("coverage and delivery lines are isolated constants", () => {
    expect(COVERAGE_LINE).toBe(
      "We list bids in all 50 states, with public bids from agency sources we've cleared. Some counties won't have open bids on a given day.",
    );
    expect(COVERAGE_LINE).not.toMatch(/67/);
    expect(DELIVERY_LINE).toBe(
      "Your email comes every Monday around 7:30 AM ET, or Tuesday when Monday is a federal holiday, even when there's nothing new.",
    );
  });
});

describe("LTB copy v5.4", () => {
  const home = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
  const county = readFileSync(new URL("../components/site/listingPages.tsx", import.meta.url), "utf8");
  const trade = county;

  it("Home shows no open count; the more line is its only number", () => {
    expect(home).not.toMatch(/CountLine|countLineText|openCount/);
    expect(home).toContain("<MoreForSubscribers more={sample.moreCount} />");
  });

  it("Home panel line is v5.4 wording", () => {
    expect(HOME_PANEL_LINE).toBe(
      "Get open bids for your trades and your area in one weekly email. Plans start at $29/mo.",
    );
  });

  it("same more line on Home, county, county+trade and statewide trade", () => {
    expect(home.match(/<MoreForSubscribers more=\{sample\.moreCount\} \/>/g)).toHaveLength(1);
    expect(county.match(/<MoreForSubscribers more=\{sample\.moreCount\} \/>/g)).toHaveLength(3);
    expect(trade.match(/<MoreForSubscribers more=\{sample\.moreCount\} \/>/g)).toHaveLength(3);
    expect(moreForSubscribersText(4)).toBe("+4 more open bids for subscribers.");
    for (const e of PUBLIC_PAGE_ENTRIES) {
      const n = getPageSample(e.key, e.state).moreCount;
      if (n > 0) expect(moreForSubscribersText(n), `${e.state}:${e.key}`).toBe(`+${n} more open bids for subscribers.`);
    }
  });

  it("more line hidden when N is 0 or unknown", () => {
    expect(MoreForSubscribers({ more: 0 })).toBeNull();
    expect(MoreForSubscribers({})).toBeNull();
    expect(MoreForSubscribers({ more: Number.NaN })).toBeNull();
  });

  it("county search, all trades, no bids", () => {
    expect(noOpenBidsText("Leon")).toBe(
      "No open bids are listed for Leon County right now. Get the free weekly sample, or check a nearby county.",
    );
  });
});

describe("legal pages: More's public rev3.7.1 text (publish date November 17, 2026)", () => {
  const all = PRIVACY_HTML + TERMS_HTML + REFUND_HTML;
  it("has no internal notes or citations", () => {
    for (const bad of ["per Andrew", "relayed", "More's wording", "rev3"]) {
      expect(all).not.toContain(bad);
    }
  });
  it("fills the publish date November 17, 2026 with no open slots (More rev3.7.3)", () => {
    // Terms rev3.8: Last updated comes from TERMS_LAST_UPDATED (checked by "Terms rev3.8 deploy date filled").
    // Refund rev3.7.6 weekly-only (More, Dec 8, 2026): Last updated December 8, 2026.
    expect(REFUND_HTML).toContain("Last updated: " + TERMS_LAST_UPDATED);
    expect(TERMS_HTML).toContain("<p>Last updated: " + TERMS_LAST_UPDATED + "</p>");
    // Privacy rev3.7.6 (More, Andrew 1:48 AM ET Nov 18): last updated Nov 18, effective stays Nov 17.
    // Privacy rev3.7.7 weekly-only (More, Dec 8, 2026): Last updated December 8, 2026.
    expect(PRIVACY_HTML).toContain("Last updated: " + TERMS_LAST_UPDATED);
    expect(PRIVACY_HTML).toContain("<strong>Last updated:</strong> " + TERMS_LAST_UPDATED);
    expect(PRIVACY_HTML).toContain(
      "with their reference number. If you signed up for the free sample while our sample form briefly asked for a trade and county, those answers are stored with your response; we don't use them to choose your sample. Google also",
    );
    for (const h of [PRIVACY_HTML, TERMS_HTML, REFUND_HTML]) {
      expect(h).toContain("<strong>Effective date:</strong> November 17, 2026");
      expect(h).not.toContain("[DATE OF PUBLICATION]");
      expect(h).not.toContain("[PLACEHOLDER");
    }
    expect(TERMS_HTML).toContain("<strong>Last updated:</strong> " + TERMS_LAST_UPDATED + "\n");
    expect(TERMS_HTML).toContain("<strong>Version:</strong> 4");
    expect(all.match(/\[(CONFIRM|PLACEHOLDER|PENDING|OPEN|DATE)[^\]]*\]/g)).toBeNull();
    expect(TERMS_HTML).toContain(
      "If your first bank payment fails or is returned, we won't send your bid emails and we'll cancel your subscription. You're welcome to sign up again with another payment method.",
    );
  });
  it("legal pages ship without the DRAFT badge and with More's L31/L32 meta descriptions", () => {
    const terms = readFileSync(new URL("../routes/terms.tsx", import.meta.url), "utf8");
    const privacy = readFileSync(new URL("../routes/privacy.tsx", import.meta.url), "utf8");
    for (const f of [terms, privacy]) {
      expect(f).not.toContain("<DraftNotice");
      expect(f).not.toMatch(/Draft|under review/i);
    }
    expect(terms).toContain(
      "Terms of Service and Refund Policy for LocalTradeBids, a service of IronRoot Consulting LLC: subscriptions, billing, cancellation, refunds and bid emails.",
    );
    expect(privacy).toContain(
      "How LocalTradeBids, a service of IronRoot Consulting LLC, collects, uses and protects your information.",
    );
  });
});

describe("Terms rev3.8 (More, sha 5fe09615; Andrew approved 8:10 AM ET Nov 18)", () => {
  it("has the eight-trades sentence and 6.2 'all eight trades', byte-exact", () => {
    expect(TERMS_HTML).toContain(
      "We cover eight trades: Roofing, Electrical, Plumbing &amp; HVAC, Sitework &amp; Heavy Civil, Commercial General Contracting, Landscaping, Painting and Fire &amp; Life Safety.",
    );
    expect(TERMS_HTML).toContain(
      "with up to 10 of the newest open bids from the place you chose across all eight trades, only from sources we've cleared and never past due.",
    );
    expect(TERMS_HTML).not.toMatch(/seven trades/);
    expect(TERMS_HTML).not.toContain("DRAFT");
    expect(TERMS_HTML).toContain("<strong>Effective date:</strong> November 17, 2026");
  });
  it("Terms trades sentence lists the site trades, in order", () => {
    const m = TERMS_HTML.match(/We cover (\w+) trades: ([^.]+)\./);
    const names = (m?.[2] ?? "").replace(/&amp;/g, "&").split(/, | and (?=Fire)/);
    expect(names).toEqual(TRADES.map((t) => t.name));
  });
  // Intentionally fails until the deploy date is filled in src/routes/terms.tsx, so the branch can't ship unfilled.
  it("Terms rev3.8 deploy date filled", () => {
    expect(TERMS_LAST_UPDATED).not.toContain("[");
    expect(TERMS_LAST_UPDATED).toMatch(/^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, 20\d\d$/);
    expect(TERMS_HTML).not.toContain("[DEPLOY DATE");
  });
});

import { planCta as __planCta, PLANS as __PLANS } from "@/components/site/PricingCards";
describe("plan buttons (Andrew 5:46 PM Nov 17)", () => {
  it("use the approved Subscribe labels in preview", () => {
    const labels = __PLANS.map((p) => __planCta(p));
    expect(labels).toEqual(expect.arrayContaining([
      "Subscribe: Local Area, $29/month",
      "Subscribe: Multi-County, $49/month",
      "Subscribe: Statewide, $69/month",
      "Subscribe: Multi-State, $89/month",
    ]));
    expect(labels.join(" ")).not.toMatch(/waitlist/i);
  });
});


describe("More preview wording (Andrew 5:52 PM ET Nov 17)", () => {
  const BUTTON_HELPER =
    "Preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Paid plans aren't open yet.";
  const PLANS_OPEN_SOON =
    "Local Area $29, Multi-County $49, Statewide $69 and Multi-State $89 per month, billed monthly. Plans renew automatically every month until you cancel. This site is a preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details. Paid plans aren't open yet.";
  const TERMS_42 =
    "4.2 <strong>Before paid plans open (preview).</strong> Until paid plans open, our site is a preview. The plan buttons lead to our sign-up step and then to a Stripe checkout running in test mode. <strong>A test checkout doesn't charge you, take real payment information or create a subscription.</strong> Please don't enter real card or bank details. You subscribe only by completing a live Stripe checkout after paid plans open. We don't offer founders' or other introductory discounts.";
  const SIGNUP_USE =
    "If you use our sign-up step: to set up your subscription and match your choices to your payment. If you don't finish checkout, we may send you one reminder to finish signing up (see section 6). During our preview, checkout runs in test mode, so using the sign-up step doesn't charge you or start a subscription.";
  const WAITLIST_USE =
    "If you join a waitlist, for example for a state we don't cover yet: to tell you when it opens. Joining a waitlist doesn't charge you or sign you up for a paid plan.";
  const COOKIES =
    "<p><strong>Cookies.</strong> Our own site sets no cookies. Our sign-up step and other forms on our pages send your entries straight to Google without loading Google cookies or scripts on our pages. When you use Stripe's checkout page (opened after our sign-up step), Stripe sets cookies it needs for payments and fraud prevention (https://stripe.com/cookie-settings). You can block or delete cookies in your browser, but checkout may not work without Stripe's necessary cookies.</p>";
  const CUT_WAITLIST_FORM =
    "The Florida plan waitlist form opens on Google's own site, where Google's privacy policy and cookies apply (https://policies.google.com/privacy).";

  it("uses More's preview strings verbatim", () => {
    expect(STATE_A_BUTTON_HELPER).toBe(BUTTON_HELPER);
    expect(STATE_A_PLANS_OPEN_SOON).toBe(PLANS_OPEN_SOON);
    // Go-live (More rev3.7.1 whole pages): the preview Terms 4.2 and the Privacy
    // test-mode sentence are gone.
    expect(TERMS_HTML).not.toContain(TERMS_42);
    expect(TERMS_HTML).toContain("4.2 <strong>Discounts and free offers.</strong> We don't offer founders' discounts. We offer the promo codes, discounts and free offers described in section 4.9. Supply-house partners may receive a free office account under section 16. The quiet-area offer for paid subscribers is in section 4.8.");
    expect(PRIVACY_HTML).not.toContain(SIGNUP_USE);
    expect(PRIVACY_HTML).toContain(
      "<li>If you use our sign-up step: to set up your subscription and match your choices to your payment. If you don't finish checkout, we may send you one reminder to finish signing up (see section 6).</li>",
    );
    expect(PRIVACY_HTML).toContain("<li>" + WAITLIST_USE + "</li>");
    expect(PRIVACY_HTML).toContain(COOKIES);
  });

  it("removes the old waitlist wording from those spots and cuts the Google-hosted waitlist cookie sentence", () => {
    expect(STATE_A_BUTTON_HELPER).not.toContain("Join the waitlist");
    expect(STATE_A_BUTTON_HELPER).not.toContain("Subscriptions open soon");
    expect(STATE_A_PLANS_OPEN_SOON).not.toContain("Plans open soon:");
    expect(STATE_A_PLANS_OPEN_SOON).not.toContain("Join the waitlist");
    expect(TERMS_HTML).not.toContain("the plan buttons on our site lead to a waitlist");
    expect(TERMS_HTML).not.toContain("Joining the waitlist is free, takes no payment information, and doesn't create a subscription.");
    expect(TERMS_HTML).not.toContain("We'll email waitlist members when plans open.");
    expect(TERMS_HTML).not.toContain("4.2 <strong>Before paid plans open.</strong> Until paid plans open, the plan buttons on our site lead to a waitlist.");
    expect(PRIVACY_HTML).not.toContain(
      "If you join the waitlist: to tell you when paid plans open. Joining the waitlist doesn't charge you or sign you up for a paid plan.",
    );
    expect(PRIVACY_HTML).not.toContain(CUT_WAITLIST_FORM);
    expect(PRIVACY_HTML).not.toContain("[PLACEHOLDER: Vincent to confirm that the background post of preference picks to Google loads no Google scripts or cookies; delete this note once confirmed]");
  });

  it("keeps the short PreviewCheckoutNotice under each plan button alongside the new State A helper", () => {
    const cards = readFileSync(new URL("../components/site/PricingCards.tsx", import.meta.url), "utf8");
    expect(cards).toContain('variant="short"');
    expect(cards).toContain("{STATE_A_BUTTON_HELPER}");
    expect(cards).toContain("{STATE_B_BUTTON_HELPER}");
    expect(cards).toContain("SITE.checkoutLive");
  });

  it("uses the national plan FAQ entries instead of the old County/Region prices", () => {
    const faq = readFileSync(new URL("../routes/faq.tsx", import.meta.url), "utf8");
    expect(faq).toContain("pricingFaqEntries");
    expect(faq).not.toContain("County $39/month, Region $89/month, Statewide $139/month.");
    expect(STATE_A_PLANS_OPEN_SOON).toBe(
      "Local Area $29, Multi-County $49, Statewide $69 and Multi-State $89 per month, billed monthly. Plans renew automatically every month until you cancel. This site is a preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details. Paid plans aren't open yet.",
    );
  });

  it("Privacy says there is no website login, with no placeholder", () => {
    expect(PRIVACY_HTML).toContain(
      "- We don't have website accounts or a login on our site. You manage billing through Stripe's secure billing portal, which signs you in with a link sent to your email.\n",
    );
    expect(PRIVACY_HTML).not.toContain("confirm no site login at launch");
  });
});
