import { describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "@/config/site";
import { planHref, preferencesHref, PLANS } from "@/components/site/PricingCards";
import { SIGNUP_COPY, fillCopy } from "@/data/signupCopy";
import { STATES_FILE, defaultStateCode, regionsForState, countiesForState } from "@/data/states";
import { TRADES } from "@/data/ltb";
import { parseSignupPrefill } from "@/lib/signupPrefill";
import {
  LIVE_FORM_ID,
  LIVE_PICKS_FORM,
  PICKS_FORM,
  PICKS_SCHEMA,
  buildCheckoutUrl,
  buildPicksPayload,
  generateRef,
  isValidEmail,
  isValidRef,
  joinTrades,
  normalizeEmail,
  normalizeName,
  submitPicks,
  type Picks,
} from "@/lib/submitPicks";

const FL_VARS = { stateName: "Florida", price: 139 };

describe("preferences step: ref and checkout URL", () => {
  it("generateRef returns ltb_ plus 12 base36 chars from getRandomValues", () => {
    const bytes = Uint8Array.from({ length: 12 }, (_, i) => i);
    const ref = generateRef((arr) => {
      arr.set(bytes);
      return arr;
    });
    expect(ref).toMatch(/^ltb_[0-9a-z]{12}$/);
    expect(isValidRef(ref)).toBe(true);
    expect(ref.startsWith("ltb_")).toBe(true);
    expect(ref).toHaveLength(16);
  });

  it("generateRef is unique across many draws", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 50; i++) seen.add(generateRef());
    expect(seen.size).toBe(50);
  });

  it("go-live: buildCheckoutUrl appends client_reference_id to the LIVE link for each plan", () => {
    const ref = "ltb_abc123xyz789";
    const url = buildCheckoutUrl("local", ref);
    expect(url).toBe(`${SITE.paymentLinks.local}?client_reference_id=${ref}`);
    expect(url).not.toContain("test_");
    expect(buildCheckoutUrl("local", ref)).toContain("PLACEHOLDER_LOCAL_AREA_29");
    expect(buildCheckoutUrl("multi-county", ref)).toContain("PLACEHOLDER_MULTI_COUNTY_49");
    expect(buildCheckoutUrl("statewide", ref)).toContain("PLACEHOLDER_STATEWIDE_69");
    expect(buildCheckoutUrl("multi-state", ref)).toContain("PLACEHOLDER_MULTI_STATE_89");
  });

  it("buildCheckoutUrl appends prefilled_email when an email is provided", () => {
    const ref = "ltb_abc123xyz789";
    const url = buildCheckoutUrl("local", ref, "Name@Company.com");
    expect(url).toContain(`client_reference_id=${ref}`);
    expect(url).toContain("prefilled_email=Name%40Company.com");
    expect(buildCheckoutUrl("local", ref)).not.toContain("prefilled_email");
  });
});

describe("preferences step: contact normalization", () => {
  it("trims name and business, and lowercases email", () => {
    expect(normalizeName("  Jane Doe  ")).toBe("Jane Doe");
    expect(normalizeEmail("  Name@Company.com  ")).toBe("name@company.com");
  });

  it("accepts a basic email and rejects incomplete ones", () => {
    expect(isValidEmail("name@company.com")).toBe(true);
    expect(isValidEmail("  Name@Company.com  ")).toBe(true);
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("name@")).toBe(false);
    expect(isValidEmail("name@company")).toBe(false);
    expect(isValidEmail("not-an-email")).toBe(false);
  });
});

describe("preferences step: picks payload and submit", () => {
  const picks: Picks = {
    ref: "ltb_abcdefghijkl",
    schema: PICKS_SCHEMA,
    plan: "local",
    state: "FL",
    area: "miami-dade",
    trades: joinTrades(["roofing", "electrical"]),
    page_url: "https://example.test/signup/?plan=local",
    ts: "2026-11-17T16:00:00.000Z",
    name: "Ada Lovelace",
    business: "Analytical Engines",
    email: "ada@engines.example",
  };

  it("buildPicksPayload uses schema v2, contact fields, and the live entry ids", () => {
    const body = buildPicksPayload(picks);
    expect(body.get(PICKS_FORM.entries.ref)).toBe(picks.ref);
    expect(body.get(PICKS_FORM.entries.schema)).toBe("v2");
    expect(body.get(PICKS_FORM.entries.plan)).toBe("local");
    expect(body.get(PICKS_FORM.entries.state)).toBe("FL");
    expect(body.get(PICKS_FORM.entries.area)).toBe("miami-dade");
    expect(body.get(PICKS_FORM.entries.trades)).toBe("roofing,electrical");
    // Weekly-only (Andrew, Dec 8, 2026): no delivery value is submitted, not even a default.
    expect(body.has("entry.994699508")).toBe(false);
    expect([...body.keys()].some((k) => /delivery/i.test(k))).toBe(false);
    expect(body.get(PICKS_FORM.entries.page_url)).toBe(picks.page_url);
    expect(body.get(PICKS_FORM.entries.ts)).toBe(picks.ts);
    expect(body.get(PICKS_FORM.entries.name)).toBe("Ada Lovelace");
    expect(body.get(PICKS_FORM.entries.business)).toBe("Analytical Engines");
    expect(body.get(PICKS_FORM.entries.email)).toBe("ada@engines.example");
    expect(PICKS_FORM.entries.name).toBe("entry.241923616");
    expect(PICKS_FORM.entries.business).toBe("entry.1884443749");
    expect(PICKS_FORM.entries.email).toBe("entry.537479107");
  });

  it("maps multi-county area to county slugs and statewide area to blank", () => {
    const multi = buildPicksPayload({ ...picks, plan: "multi-county", area: "lee,collier" });
    expect(multi.get(PICKS_FORM.entries.area)).toBe("lee,collier");
    const state = buildPicksPayload({ ...picks, plan: "statewide", area: "" });
    expect(state.get(PICKS_FORM.entries.area)).toBe("");
  });

  it("skips the POST when the form URL is empty", async () => {
    const fetchImpl = vi.fn();
    await submitPicks(picks, { form: { formResponseUrl: "", entries: {} }, fetchImpl });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("POSTs form-urlencoded no-cors and does not wait longer than the timeout", async () => {
    const fetchImpl = vi.fn(() => new Promise<Response>(() => {}));
    const started = Date.now();
    await submitPicks(picks, { fetchImpl: fetchImpl as unknown as typeof fetch, timeoutMs: 20 });
    expect(Date.now() - started).toBeLessThan(500);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(PICKS_FORM.formResponseUrl);
    expect(init.method).toBe("POST");
    expect(init.mode).toBe("no-cors");
    expect(init.referrerPolicy).toBe("no-referrer");
    expect(String(init.headers && (init.headers as Record<string, string>)["Content-Type"])).toBe(
      "application/x-www-form-urlencoded",
    );
    expect(init.body).toBeInstanceOf(URLSearchParams);
  });
});

describe("go-live: checkout on with the live Payment Links", () => {
  it("sets checkoutLive true and placeholder Payment Links on the four national plans", () => {
    expect(SITE.checkoutLive).toBe(true);
    expect(SITE.draft).toBe(false);
    expect(SITE.annualPricingEnabled).toBe(false);
    expect(SITE.paymentLinks.local).toBe("https://buy.stripe.com/PLACEHOLDER_LOCAL_AREA_29");
    expect(SITE.paymentLinks["multi-county"]).toBe("https://buy.stripe.com/PLACEHOLDER_MULTI_COUNTY_49");
    expect(SITE.paymentLinks.statewide).toBe("https://buy.stripe.com/PLACEHOLDER_STATEWIDE_69");
    expect(SITE.paymentLinks["multi-state"]).toBe("https://buy.stripe.com/PLACEHOLDER_MULTI_STATE_89");
  });

  it("points plan cards at the on-site preferences step, not the Google Form", () => {
    expect(planHref("local")).toBe(preferencesHref("local"));
    expect(planHref("local")).toContain("signup/?plan=local");
    expect(planHref("multi-county")).toContain("signup/?plan=multi-county");
    expect(planHref("statewide")).toContain("signup/?plan=statewide");
    expect(planHref("multi-state")).toContain("signup/?plan=multi-state");
    expect(planHref("local")).not.toContain("docs.google.com");
    expect(planHref("local")).not.toContain("buy.stripe.com");
  });

  it("ships no Stripe test links on the go-live branch", () => {
    for (const key of ["local", "multi-county", "statewide", "multi-state"] as const) {
      expect(SITE.testPaymentLinks[key]).toBe("");
      expect(SITE.paymentLinks[key]).toMatch(/^https:\/\/buy\.stripe\.com\/(?!test_)/);
    }
  });
});

const PREVIEW_FORM_ID = ["1FAIpQLSdIaxnBWh6b6OW4Z4zdyAbIyOBH1FIBeF", "-uLV2AaIrMJL_YIQ"].join("");

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

describe("go-live posts only to the LIVE responder", () => {
  it("LIVE_PICKS_FORM is the live form with all 11 entry ids (delivery entry removed)", () => {
    expect(LIVE_FORM_ID).toBe("1FAIpQLSfGpq5_JW6dvdp3gZDGPHH_suwkm4Q25HoVVzcxg629I_WXFA");
    expect(PICKS_FORM).toBe(LIVE_PICKS_FORM);
    expect(PICKS_FORM.formResponseUrl).toBe(
      "https://docs.google.com/forms/d/e/1FAIpQLSfGpq5_JW6dvdp3gZDGPHH_suwkm4Q25HoVVzcxg629I_WXFA/formResponse",
    );
    expect(PICKS_FORM.entries).toEqual({
      ref: "entry.2014708544",
      schema: "entry.1909228968",
      plan: "entry.1219267651",
      state: "entry.1725167983",
      area: "entry.848654876",
      trades: "entry.2076805814",
      page_url: "entry.1112194196",
      ts: "entry.774732596",
      name: "entry.241923616",
      business: "entry.1884443749",
      email: "entry.537479107",
    });
  });

  it("submitPicks POSTs only to the LIVE formResponse URL (no network)", async () => {
    const fetchImpl = vi.fn(() => Promise.resolve(new Response()));
    await submitPicks(
      {
        ref: "ltb_abcdefghijkl", schema: PICKS_SCHEMA, plan: "local", state: "FL",
        area: "lee", trades: "roofing", page_url: "", ts: "",
        name: "A", business: "B", email: "a@b.example",
      },
      { fetchImpl: fetchImpl as unknown as typeof fetch, timeoutMs: 20 },
    );
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url] = fetchImpl.mock.calls[0] as unknown as [string];
    expect(url).toContain(`/forms/d/e/${LIVE_FORM_ID}/formResponse`);
  });

  it("the preview responder id appears nowhere in src/ or .output/public", () => {
    const root = fileURLToPath(new URL("../../", import.meta.url));
    const files = [
      ...walk(join(root, "src")),
      ...walk(join(root, "public")),
      ...walk(join(root, ".output/public")),
    ];
    expect(files.some((f) => f.includes(join(".output", "public", "signup")))).toBe(true);
    const hits = files.filter((f) => readFileSync(f, "latin1").includes(PREVIEW_FORM_ID));
    expect(hits).toEqual([]);
    const live = files.filter(
      (f) => f.includes(join(".output", "public")) && readFileSync(f, "latin1").includes(LIVE_FORM_ID),
    );
    expect(live.length).toBeGreaterThan(0);
  });
});

describe("preferences step: Ignatius copy and Bede data", () => {
  it("fills Florida templates byte-identical to the approved copy", () => {
    expect(fillCopy(SIGNUP_COPY.stateHelper, FL_VARS)).toBe("Florida only at launch.");
    expect(fillCopy(SIGNUP_COPY.statewideNote, FL_VARS)).toBe(
      "Your plan covers all of Florida, so there's no area to pick.",
    );
    expect(fillCopy(SIGNUP_COPY.coverageStatewide, { stateName: "Florida", price: 69 })).toBe(
      "Statewide, all counties in one state, $69/mo",
    );
    expect(fillCopy(SIGNUP_COPY.coverageMultiCounty, { stateName: "Florida", price: 49 })).toBe(
      "Multi-County, up to 5 counties in one state, $49/mo",
    );
    expect(fillCopy(SIGNUP_COPY.coverageLocal, { stateName: "Florida", price: 29 })).toBe(
      "Local Area, home county plus bordering counties, $29/mo",
    );
    expect(SIGNUP_COPY.heading).toBe("Set up your bid alerts");
    expect(SIGNUP_COPY.intro).toBe(
      "Tell us who you are, then pick your coverage and your trades.",
    );
    expect(SIGNUP_COPY.detailsHeading).toBe("Your details");
    expect(SIGNUP_COPY.nameLabel).toBe("Name");
    expect(SIGNUP_COPY.namePlaceholder).toBe("First and last name");
    expect(SIGNUP_COPY.businessLabel).toBe("Business name");
    expect(SIGNUP_COPY.businessHelper).toBe("The company you bid as.");
    expect(SIGNUP_COPY.emailLabel).toBe("Email");
    expect(SIGNUP_COPY.emailHelper).toBe(
      "Your bid alerts go to this address. We'll fill it in for you at checkout.",
    );
    expect(SIGNUP_COPY.errorName).toBe("Enter your name to continue.");
    expect(SIGNUP_COPY.errorBusiness).toBe("Enter your business name to continue.");
    expect(SIGNUP_COPY.errorEmail).toBe(
      "Enter a valid email address, like name@company.com.",
    );
    expect(SIGNUP_COPY.detailsNotice).toBe(
      "We use these details to set up your subscription and send your bid emails. If you don't finish checkout, we may send you one reminder, and we delete your details after 90 days. See our Privacy Policy.",
    );
    expect(SIGNUP_COPY.detailsNoticeLink).toBe("Privacy Policy");
    expect(SIGNUP_COPY.tradesSelectAll).toBe("Select all eight trades");
  });

  it("uses plan config prices that match the coverage labels", () => {
    expect(PLANS.map((p) => [p.key, p.price])).toEqual([
      ["local", 29],
      ["multi-county", 49],
      ["statewide", 69],
      ["multi-state", 89],
    ]);
  });

  it("has exactly eight trades, matching the select-all copy (PR-01)", () => {
    expect(TRADES).toHaveLength(8);
  });

  it("loads Bede states.json: FL enabled, 10 regions, 67 counties", () => {
    expect(STATES_FILE.schema).toBe("v1");
    expect(defaultStateCode()).toBe("FL");
    expect(regionsForState("FL")).toHaveLength(10);
    expect(countiesForState("FL")).toHaveLength(67);
    expect(regionsForState("FL").map((r) => r.id).sort()).toEqual([
      "fl-apalachee",
      "fl-central",
      "fl-east-central",
      "fl-emerald-coast",
      "fl-north-central",
      "fl-northeast",
      "fl-south",
      "fl-southwest",
      "fl-tampa-bay",
      "fl-treasure-coast",
    ]);
    expect(countiesForState("FL").find((c) => c.slug === "miami-dade")?.regionId).toBe("fl-south");
    expect(countiesForState("FL").find((c) => c.slug === "st-johns")?.regionId).toBe("fl-northeast");
    expect(countiesForState("FL").find((c) => c.slug === "collier")?.regionId).toBe("fl-southwest");
  });
});

describe("preferences step: weekly only, no Email delivery field", () => {
  it("PreferencesForm has no delivery field, state, or validation", () => {
    const src = readFileSync(new URL("../components/site/PreferencesForm.tsx", import.meta.url), "utf8");
    // Code only (comments may mention the removed field).
    const code = src.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(code).not.toMatch(/delivery/i);
    expect(code).not.toMatch(/type="(radio|hidden)"[^>]*name="delivery"|name="delivery"/);
    expect(SIGNUP_COPY).not.toHaveProperty("deliveryLabel");
    expect(SIGNUP_COPY).not.toHaveProperty("errorDelivery");
  });
});

describe("preferences step: preview checkout notice", () => {
  it("keeps Ignatius/More #17 preview notices wired to hide when checkout is live", () => {
    const copySrc = readFileSync(new URL("../data/signupCopy.ts", import.meta.url), "utf8");
    expect(copySrc).not.toContain("TODO-IGNATIUS");
    expect(copySrc).toContain("Remove both in the same change that sets checkoutLive to true");
    expect(SIGNUP_COPY.previewCheckoutShort).toBe(
      "Preview only: test checkout. No charge, and no subscription starts.",
    );
    expect(SIGNUP_COPY.previewCheckoutLong).toBe(
      "This is a preview. Checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details; use Stripe's test card instead. Paid plans aren't open yet.",
    );
    expect(SITE.checkoutLive).toBe(true); // go-live: the notices render nothing
    const notice = readFileSync(new URL("../components/site/PreviewCheckoutNotice.tsx", import.meta.url), "utf8");
    expect(notice).toContain("if (SITE.checkoutLive) return null");
    expect(notice).toContain("Remove in the same change that sets checkoutLive to true");
    const cards = readFileSync(new URL("../components/site/PricingCards.tsx", import.meta.url), "utf8");
    expect(cards).toContain('variant="short"');
    const signup = readFileSync(new URL("../routes/signup.tsx", import.meta.url), "utf8");
    expect(signup).toContain('variant="long"');
    const form = readFileSync(new URL("../components/site/PreferencesForm.tsx", import.meta.url), "utf8");
    expect(form).toContain('variant="short"');
    expect(form).toContain("preview-notice-compact");
    expect(form).not.toContain('variant="long"');
  });
});

describe("canonical, og, and sitemap URLs", () => {
  it("use https://localtradebids.com without a /localtradebids/ path prefix", () => {
    expect(SITE.url).toBe("https://localtradebids.com");
    expect(new URL(SITE.url).pathname).toBe("/");
    // sitemap.xml is generated at build time (scripts/gen-sitemap.mjs); see sitemap.test.ts.
    expect(existsSync(new URL("../../public/sitemap.xml", import.meta.url))).toBe(false);
    const seo = readFileSync(new URL("../lib/seo.ts", import.meta.url), "utf8");
    expect(seo).toContain("const url = pageUrl(path)");
    expect(seo).toContain("item: pageUrl(it.path)");
    expect(seo).toContain('property: "og:url"');
    expect(seo).toContain('rel: "canonical"');
  });
});

describe("preferences step: resume prefill from the URL", () => {
  it("applies a full prefill of plan, state, area, and trades, and ignores ?delivery=", () => {
    const full = parseSignupPrefill({
      plan: "county",
      state: "FL",
      area: "collier",
      trades: "roofing,electrical",
      delivery: "daily",
    });
    expect(full).toEqual({
      plan: "local",
      state: "FL",
      county: "collier",
      counties: [],
      states: [],
      trades: ["roofing", "electrical"],
    });

    const region = parseSignupPrefill(
      new URLSearchParams("plan=region&state=FL&area=collier,lee&trades=sitework-heavy-civil&delivery=weekly"),
    );
    expect(region).toEqual({
      plan: "multi-county",
      state: "FL",
      county: "",
      counties: ["collier", "lee"],
      states: [],
      trades: ["sitework-heavy-civil"],
    });
  });

  it("applies a partial prefill and leaves the rest empty or default", () => {
    const partial = parseSignupPrefill({ plan: "statewide", trades: "roofing,painting" });
    expect(partial.plan).toBe("statewide");
    expect(partial.state).toBe("");
    expect(partial.county).toBe("");
    expect(partial.counties).toEqual([]);
    expect(partial.states).toEqual([]);
    expect(partial.trades).toEqual(["roofing", "painting"]);
  });

  it("ignores unknown or invalid values quietly and keeps the rest", () => {
    const mixed = parseSignupPrefill({
      plan: "county",
      state: "ZZ",
      area: "not-a-county",
      trades: "roofing,not-a-trade,electrical,roofing",
      delivery: "yearly",
    });
    expect(mixed.plan).toBe("local");
    expect(mixed.state).toBe("");
    expect(mixed.county).toBe("");
    expect(mixed.counties).toEqual([]);
    expect(mixed.trades).toEqual(["roofing", "electrical"]);

    const mismatch = parseSignupPrefill({ plan: "region", area: "collier", delivery: "daily" });
    expect(mismatch.plan).toBe("multi-county");
    expect(mismatch.counties).toEqual([]);
    expect(mismatch.county).toBe("");
    expect(mismatch).not.toHaveProperty("delivery");

    const badPlan = parseSignupPrefill({ plan: "national", area: "collier", trades: "roofing" });
    expect(badPlan.plan).toBe("statewide");
    expect(badPlan.county).toBe("");
    expect(badPlan.trades).toEqual(["roofing"]);

    const missing = parseSignupPrefill({});
    expect(missing.plan).toBe("statewide");
    expect(missing.county).toBe("");
    expect(missing.counties).toEqual([]);
  });

  it("pre-fills listing-page state, county, and trade slugs without breaking resume params", () => {
    const listing = parseSignupPrefill({
      state: "georgia",
      county: "fulton",
      trade: "roofing",
    });
    expect(listing).toEqual({
      plan: "local",
      state: "GA",
      county: "fulton",
      counties: [],
      states: [],
      trades: ["roofing"],
    });

    const byCode = parseSignupPrefill(
      new URLSearchParams("state=GA&county=fulton&trade=roofing"),
    );
    expect(byCode.state).toBe("GA");
    expect(byCode.county).toBe("fulton");
    expect(byCode.trades).toEqual(["roofing"]);

    const invalid = parseSignupPrefill({
      state: "georgia",
      county: "atlantis",
      trade: "wizardry",
    });
    expect(invalid.state).toBe("GA");
    expect(invalid.county).toBe("");
    expect(invalid.trades).toEqual([]);

    const ohio = parseSignupPrefill({ state: "ohio", county: "cuyahoga" });
    expect(ohio.state).toBe("OH");
    expect(ohio.county).toBe("cuyahoga");
    const unpublished = parseSignupPrefill({ state: "ZZ", county: "cuyahoga" });
    expect(unpublished.state).toBe("");
    expect(unpublished.county).toBe("");

    const areaWithoutState = parseSignupPrefill({ plan: "county", area: "collier" });
    expect(areaWithoutState.plan).toBe("local");
    expect(areaWithoutState.state).toBe("");
    expect(areaWithoutState.county).toBe("");
  });

  it("never reads name, business, or email from the URL", () => {
    const sneaky = parseSignupPrefill({
      plan: "county",
      area: "collier",
      name: "From the URL",
      business: "URL Construction",
      email: "stolen@example.com",
      trades: "roofing",
    });
    expect(sneaky).toEqual({
      plan: "local",
      state: "",
      county: "",
      counties: [],
      states: [],
      trades: ["roofing"],
    });
    expect(JSON.stringify(sneaky)).not.toMatch(/stolen@example\.com|From the URL|URL Construction/);
    const src = readFileSync(new URL("../lib/signupPrefill.ts", import.meta.url), "utf8");
    expect(src).not.toMatch(/readParam\(search,\s*["']name["']\)/);
    expect(src).not.toMatch(/readParam\(search,\s*["']business["']\)/);
    expect(src).not.toMatch(/readParam\(search,\s*["']email["']\)/);
    const form = readFileSync(new URL("../components/site/PreferencesForm.tsx", import.meta.url), "utf8");
    expect(form).toContain('useState("")');
    expect(form).toContain("parseSignupPrefill");
  });
});

describe("privacy policy: unfinished sign-ups and Google row", () => {
  const SUBSCRIBE_BULLET =
    "- When you subscribe: before checkout, our site asks for your name, business name and email, plus your coverage area and trades, and gives your answers a random reference number. We send that reference and your email to Stripe when you go to checkout, so we can match your answers to your payment. Your email is included in the checkout link, so it may appear in your browser history. At Stripe checkout you enter your billing details, and Stripe may also collect your name and email. If you don't finish checkout, we keep what you entered for 90 days and then delete it. During that time we may send you one email reminding you to finish signing up, with a link to unsubscribe. We don't send any other marketing to unfinished sign-ups.";
  const GOOGLE_TD =
    "Receives the sign-up and preference forms on our site and stores the responses in a private spreadsheet only we can access. Responses include your name, business name and email address, your email choices, a record of any consent you gave, and the subscription choices you make before checkout (your coverage area and trades) with their reference number. If you signed up for the free sample while our sample form briefly asked for a trade and county, those answers are stored with your response; we don't use them to choose your sample. Google also receives your IP address and browser information when a form is sent. https://policies.google.com/privacy";

  it("includes More's section 1 subscribe bullet and section 3 Google row verbatim", async () => {
    const { PRIVACY_HTML } = await import("@/routes/privacy");
    expect(PRIVACY_HTML).toContain(SUBSCRIBE_BULLET);
    expect(PRIVACY_HTML).toContain(GOOGLE_TD);
    // rev3.7.1 whole page is regenerated in 160-char chunks, so check the joined HTML.
    expect(PRIVACY_HTML).toContain(
      "Unfinished sign-ups (details entered on our sign-up step without completing checkout): 90 days, then deleted. After that we keep only a scrambled (one-way hashed) form of your email address, with the date of any reminder we sent and any unsubscribe request, so we never send a second reminder or email you after you've opted out.",
    );
  });
});

describe("signup page: referrer policy in the built HTML", () => {
  it("includes <meta name=\"referrer\" content=\"no-referrer\"> in the prerendered signup page", () => {
    const html = readFileSync(new URL("../../.output/public/signup/index.html", import.meta.url), "utf8");
    expect(html).toMatch(/<meta\s+name="referrer"\s+content="no-referrer"\s*\/?>/i);
  });
});

describe("preferences step: no sessionStorage stash", () => {
  it("does not write picks to sessionStorage", () => {
    const src = readFileSync(new URL("../lib/submitPicks.ts", import.meta.url), "utf8");
    const form = readFileSync(new URL("../components/site/PreferencesForm.tsx", import.meta.url), "utf8");
    expect(src).not.toContain("stashPicks");
    expect(src).not.toContain("PICKS_STORAGE_KEY");
    expect(src).not.toContain("sessionStorage");
    expect(form).not.toContain("stashPicks");
    expect(form).not.toContain("sessionStorage");
  });
});


describe("home hero CTA wiring", () => {
  it("keeps the home headline and sample link unchanged", () => {
    const src = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
    expect(src).toContain("<HomeHeroCta />");
    expect(src).toContain("PLAN_COPY.heroHeadline");
    expect(src).toContain('href="#sample-band"');
    expect(src).toContain("Get the free weekly sample");
    expect(src).not.toContain('href="#search" className="btn-primary"');
  });
});

describe("homepage search prerender starts with no state", () => {
  it("asks the visitor to pick a state and does not default to Florida", () => {
    const html = readFileSync(new URL("../../.output/public/index.html", import.meta.url), "utf8");
    expect(html).toContain("Pick a state, then type a county");
    expect(html).toContain("Select a state");
    expect(html).not.toContain("Type a Florida county");
  });
});

describe("signup prerender defaults to Statewide", () => {
  it("checks the statewide coverage radio in the prerendered /signup/ HTML", () => {
    const html = readFileSync(new URL("../../.output/public/signup/index.html", import.meta.url), "utf8");
    expect(html).toMatch(/id="coverage-statewide"[^>]*checked/);
    expect(html).not.toMatch(/id="coverage-local"[^>]*checked/);
    expect(html).not.toMatch(/id="coverage-multi-county"[^>]*checked/);
    expect(html).not.toMatch(/id="coverage-multi-state"[^>]*checked/);
  });

  it("does not preselect a state in the prerendered /signup/ HTML", () => {
    const html = readFileSync(new URL("../../.output/public/signup/index.html", import.meta.url), "utf8");
    expect(html).toMatch(/id="prefs-state"[^>]*>/);
    expect(html).toContain("Select a state");
    expect(html).not.toMatch(/<option[^>]*value="FL"[^>]*selected/);
    expect(html).not.toMatch(/<select[^>]*id="prefs-state"[^>]*value="FL"/);
  });
});

describe("go-live: preview guards are off in the built site", () => {
  const out = (p: string) => readFileSync(new URL(`../../.output/public/${p}`, import.meta.url), "utf8");
  it("robots.txt allows all and lists the sitemap", () => {
    const robots = out("robots.txt");
    expect(robots).not.toMatch(/Disallow:\s*\//);
    expect(robots).toContain("Allow: /");
    expect(robots).toContain("Sitemap: https://localtradebids.com/sitemap.xml");
  });
  it("home and pricing have no DRAFT banner and are indexable", () => {
    for (const p of ["index.html", "pricing/index.html", "signup/index.html"]) {
      const html = out(p);
      expect(html).not.toContain("DRAFT PREVIEW");
      expect(html).not.toContain("noindex");
      expect(html).toContain('content="index, follow"');
    }
  });
});
