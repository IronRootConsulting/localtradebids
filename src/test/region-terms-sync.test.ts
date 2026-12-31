import { describe, expect, it } from "vitest";
import { REFUND_HTML, TERMS_HTML, TERMS_LAST_UPDATED } from "@/routes/terms";

// National plans replaced the Florida Region lists. Terms text is the v3 file; this test
// checks the anchors and plan table the pricing page links to, without pinning region lists.
describe("national plan terms anchors and table", () => {
  it("uses one publish-date constant and the required heading ids", () => {
    expect(TERMS_LAST_UPDATED).toBe("December 31, 2026");
    expect(TERMS_HTML).toContain('id="quiet-area-offer"');
    expect(TERMS_HTML).toContain("<h3 id=\"quiet-area-offer\">4.8 Quiet-area offer</h3>");
    expect(TERMS_HTML).toContain('<h3 id="promo-codes">4.9 Promo codes and discounts</h3>');
    expect(TERMS_HTML).toContain('<h2 id="referral-program">16. Referral Program and partner offers</h2>');
    expect(TERMS_HTML).not.toContain("{#quiet-area-offer}");
    expect(TERMS_HTML).not.toContain("{#promo-codes}");
    expect(TERMS_HTML).not.toContain("{#referral-program}");
    expect(TERMS_HTML).not.toContain("heading id=quiet-area-offer");
    expect(REFUND_HTML).toContain('<h2 id="refund-policy">LocalTradeBids — Refund Policy</h2>');
    expect(TERMS_HTML).toContain("If you subscribed before December 29, 2026");
    expect(TERMS_HTML).not.toContain("If you subscribed before " + TERMS_LAST_UPDATED);
    expect(TERMS_HTML).not.toContain("[publish date]");
    expect(REFUND_HTML).not.toContain("[publish date]");
    expect(TERMS_HTML).toContain("<strong>Version:</strong> 4");
    expect(REFUND_HTML).toContain("<strong>Version:</strong> 4");
  });

  it("lists the four national monthly plans and drops the Florida region list", () => {
    expect(TERMS_HTML).toContain("<td>Local Area</td>");
    expect(TERMS_HTML).toContain("<strong>$29 per month</strong>");
    expect(TERMS_HTML).toContain("<td>Multi-County</td>");
    expect(TERMS_HTML).toContain("<strong>$49 per month</strong>");
    expect(TERMS_HTML).toContain("<td>Statewide</td>");
    expect(TERMS_HTML).toContain("<strong>$69 per month</strong>");
    expect(TERMS_HTML).toContain("<td>Multi-State</td>");
    expect(TERMS_HTML).toContain("<strong>$89 per month</strong>");
    expect(TERMS_HTML).not.toContain("Apalachee Regional Planning Council");
    expect(TERMS_HTML).not.toContain("One Florida region, from the list below");
  });
});
