import { describe, expect, it } from "vitest";
import { FLORIDA_COUNTIES } from "@/data/ltb";
import { LISTING_STATE_SLUGS, countiesForStateSlug } from "@/data/listingStates";
import {
  DC_DISPLAY_NAME,
  formatBidCountyLabel,
  formatCountyName,
  formatHomepageLocation,
  indefiniteArticle,
  jurisdictionSearchNoun,
  jurisdictionSectionHeading,
  jurisdictionUnitLabel,
} from "@/lib/countyName";
import { countyMeta, countyTitle, countyTradeTitle } from "@/lib/seo";
import { TRADES } from "@/data/ltb";
import { noOpenBidsText } from "@/components/site/ui";

describe("formatCountyName", () => {
  it("appends County only to bare county names", () => {
    expect(formatCountyName("Collier")).toBe("Collier County");
    expect(formatCountyName("Hillsborough")).toBe("Hillsborough County");
    expect(formatCountyName("Miami-Dade")).toBe("Miami-Dade County");
  });

  it("leaves parish, borough, census area, and municipality names unchanged", () => {
    expect(formatCountyName("Assumption Parish")).toBe("Assumption Parish");
    expect(formatCountyName("Anchorage Municipality")).toBe("Anchorage Municipality");
    expect(formatCountyName("Southeast Fairbanks Census Area")).toBe(
      "Southeast Fairbanks Census Area",
    );
    expect(formatCountyName("Kenai Peninsula Borough")).toBe("Kenai Peninsula Borough");
    expect(formatCountyName("Juneau City and Borough")).toBe("Juneau City and Borough");
    expect(formatCountyName("Skagway Municipality")).toBe("Skagway Municipality");
  });

  it("leaves independent cities and Honolulu unchanged", () => {
    expect(formatCountyName("Baltimore City")).toBe("Baltimore City");
    expect(formatCountyName("St. Louis City")).toBe("St. Louis City");
    expect(formatCountyName("Richmond City")).toBe("Richmond City");
    expect(formatCountyName("Carson City")).toBe("Carson City");
    expect(formatCountyName("Virginia Beach City")).toBe("Virginia Beach City");
    expect(formatCountyName("Honolulu City and County")).toBe("Honolulu City and County");
  });

  it("preserves Virginia counties whose stored names end in City", () => {
    expect(formatCountyName("Charles City")).toBe("Charles City County");
    expect(formatCountyName("James City")).toBe("James City County");
  });

  it("does not double-suffix names that already end with County", () => {
    expect(formatCountyName("Collier County")).toBe("Collier County");
    expect(formatCountyName("charles city")).toBe("charles city County");
  });

  it("is case-insensitive for county-equivalent suffixes", () => {
    expect(formatCountyName("assumption parish")).toBe("assumption parish");
    expect(formatCountyName("KENAI PENINSULA BOROUGH")).toBe("KENAI PENINSULA BOROUGH");
    expect(formatCountyName("baltimore city")).toBe("baltimore city");
  });

  it("never produces a double suffix for any listing-state jurisdiction", () => {
    const cityCounties = new Set(["Charles City", "James City"]);
    for (const stateSlug of LISTING_STATE_SLUGS) {
      for (const county of countiesForStateSlug(stateSlug)) {
        const formatted = formatCountyName(county.name);
        expect(formatted, `${stateSlug}/${county.slug}`).not.toMatch(
          /\b(Parish|Borough|Census Area|Municipality|City and County) County$/i,
        );
        if (stateSlug === "district-of-columbia") {
          expect(formatted, `${stateSlug}/${county.slug}`).toBe(DC_DISPLAY_NAME);
          expect(formatted).not.toMatch(/County/i);
          continue;
        }
        if (/\bCity$/i.test(county.name) && !cityCounties.has(county.name)) {
          expect(formatted, `${stateSlug}/${county.name}`).toBe(county.name);
        }
        if (cityCounties.has(county.name)) {
          expect(formatted).toBe(`${county.name} County`);
        }
        if (!/\b(Parish|Borough|Census Area|Municipality|City|County)$/i.test(county.name)) {
          expect(formatted).toBe(`${county.name} County`);
        }
      }
    }
    expect(FLORIDA_COUNTIES.every((c) => formatCountyName(c.name) === `${c.name} County`)).toBe(
      true,
    );
  });
});

describe("jurisdiction labels", () => {
  it("uses parishes for Louisiana and boroughs for Alaska", () => {
    expect(jurisdictionUnitLabel("louisiana", 64)).toBe("parishes");
    expect(jurisdictionUnitLabel("louisiana", 1)).toBe("parish");
    expect(jurisdictionUnitLabel("alaska", 30)).toBe("boroughs & census areas");
    expect(jurisdictionUnitLabel("florida", 67)).toBe("counties");
    expect(jurisdictionSectionHeading("louisiana")).toBe("By parish");
    expect(jurisdictionSectionHeading("alaska")).toBe("By borough or census area");
    expect(jurisdictionSectionHeading("georgia")).toBe("By county");
    expect(jurisdictionSearchNoun("louisiana")).toBe("parish");
    expect(jurisdictionSearchNoun("alaska")).toBe("borough or census area");
    expect(jurisdictionUnitLabel("district-of-columbia", 1)).toBe("district");
    expect(jurisdictionSectionHeading("district-of-columbia")).toBe("By district");
    expect(jurisdictionSearchNoun("district-of-columbia")).toBe("district");
    expect(indefiniteArticle("Alaska")).toBe("an");
    expect(indefiniteArticle("Louisiana")).toBe("a");
  });
});

describe("formatted names in SEO and empty-state copy", () => {
  it("keeps Florida county titles unchanged", () => {
    expect(countyTitle("Hillsborough")).toBe(
      "Hillsborough County, FL Government Bids | LocalTradeBids",
    );
    expect(countyTradeTitle(TRADES.find((t) => t.slug === "plumbing-hvac")!, "Hillsborough")).toBe(
      "Hillsborough County, FL Plumbing & HVAC Bids",
    );
  });

  it("does not append County to parish, borough, or independent-city titles", () => {
    expect(countyTitle("Assumption Parish", "LA")).toContain("Assumption Parish, LA");
    expect(countyTitle("Assumption Parish", "LA")).not.toContain("Parish County");
    expect(countyTitle("Kenai Peninsula Borough", "AK")).not.toContain("Borough County");
    expect(countyTitle("Baltimore City", "MD")).toContain("Baltimore City, MD");
    expect(countyTitle("Baltimore City", "MD")).not.toContain("Baltimore City County");
    expect(countyTitle("Charles City", "VA")).toContain("Charles City County, VA");
    expect(countyMeta("Anchorage Municipality", false, "AK")).toContain(
      "Anchorage Municipality, AK",
    );
    expect(countyMeta("Anchorage Municipality", false, "AK")).not.toContain(
      "Municipality County",
    );
  });

  it("uses the formatted name in no-bids copy", () => {
    expect(noOpenBidsText("Assumption Parish")).toBe(
      "No open bids are listed for Assumption Parish right now. Get the free weekly sample, or check a nearby county.",
    );
    expect(noOpenBidsText("Charles City")).toContain("Charles City County");
    expect(noOpenBidsText("Leon")).toContain("Leon County");
  });

  it("never renders District of Columbia County", () => {
    for (const name of [
      "District of Columbia",
      "District of Columbia County",
      "Washington, DC",
      "Washington DC",
      "DC",
    ]) {
      expect(formatCountyName(name), name).toBe("Washington, DC");
      expect(formatCountyName(name), name).not.toMatch(/County/i);
      expect(formatBidCountyLabel(name), name).toBe("Washington, DC");
    }
    expect(countyTitle("District of Columbia", "DC")).toBe(
      "Washington, DC Government Bids | LocalTradeBids",
    );
    expect(countyTitle("District of Columbia", "DC")).not.toContain("DC, DC");
    expect(countyTitle("District of Columbia", "DC")).not.toContain("District of Columbia County");
    expect(noOpenBidsText("District of Columbia")).toBe(
      "No open bids are listed for Washington, DC right now. Get the free weekly sample, or check nearby Maryland or Virginia.",
    );
    expect(noOpenBidsText("District of Columbia")).not.toContain("nearby county");
    expect(noOpenBidsText("District of Columbia")).not.toContain("District of Columbia County");
    expect(noOpenBidsText("District of Columbia County")).not.toContain("County");
    expect(formatHomepageLocation("District of Columbia", "DC")).toBe("Washington, DC");
    expect(formatHomepageLocation("Travis", "TX")).toBe("Travis, TX");
  });
});
