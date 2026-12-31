import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("mobile overflow: bid tables and legal tables stay in their wraps", () => {
  it("constrains bid-table-wrap and legal-table-wrap so wide tables do not expand the page", () => {
    const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
    const wrapBlock = css.slice(css.indexOf(".bid-table-wrap"), css.indexOf(".bid-table th"));
    expect(wrapBlock).toContain("overflow-x: auto");
    expect(wrapBlock).toContain("max-width: 100%");
    expect(wrapBlock).toContain("min-width: 0");
    expect(css).toContain(".legal-table-wrap");
    expect(css).toMatch(/\.legal-table-wrap\s*\{[^}]*overflow-x:\s*auto/);
    expect(css).toMatch(/\.legal-doc th,\s*\.legal-doc td\s*\{[^}]*overflow-wrap:\s*anywhere/);
    expect(css).toMatch(/\.bid-table \{[\s\S]*?max-width:\s*100%/);
    expect(css).toMatch(/\.legal-doc table \{[\s\S]*?max-width:\s*100%/);
    expect(css).toMatch(/\.bid-table th,\s*\.bid-table td\s*\{[^}]*overflow-wrap:\s*anywhere/);
  });

  it("wraps LegalDoc tables without changing the table copy", () => {
    const src = readFileSync(new URL("../components/site/ui.tsx", import.meta.url), "utf8");
    expect(src).toContain("legal-table-wrap");
    expect(src).toContain("wrapLegalTables");
    expect(src).toContain("dangerouslySetInnerHTML={{ __html: wrapLegalTables(html) }}");
  });
});

describe("bid table: stacked cards on phones", () => {
  it("stacks rows below 700px with labeled fields and a full-width notice link", () => {
    const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
    expect(css).toMatch(/@media \(max-width: 699px\)\s*\{[\s\S]*?\.bid-table tr/);
    expect(css).toContain("content: attr(data-label)");
    expect(css).toMatch(/\.bid-notice-link\s*\{[^}]*width:\s*100%/);
    const src = readFileSync(new URL("../components/site/ui.tsx", import.meta.url), "utf8");
    expect(src).toContain('data-label="County"');
    expect(src).toContain('data-label="Due date"');
    expect(src).toContain('data-label="Trade"');
    expect(src).toContain("View official notice");
  });
});

describe("free sample form: trade/county pickers stay behind SITE.sampleTradePicker", () => {
  it("keeps the flag off by default and still logs statewide/all trades on the flag-off path", () => {
    const site = readFileSync(new URL("../config/site.ts", import.meta.url), "utf8");
    expect(site).toContain("sampleTradePicker: false");
    const src = readFileSync(new URL("../components/site/ui.tsx", import.meta.url), "utf8");
    const band = src.slice(src.indexOf("export function SampleBand"), src.indexOf("export function EmailPanel"));
    expect(band).toContain("isSampleTradePickerOn()");
    expect(band).toContain('pickerOn ? encodeSampleCounty(countyValue) : ""');
    expect(band).toContain('name="state"');
    expect(band).toContain("Select your state");
    expect(band).toContain('formName: "sample-band"');
    expect(band).toContain('<MarketingOptIn formId="sample-band" />');
  });
});

import { shortRegionName, regionsForState, regionCountyNames } from "@/data/states";
describe("signup region picker short names (Andrew Nov 18 2:12 AM ET)", () => {
  it("shows plain region names, ids unchanged", () => {
    const regions = regionsForState("FL");
    expect(regions.map((r) => shortRegionName(r.name))).toEqual([
      "Apalachee", "Central Florida", "East Central Florida", "Emerald Coast", "North Central Florida",
      "Northeast Florida", "South Florida", "Southwest Florida", "Tampa Bay", "Treasure Coast",
    ]);
    expect(regions[0]?.id).toBe("fl-apalachee");
    expect(regionCountyNames("FL", regions[0]!)[0]).toBe("Calhoun");
  });
});
