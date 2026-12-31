import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PRIVACY_HTML } from "@/routes/privacy";
import { REFERRAL_TERMS_HTML } from "@/routes/referral-terms";
import { REFUND_HTML, TERMS_HTML, TERMS_LAST_UPDATED } from "@/routes/terms";
import { STATIC_PRERENDER_PATHS } from "@/data/prerenderPages";

describe("offers redline v4 legal text", () => {
  it("keeps the existing-subscriber cutoff as the literal date December 29, 2026", () => {
    expect(TERMS_HTML).toContain("If you subscribed before December 29, 2026");
    expect(TERMS_HTML).not.toContain("If you subscribed before " + TERMS_LAST_UPDATED);
    const src = readFileSync(new URL("../routes/terms.tsx", import.meta.url), "utf8");
    expect(src).toContain("TODO: set TERMS_LAST_UPDATED to the actual publish date at merge time");
    expect(TERMS_LAST_UPDATED).toBe("December 31, 2026");
  });

  it("includes the graduate offer, stacking, and credit wording from the redline", () => {
    expect(TERMS_HTML).toContain(
      "We'll email you 7 days before the end to tell you it's ending. To continue, you must sign up yourself at checkout and agree to these Terms. Instructor codes are limited to 30 uses per term and expire 90 days after they're issued. Each graduate can use this offer once.",
    );
    expect(TERMS_HTML).toContain(
      "You can't combine discounts or codes. You can enter one code at checkout. If you qualify for more than one discount, you get only the larger discount.",
    );
    expect(TERMS_HTML).toContain('<h3 id="promo-codes">4.9 Promo codes and discounts</h3>');
    expect(TERMS_HTML).toContain('<h2 id="referral-program">16. Referral Program and partner offers</h2>');
    expect(TERMS_HTML).not.toContain("{#promo-codes}");
    expect(TERMS_HTML).not.toContain("[ANNUAL");
    expect(REFUND_HTML).toContain(
      "or a charge at the wrong price (including a charge that didn't apply the discount you were entitled to under Terms §4.9).",
    );
  });

  it("uses the Privacy Policy W-9 wording from the redline and names no tax-form vendor", () => {
    expect(PRIVACY_HTML).toContain(
      "If we pay you, we collect your Form W-9, which includes your Social Security number or other taxpayer ID, through a third-party tax-form (1099) service. We never store W-9s in our own files.",
    );
    expect(PRIVACY_HTML).not.toContain("TaxBandits");
    expect(PRIVACY_HTML).not.toContain("Tax1099");
    expect(PRIVACY_HTML).not.toContain("Track1099");
    expect(PRIVACY_HTML).toContain("Last updated: " + TERMS_LAST_UPDATED);
  });

  it("publishes Referral Program Terms 3.2 and the required heading ids, without annual clauses", () => {
    expect(REFERRAL_TERMS_HTML).toContain(
      "If the subscriber enters a code at checkout, that code decides who gets credit, even if the subscriber gets a different, larger discount.",
    );
    expect(REFERRAL_TERMS_HTML).toContain('<h2 id="association-chapters">16. Trade association chapters</h2>');
    expect(REFERRAL_TERMS_HTML).toContain('<h2 id="supply-house-partners">17. Supply-house partners</h2>');
    expect(REFERRAL_TERMS_HTML).not.toContain("{#association-chapters}");
    expect(REFERRAL_TERMS_HTML).not.toContain("{#supply-house-partners}");
    expect(REFERRAL_TERMS_HTML).not.toContain("Annual plans");
    expect(REFERRAL_TERMS_HTML).not.toContain("[ANNUAL");
    expect(STATIC_PRERENDER_PATHS).toContain("/referral-terms");
    expect(STATIC_PRERENDER_PATHS).toContain("/graduate");
  });

  it("does not link /graduate from the header or footer nav", () => {
    const layout = readFileSync(new URL("../components/site/Layout.tsx", import.meta.url), "utf8");
    expect(layout).not.toContain("/graduate");
    expect(layout).toContain('to="/referral-terms/"');
  });
});
