export const SITE = {
  name: "LocalTradeBids",
  url: "https://localtradebids.com",
  // go-live branch: draft off removes the DRAFT banner and the site-wide noindex.
  draft: false,
  contactEmail: "support@localtradebids.com",
  // Paid digest From address, confirmed by Isidore. Used only on the thank-you add-to-contacts tip.
  digestTipEmail: "bids@send.localtradebids.com",
  operator: "IronRoot Consulting LLC",
  address: "5052 Pope John Paul II Blvd, Suite 108-23, Ave Maria, FL 34142",
  waitlistUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLScRsTCBMK718Mqs-U_QHfmgHh6zLhuGg6v-riqU-4Hqy8GtTw/viewform",
  // The old preview-only plan signup Google Form (Bernard option B) is unused and
  // removed on the go-live branch so its id never ships in the live build.
  // Stripe customer portal login URL. Empty: /manage/ shows a placeholder box and
  // the footer/thank-you "Manage billing" links go to /manage/. Bernard sends the
  // live URL; set it here and every Manage billing link points straight at it.
  // Live Stripe customer portal (config bpc_1UcwG7Rz7lWavGOpcKSbDbxB), created on
  // Andrew's approval 6:57 PM ET Nov 17, 2026 (via Bernard).
  billingPortalUrl: "https://billing.stripe.com/p/login/eVqdRbctF1OJ4jma5N0kE00",
  // Trade-matched free sample (SAMPLE_TRADE_PICKER). Default off: merging this
  // change leaves the sample band, listing-page prefill, and /sample-preferences/
  // exactly as visitors see them today. Flip only after Andrew's go-live approval.
  sampleTradePicker: false,
  // Cloudflare Web Analytics (cookieless JS beacon; Andrew's token, sent by Bernard
  // 6:52 PM ET Nov 17, 2026; public site token, not a secret). Empty = no beacon.
  cloudflareBeaconToken: "e7f6d1677ea94e93b250059483f5bdc6",
  // Pages that never load the beacon (signup step, post-checkout page, and the
  // unsubscribe page, whose URL carries the unsubscribe token).
  cloudflareBeaconExcludedPaths: ["/signup", "/thank-you", "/unsubscribe", "/graduate"],
  // Sample-list unsubscribe endpoint: the Google Apps Script web app /exec URL that
  // Bede deploys (contract: /workspace/vincent/ltb-unsub-contract.md). Not a secret.
  // Deployed by Andrew 9:20 AM ET Nov 25, 2026 (via Bernard). Empty = /unsubscribe/
  // shows the email-us fallback instead of the confirm button.
  unsubscribeEndpoint:
    "https://script.google.com/macros/s/AKfycbyCvrhGDv-y1aLV7TfRwK302LoZe9QqmGDp7tYRbP5UL_DR-_6nH8jqRRL1zyRhRJNzfw/exec",
  // go-live branch (held; flips only on Andrew's own go). checkoutLive=true:
  // plan buttons still go to the on-site preferences step (/signup/), which
  // posts picks to LIVE_PICKS_FORM (src/lib/submitPicks.ts) as a log, then
  // POSTs JSON to checkoutEndpoint. The Worker returns a Stripe Checkout URL.
  checkoutLive: true,
  // Annual prices are not live. When false, nothing annual renders.
  annualPricingEnabled: false,
  // Cloudflare Worker that creates the Stripe Checkout Session.
  // Launch day: Isidore/Andrew load the Stripe key on the Worker.
  checkoutEndpoint: "https://ltb-checkout.ironrootconsulting.workers.dev/checkout",
  consentLogEnabled: true,
  consentLogUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSftJ3Rz2pG1KOgAlse4IF8XRLQSaZ8MjAm4jHj4tfqBMFA77Q/" +
    "formResponse",
  consentLogEntries: {
    email: "entry.1815272170",
    marketingOptIn: "entry.539084169",
    checkboxText: "entry.1958210437",
    textVersion: "entry.1376231362",
    formName: "entry.692823903",
    pageUrl: "entry.1057969194",
    // Added Nov 17, 2026 (free weekly sample, Andrew 9:50 PM ET via Bernard; format agreed with Bede).
    state: "entry.453038927",
    county: "entry.282808761",
    trades: "entry.929925252",
    schema: "entry.151158185",
  },
};

export type PlanKey = "local" | "multi-county" | "statewide" | "multi-state";

export type ConsentLogInput = {
  email: string;
  marketingChecked: boolean;
  checkboxText: string;
  textVersion: string;
  formName: string;
  pageUrl: string;
  /** USPS code chosen on the sample-band or waitlist form. */
  state?: string;
  /** County slug or "any" (sample-band); blank on waitlist rows. */
  county?: string;
  /** One trade slug, comma-separated slugs, or "all" (sample-band); blank on waitlist rows. */
  trades?: string;
};

/** SAMPLE_TRADE_PICKER: trade and county pickers, listing/query prefill, and /sample-preferences/. */
export function isSampleTradePickerOn(): boolean {
  return SITE.sampleTradePicker === true;
}

export const CONSENT_LOG_SCHEMA = "v2";

/** Sample-band values per Bede: blank dropdowns become the "all"/"any" sentinels. State comes from the form. */
export function sampleFilters(state: string, trade: string, county: string) {
  return { state, trades: trade || "all", county: county || "any" };
}

export function buildConsentLogPayload(input: ConsentLogInput): URLSearchParams {
  const e = SITE.consentLogEntries;
  const body = new URLSearchParams();
  body.set(e.email, input.email);
  body.set(e.marketingOptIn, input.marketingChecked ? "checked" : "unchecked");
  body.set(e.checkboxText, input.checkboxText);
  body.set(e.textVersion, input.textVersion);
  body.set(e.formName, input.formName);
  body.set(e.pageUrl, input.pageUrl);
  body.set(e.state, input.state ?? "");
  body.set(e.county, input.county ?? "");
  body.set(e.trades, input.trades ?? "");
  body.set(e.schema, CONSENT_LOG_SCHEMA);
  return body;
}

/**
 * Hands the consent row to the browser as a no-cors POST.
 * The promise resolves with an opaque response when the browser finishes the
 * request. Status and body are unreadable, so resolution does not confirm
 * that the Google Sheet stored the row. The promise rejects only when the
 * browser does not finish the request. Returns undefined when the log is off.
 */
export function submitConsentLog(input: ConsentLogInput): Promise<Response> | undefined {
  if (!SITE.consentLogEnabled) return;
  // Preference rows stay off until SAMPLE_TRADE_PICKER is on. A sample-prefs row
  // written early could be treated as a new signup by the downstream pipeline.
  if (input.formName === "sample-prefs" && !isSampleTradePickerOn()) return;
  return fetch(SITE.consentLogUrl, {
    method: "POST",
    mode: "no-cors",
    credentials: "omit",
    body: buildConsentLogPayload(input),
  });
}
