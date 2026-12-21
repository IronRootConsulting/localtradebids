// Static data for the LocalTradeBids preview. Do not edit bid rows by hand.
// Source: Bede's PoC Opportunities sheet (tab "Opportunities"), read 2026-11-17. Public rows only.

export type Trade = {
  slug: string;
  name: string;
  shortName: string;
  lc: string;
  lcShort: string;
  sheetKey: string;
  scope: string;
};
export type County = { slug: string; name: string };
export type State = { slug: string; name: string; code: string; live: boolean };
export type Bid = {
  id: string;
  title: string;
  agency: string;
  county: string;
  countySlug: string;
  trade: string;
  dueDate: string;
  dueDateISO: string;
  sourceUrl: string;
};

export const SAMPLE_BIDS_AS_OF = "2026-11-17";

// Trade names and slugs: five approved 6:40 AM ET, plus Landscaping and
// Painting (Andrew, 7:06 AM ET Nov 17, via Bernard), plus Fire & Life Safety
// (Andrew, 7:28 AM ET Nov 18; copy v2.1 approved 8:09 AM ET Nov 18, Ignatius
// sha 2d40c175). Eight trades total. Fire & Life Safety goes after Painting.
// shortName "Fire Safety" is for SEO <title> fallback only (fitTitle in lib/seo.ts).
export const TRADES: Trade[] = [
  {
    slug: "roofing",
    name: "Roofing",
    shortName: "Roofing",
    lc: "roofing",
    lcShort: "roofing",
    sheetKey: "roofing",
    scope: "Roofing and re-roofing projects for public agencies. Not design-only or inspection-only contracts, or supply-only purchases.",
  },
  {
    slug: "electrical",
    name: "Electrical",
    shortName: "Electrical",
    lc: "electrical",
    lcShort: "electrical",
    sheetKey: "electrical",
    scope: "Electrical work, including lighting, generators, transformers, switchgear and UPS replacement. Not design-only contracts or supply-only purchases.",
  },
  {
    slug: "plumbing-hvac",
    name: "Plumbing & HVAC",
    shortName: "Plumbing & HVAC",
    lc: "plumbing and HVAC",
    lcShort: "plumbing and HVAC",
    sheetKey: "plumbing_hvac",
    scope: "Plumbing, backflow, HVAC and air-conditioning work, including chillers, cooling towers and mechanical system upgrades.",
  },
  {
    slug: "sitework-heavy-civil",
    name: "Sitework & Heavy Civil",
    shortName: "Sitework & Civil",
    lc: "sitework and heavy civil",
    lcShort: "sitework and civil",
    sheetKey: "sitework_heavy_civil",
    scope: "Site prep, grading, excavation, dredging, paving, roads, bridges, water, sewer and stormwater, demolition and concrete work.",
  },
  {
    slug: "commercial-general-contracting",
    name: "Commercial General Contracting",
    shortName: "Commercial GC",
    lc: "commercial general contracting",
    lcShort: "commercial GC",
    sheetKey: "commercial_gc",
    scope: "New buildings, renovations, building repairs, design-build and construction-manager projects. Not single-family homes or housing rehab.",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    shortName: "Landscaping",
    lc: "landscaping",
    lcShort: "landscaping",
    sheetKey: "landscaping",
    scope: "Mowing, edging, planting, mulch, lawn care and grounds maintenance, plus tree trimming and removal, right-of-way vegetation and debris clearing, and herbicide spraying. Not landscape architecture or design, pest control, tree sales, or equipment, plant, mulch, tree and herbicide purchases (supply only).",
  },
  {
    slug: "painting",
    name: "Painting",
    shortName: "Painting",
    lc: "painting",
    lcShort: "painting",
    sheetKey: "painting",
    scope: "Interior and exterior painting, plus parking-lot striping. Not road or traffic markings, vehicle painting, paint purchases or pressure washing.",
  },
  {
    slug: "fire-life-safety",
    name: "Fire & Life Safety",
    shortName: "Fire Safety",
    lc: "fire and life safety",
    lcShort: "fire and life safety",
    sheetKey: "fire_life_safety",
    scope: "Fire alarm, fire sprinkler, standpipe and fire suppression systems, including kitchen hood suppression, plus fire extinguisher service: installation, repair, replacement, inspection, testing, maintenance and fire alarm monitoring. Not design, engineering, consulting or plan-review contracts, fire stations, fire apparatus or vehicles, hydrants, lawn or irrigation sprinklers, security alarm monitoring, or equipment and extinguisher purchases (supply only).",
  },
];

export const FLORIDA_COUNTIES: County[] = [
  {
    "slug": "alachua",
    "name": "Alachua"
  },
  {
    "slug": "baker",
    "name": "Baker"
  },
  {
    "slug": "bay",
    "name": "Bay"
  },
  {
    "slug": "bradford",
    "name": "Bradford"
  },
  {
    "slug": "brevard",
    "name": "Brevard"
  },
  {
    "slug": "broward",
    "name": "Broward"
  },
  {
    "slug": "calhoun",
    "name": "Calhoun"
  },
  {
    "slug": "charlotte",
    "name": "Charlotte"
  },
  {
    "slug": "citrus",
    "name": "Citrus"
  },
  {
    "slug": "clay",
    "name": "Clay"
  },
  {
    "slug": "collier",
    "name": "Collier"
  },
  {
    "slug": "columbia",
    "name": "Columbia"
  },
  {
    "slug": "desoto",
    "name": "DeSoto"
  },
  {
    "slug": "dixie",
    "name": "Dixie"
  },
  {
    "slug": "duval",
    "name": "Duval"
  },
  {
    "slug": "escambia",
    "name": "Escambia"
  },
  {
    "slug": "flagler",
    "name": "Flagler"
  },
  {
    "slug": "franklin",
    "name": "Franklin"
  },
  {
    "slug": "gadsden",
    "name": "Gadsden"
  },
  {
    "slug": "gilchrist",
    "name": "Gilchrist"
  },
  {
    "slug": "glades",
    "name": "Glades"
  },
  {
    "slug": "gulf",
    "name": "Gulf"
  },
  {
    "slug": "hamilton",
    "name": "Hamilton"
  },
  {
    "slug": "hardee",
    "name": "Hardee"
  },
  {
    "slug": "hendry",
    "name": "Hendry"
  },
  {
    "slug": "hernando",
    "name": "Hernando"
  },
  {
    "slug": "highlands",
    "name": "Highlands"
  },
  {
    "slug": "hillsborough",
    "name": "Hillsborough"
  },
  {
    "slug": "holmes",
    "name": "Holmes"
  },
  {
    "slug": "indian-river",
    "name": "Indian River"
  },
  {
    "slug": "jackson",
    "name": "Jackson"
  },
  {
    "slug": "jefferson",
    "name": "Jefferson"
  },
  {
    "slug": "lafayette",
    "name": "Lafayette"
  },
  {
    "slug": "lake",
    "name": "Lake"
  },
  {
    "slug": "lee",
    "name": "Lee"
  },
  {
    "slug": "leon",
    "name": "Leon"
  },
  {
    "slug": "levy",
    "name": "Levy"
  },
  {
    "slug": "liberty",
    "name": "Liberty"
  },
  {
    "slug": "madison",
    "name": "Madison"
  },
  {
    "slug": "manatee",
    "name": "Manatee"
  },
  {
    "slug": "marion",
    "name": "Marion"
  },
  {
    "slug": "martin",
    "name": "Martin"
  },
  {
    "slug": "miami-dade",
    "name": "Miami-Dade"
  },
  {
    "slug": "monroe",
    "name": "Monroe"
  },
  {
    "slug": "nassau",
    "name": "Nassau"
  },
  {
    "slug": "okaloosa",
    "name": "Okaloosa"
  },
  {
    "slug": "okeechobee",
    "name": "Okeechobee"
  },
  {
    "slug": "orange",
    "name": "Orange"
  },
  {
    "slug": "osceola",
    "name": "Osceola"
  },
  {
    "slug": "palm-beach",
    "name": "Palm Beach"
  },
  {
    "slug": "pasco",
    "name": "Pasco"
  },
  {
    "slug": "pinellas",
    "name": "Pinellas"
  },
  {
    "slug": "polk",
    "name": "Polk"
  },
  {
    "slug": "putnam",
    "name": "Putnam"
  },
  {
    "slug": "st-johns",
    "name": "St. Johns"
  },
  {
    "slug": "st-lucie",
    "name": "St. Lucie"
  },
  {
    "slug": "santa-rosa",
    "name": "Santa Rosa"
  },
  {
    "slug": "sarasota",
    "name": "Sarasota"
  },
  {
    "slug": "seminole",
    "name": "Seminole"
  },
  {
    "slug": "sumter",
    "name": "Sumter"
  },
  {
    "slug": "suwannee",
    "name": "Suwannee"
  },
  {
    "slug": "taylor",
    "name": "Taylor"
  },
  {
    "slug": "union",
    "name": "Union"
  },
  {
    "slug": "volusia",
    "name": "Volusia"
  },
  {
    "slug": "wakulla",
    "name": "Wakulla"
  },
  {
    "slug": "walton",
    "name": "Walton"
  },
  {
    "slug": "washington",
    "name": "Washington"
  }
];

export const STATES: State[] = [
  { slug: "alabama", name: "Alabama", code: "AL", live: false },
  { slug: "alaska", name: "Alaska", code: "AK", live: false },
  { slug: "arizona", name: "Arizona", code: "AZ", live: false },
  { slug: "arkansas", name: "Arkansas", code: "AR", live: false },
  { slug: "california", name: "California", code: "CA", live: false },
  { slug: "colorado", name: "Colorado", code: "CO", live: false },
  { slug: "connecticut", name: "Connecticut", code: "CT", live: false },
  { slug: "delaware", name: "Delaware", code: "DE", live: false },
  { slug: "florida", name: "Florida", code: "FL", live: true },
  { slug: "georgia", name: "Georgia", code: "GA", live: false },
  { slug: "hawaii", name: "Hawaii", code: "HI", live: false },
  { slug: "idaho", name: "Idaho", code: "ID", live: false },
  { slug: "illinois", name: "Illinois", code: "IL", live: false },
  { slug: "indiana", name: "Indiana", code: "IN", live: false },
  { slug: "iowa", name: "Iowa", code: "IA", live: false },
  { slug: "kansas", name: "Kansas", code: "KS", live: false },
  { slug: "kentucky", name: "Kentucky", code: "KY", live: false },
  { slug: "louisiana", name: "Louisiana", code: "LA", live: false },
  { slug: "maine", name: "Maine", code: "ME", live: false },
  { slug: "maryland", name: "Maryland", code: "MD", live: false },
  { slug: "massachusetts", name: "Massachusetts", code: "MA", live: false },
  { slug: "michigan", name: "Michigan", code: "MI", live: false },
  { slug: "minnesota", name: "Minnesota", code: "MN", live: false },
  { slug: "mississippi", name: "Mississippi", code: "MS", live: false },
  { slug: "missouri", name: "Missouri", code: "MO", live: false },
  { slug: "montana", name: "Montana", code: "MT", live: false },
  { slug: "nebraska", name: "Nebraska", code: "NE", live: false },
  { slug: "nevada", name: "Nevada", code: "NV", live: false },
  { slug: "new-hampshire", name: "New Hampshire", code: "NH", live: false },
  { slug: "new-jersey", name: "New Jersey", code: "NJ", live: false },
  { slug: "new-mexico", name: "New Mexico", code: "NM", live: false },
  { slug: "new-york", name: "New York", code: "NY", live: false },
  { slug: "north-carolina", name: "North Carolina", code: "NC", live: false },
  { slug: "north-dakota", name: "North Dakota", code: "ND", live: false },
  { slug: "ohio", name: "Ohio", code: "OH", live: false },
  { slug: "oklahoma", name: "Oklahoma", code: "OK", live: false },
  { slug: "oregon", name: "Oregon", code: "OR", live: false },
  { slug: "pennsylvania", name: "Pennsylvania", code: "PA", live: false },
  { slug: "rhode-island", name: "Rhode Island", code: "RI", live: false },
  { slug: "south-carolina", name: "South Carolina", code: "SC", live: false },
  { slug: "south-dakota", name: "South Dakota", code: "SD", live: false },
  { slug: "tennessee", name: "Tennessee", code: "TN", live: false },
  { slug: "texas", name: "Texas", code: "TX", live: false },
  { slug: "utah", name: "Utah", code: "UT", live: false },
  { slug: "vermont", name: "Vermont", code: "VT", live: false },
  { slug: "virginia", name: "Virginia", code: "VA", live: false },
  { slug: "washington", name: "Washington", code: "WA", live: false },
  { slug: "west-virginia", name: "West Virginia", code: "WV", live: false },
  { slug: "wisconsin", name: "Wisconsin", code: "WI", live: false },
  { slug: "wyoming", name: "Wyoming", code: "WY", live: false }
];

// Real public rows copied exactly from the sheet (title, agency, county, due_date, url). dueDateISO is a parsed copy for sorting only.
export type Region = { id: string; number: number; name: string; countySlugs: string[] };

/** Bede region map, sha256 d03cbed3d66f46b11f1c849c7952b31d819ef4f18902f755060f3bf0472c2fd4 */
export const REGIONS: Region[] = [
  { id: "fl-north-central", number: 3, name: "North Central Florida Regional Planning Council", countySlugs: [
    "alachua", "bradford", "columbia", "dixie", "gilchrist", "hamilton", "lafayette", "levy", "madison", "suwannee", "taylor", "union",
  ] },
  { id: "fl-northeast", number: 4, name: "Northeast Florida Regional Council", countySlugs: [
    "baker", "clay", "duval", "flagler", "nassau", "putnam", "st-johns",
  ] },
  { id: "fl-emerald-coast", number: 1, name: "Emerald Coast Regional Council", countySlugs: [
    "bay", "escambia", "holmes", "okaloosa", "santa-rosa", "walton", "washington",
  ] },
  { id: "fl-east-central", number: 6, name: "East Central Florida Regional Planning Council", countySlugs: [
    "brevard", "lake", "marion", "orange", "osceola", "seminole", "sumter", "volusia",
  ] },
  { id: "fl-south", number: 11, name: "South Florida Regional Planning Council", countySlugs: [
    "broward", "miami-dade", "monroe",
  ] },
  { id: "fl-apalachee", number: 2, name: "Apalachee Regional Planning Council", countySlugs: [
    "calhoun", "franklin", "gadsden", "gulf", "jackson", "jefferson", "leon", "liberty", "wakulla",
  ] },
  { id: "fl-southwest", number: 9, name: "Southwest Florida Regional Planning Council", countySlugs: [
    "charlotte", "collier", "glades", "hendry", "lee", "sarasota",
  ] },
  { id: "fl-tampa-bay", number: 8, name: "Tampa Bay Regional Planning Council", countySlugs: [
    "citrus", "hernando", "hillsborough", "manatee", "pasco", "pinellas",
  ] },
  { id: "fl-central", number: 7, name: "Central Florida Regional Planning Council", countySlugs: [
    "desoto", "hardee", "highlands", "okeechobee", "polk",
  ] },
  { id: "fl-treasure-coast", number: 10, name: "Treasure Coast Regional Planning Council", countySlugs: [
    "indian-river", "martin", "palm-beach", "st-lucie",
  ] },
];

// BEGIN PUBLIC_PAGES (generated)
// Source: precision:~/ltb/data/out/site/ltb_public_pages.json
// sha256 295a919cb72edb76133b26846c157f00fd7c61341c88f6ff4bf50a76a5f99b84; as_of 2026-12-21; generated_at 2026-12-21T07:14:08-05:00
// 482 pages, 658 rows. Rule: shown = min(3, max(1, floor(open/2))); pages with open_count=0 are omitted; county-local bids first, then Statewide
// Regenerate: python3 -m ltb.publish (Precision, ~/Isidore/ltb)
// Page key: county slug, trade slug, or county/trade. Missing key = 0 open bids.
// Page: [open_count, shown_count, more_count, rows, statewide_count, local_count, local_shown(, statewide_shown, unlisted_count)]. Rows in Bede's order, never re-sorted.
// rows = local_rows, then statewide_rows, then unlisted_rows; the last two elements are present only when the page has unlisted bids.
// statewide_count: Statewide-only bids inside open_count (county pages include them; label them Statewide).
// unlisted_count: bids with no county listed ('Federal, location not listed' / 'Florida (county not listed)'); home and statewide trade pages only.
// Row: [title, agency, county, trade, due (YYYY-MM-DD, blank, or verbatim), url, opportunity_id]
export type PublicRow = [string, string, string, string, string, string, string];
export type PublicPage = [number, number, number, PublicRow[], number, number, number, number?, number?];
export const PUBLIC_PAGES_AS_OF = "2026-12-21";
export const PUBLIC_PAGES: Record<string, PublicPage> = {
  "home": [190,3,187,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"]],8,102,3,0,80],
  "alachua": [11,3,8,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"],["Request for Quotes","Alachua County Housing Authority","Alachua","commercial-general-contracting","2027-01-20","https://acha-fl.com/procurement/","0751803db5b009e0"],["ITB 2027-01","City of Newberry Community Redevelopment Agency","Alachua","commercial-general-contracting","2027-01-14","https://www.bidexpress.com/businesses/88473/home","d9af8287a5420489"]],8,3,3],
  "baker": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "bay": [12,3,9,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"],["Minnesota Ave. to Timbers Crossing Watermain Loop PE File #1500.105","City of Lynn Haven","Bay","sitework-heavy-civil","2027-01-12","https://www.cityoflynnhaven.gov/bids.aspx?bidID=169","e52c821643c35a32"],["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","sitework-heavy-civil","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"]],8,4,3],
  "bradford": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "brevard": [12,3,9,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"],["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"],["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2027-01-07","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"]],8,4,3],
  "broward": [14,3,11,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"],["2026-14 51st Year CDBG Mickel Park Electrical Upgrades - Re-Bid","Wilton Drive Improvement District","Broward","electrical","","https://www.wiltonmanors.gov/bids.aspx?bidID=165","7feb97efbe5c66a3"],["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"]],8,6,3],
  "calhoun": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "charlotte": [9,3,6,[["Ackerman Vacuum Sewer Zone 4 - Plumbing Contract 2","Charlotte County","Charlotte","plumbing-hvac","2027-01-06","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","5ff043ea83aaac5d"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],8,1,1],
  "citrus": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "clay": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "collier": [10,3,7,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"],["Wellfield Flood Hardening Project","Port of The Islands Community Improvement District","Collier","sitework-heavy-civil","2026-12-21","https://poicid.com/","723e80b42691c04e"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],8,2,2],
  "columbia": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "desoto": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "dixie": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "duval": [11,3,8,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["RFP 27-01 Tree Inventory Services","City of Atlantic Beach","Duval","landscaping","2026-12-30","https://www.coab.us/bids.aspx?bidID=405","99cd86907f8bba53"],["ITB C-894 RTR Facility at JAX","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/MoreInfo.aspx?id=866","c1a7567532fb86b4"]],8,3,3],
  "escambia": [25,3,22,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["27-005 West Main Street Corridor Improvements","Pensacola International Airport","Escambia","commercial-general-contracting","2027-01-19","https://cityofpensacola.com/bids.aspx?bidID=656","0582fc07559f86bc"]],8,17,3],
  "flagler": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "franklin": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "gadsden": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "gilchrist": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "glades": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "gulf": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "hamilton": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "hardee": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "hendry": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "hernando": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "highlands": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "hillsborough": [15,3,12,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"],["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"]],8,7,3],
  "holmes": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "indian-river": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "jackson": [10,3,7,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","sitework-heavy-civil","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"],["CR 167 (South Street) \u2013 Pedestrian Improvements from Eva Mae Street to McPherson Street","City of Marianna","Jackson","sitework-heavy-civil","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=74","9bca5a5ff39e016d"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],8,2,2],
  "jefferson": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "lafayette": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "lake": [12,3,9,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"],["Hall Circle Vault Box","City of Leesburg","Lake","sitework-heavy-civil","2027-01-15","https://www.myvendorlink.com/external/bids?a=21","e766df128b2cb6cf"],["Mascotte Fl - Knight Street Water Treatment Plant","City of Mascotte","Lake","sitework-heavy-civil","","https://www.cityofmascotte.com/bids.aspx?bidID=17","6baea1977c4baf15"]],8,4,3],
  "lee": [11,3,8,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"],["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"],["Construction Management Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","sitework-heavy-civil","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260690","cd6fdf7e14e96c06"]],8,3,3],
  "leon": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "levy": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "liberty": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "madison": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "manatee": [9,3,6,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],8,1,1],
  "marion": [10,3,7,[["ITB12032600000163 - Ocala Golf Club Bunker Renovations","City of Ocala","Marion","commercial-general-contracting","2027-01-19","https://florida.prorfx.com/bids/ITB12032600000163","228a05e9a7943060"],["Residential Rehabilitation - Donaldson (20 SW 24th Ave.)","City of Ocala","Marion","commercial-general-contracting","2026-12-23","https://florida.prorfx.com/Listings.aspx","e43ab0e861a8f260"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],8,2,2],
  "martin": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "miami-dade": [18,3,15,[["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"],["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],8,10,3],
  "monroe": [17,3,14,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["Gillett Road Bridge Preventive Maintenance Sole Contact: Andrew Kinsley - [email protected]","Monroe County Industrial Development Authority","Monroe","sitework-heavy-civil","2027-01-08","https://www2.monroecounty.gov/bid/list/publicsp","7b3efeadc6cefc12"],["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-04","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],8,9,3],
  "nassau": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "okaloosa": [20,3,17,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["27-001 ITB - Golf Course Range Tee Renovation","City of Fort Walton Beach (CivicEngage path)","Okaloosa","commercial-general-contracting","2027-01-07","https://www.bidnetdirect.com/florida/solicitations/open-bids/27-001-ITB-Golf-Course-Range-Tee-Renovation/0000444479?purchasingGroupId=8408751&origin=2","3769157b57ab56b4"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],8,12,3],
  "okeechobee": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "orange": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "osceola": [11,3,8,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"],["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"],["Advanced Traffic Management System (ATMS) Phase 6, Along Boggy Creek Road, from Simpson Road to Narcoossee Road (LAP) (FDOT FPID 448775-1-58-01) Federal Aid Number D526-001-B","Osceola County","Osceola","sitework-heavy-civil","2027-01-05","https://vendorlink.osceola.org/external/bids","9bcec48c4cf60df5"]],8,3,3],
  "palm-beach": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "pasco": [9,3,6,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],8,1,1],
  "pinellas": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "polk": [10,3,7,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"],["E1Y95-R0","FDOT District 1","Polk","sitework-heavy-civil","2027-01-21","https://www.fdot.gov/contracts/district-offices/d1/lettings/dist-letting-project-info.shtm","517e961550920c10"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],8,2,2],
  "putnam": [11,3,8,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"],["PLATT DREW RECLAMATION FACILITY HEADWORKS REHABILITATION PROJECT","Palatka Downtown Redevelopment Agency","Putnam","commercial-general-contracting","","https://palatka-fl.gov/bids.aspx?bidID=225","68a5856472271670"],["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County School District","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","cc8fc6fbab667489"]],8,3,3],
  "st-johns": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "st-lucie": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "santa-rosa": [21,3,18,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2027-01-07","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],8,13,3],
  "sarasota": [9,3,6,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],8,1,1],
  "seminole": [9,3,6,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],8,1,1],
  "sumter": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "suwannee": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "taylor": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "union": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "volusia": [14,3,11,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],8,6,3],
  "wakulla": [8,3,5,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],8,0,0],
  "walton": [19,3,16,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],8,11,3],
  "washington": [12,3,9,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"],["E319A","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","3ea2870b6c89dc0c"],["E317A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","56f910b7004df29c"]],8,4,3],
  "roofing": [4,2,2,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"],["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],1,3,2],
  "electrical": [14,3,11,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"],["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"]],2,6,3,0,6],
  "plumbing-hvac": [8,3,5,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"],["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"]],1,5,3,0,2],
  "sitework-heavy-civil": [90,3,87,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],1,47,3,0,42],
  "commercial-general-contracting": [59,3,56,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"],["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"]],2,30,3,0,27],
  "painting": [3,1,2,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,3,1],
  "landscaping": [12,3,9,[["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"],["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],1,8,3,0,3],
  "alachua/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "alachua/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "alachua/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "alachua/sitework-heavy-civil": [2,1,1,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],1,1,1],
  "alachua/commercial-general-contracting": [4,2,2,[["ITB 2027-01","City of Newberry Community Redevelopment Agency","Alachua","commercial-general-contracting","2027-01-14","https://www.bidexpress.com/businesses/88473/home","d9af8287a5420489"],["Request for Quotes","Alachua County Housing Authority","Alachua","commercial-general-contracting","2027-01-20","https://acha-fl.com/procurement/","0751803db5b009e0"]],2,2,2],
  "alachua/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "baker/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "baker/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "baker/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "baker/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "baker/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "baker/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "bay/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "bay/electrical": [3,1,2,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"]],2,1,1],
  "bay/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "bay/sitework-heavy-civil": [4,2,2,[["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","sitework-heavy-civil","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"],["Minnesota Ave. to Timbers Crossing Watermain Loop PE File #1500.105","City of Lynn Haven","Bay","sitework-heavy-civil","2027-01-12","https://www.cityoflynnhaven.gov/bids.aspx?bidID=169","e52c821643c35a32"]],1,3,2],
  "bay/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "bay/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "bradford/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "bradford/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "bradford/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "bradford/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "bradford/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "bradford/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "brevard/roofing": [2,1,1,[["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2027-01-07","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"]],1,1,1],
  "brevard/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "brevard/plumbing-hvac": [2,1,1,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"]],1,1,1],
  "brevard/sitework-heavy-civil": [2,1,1,[["South Beaches Wastewater Treatment Facility, Biological Nutrient Removal and Sludge Holding Tank Improvements","Brevard County Board of County Commissioners","Brevard","sitework-heavy-civil","2027-01-13","https://www.myvendorlink.com/external/bids?a=70","50a2f3f5a6f595ca"]],1,1,1],
  "brevard/commercial-general-contracting": [3,1,2,[["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],2,1,1],
  "brevard/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "broward/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "broward/electrical": [4,2,2,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"],["2026-14 51st Year CDBG Mickel Park Electrical Upgrades - Re-Bid","Wilton Drive Improvement District","Broward","electrical","","https://www.wiltonmanors.gov/bids.aspx?bidID=165","7feb97efbe5c66a3"]],2,2,2],
  "broward/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "broward/sitework-heavy-civil": [5,2,3,[["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"],["2027-02 Lift Station No. 7 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=166","f94f202435dfcb37"]],1,4,2],
  "broward/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "broward/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "calhoun/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "calhoun/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "calhoun/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "calhoun/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "calhoun/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "calhoun/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "charlotte/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "charlotte/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "charlotte/plumbing-hvac": [2,1,1,[["Ackerman Vacuum Sewer Zone 4 - Plumbing Contract 2","Charlotte County","Charlotte","plumbing-hvac","2027-01-06","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","5ff043ea83aaac5d"]],1,1,1],
  "charlotte/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "charlotte/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "charlotte/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "citrus/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "citrus/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "citrus/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "citrus/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "citrus/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "citrus/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "clay/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "clay/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "clay/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "clay/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "clay/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "clay/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "collier/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "collier/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "collier/plumbing-hvac": [2,1,1,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],1,1,1],
  "collier/sitework-heavy-civil": [2,1,1,[["Wellfield Flood Hardening Project","Port of The Islands Community Improvement District","Collier","sitework-heavy-civil","2026-12-21","https://poicid.com/","723e80b42691c04e"]],1,1,1],
  "collier/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "collier/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "columbia/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "columbia/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "columbia/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "columbia/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "columbia/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "columbia/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "desoto/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "desoto/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "desoto/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "desoto/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "desoto/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "desoto/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "dixie/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "dixie/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "dixie/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "dixie/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "dixie/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "dixie/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "duval/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "duval/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "duval/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "duval/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "duval/commercial-general-contracting": [4,2,2,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["ITB C-894 RTR Facility at JAX","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/MoreInfo.aspx?id=866","c1a7567532fb86b4"]],2,2,2],
  "duval/landscaping": [2,1,1,[["RFP 27-01 Tree Inventory Services","City of Atlantic Beach","Duval","landscaping","2026-12-30","https://www.coab.us/bids.aspx?bidID=405","99cd86907f8bba53"]],1,1,1],
  "escambia/roofing": [2,1,1,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],1,1,1],
  "escambia/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "escambia/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "escambia/sitework-heavy-civil": [9,3,6,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["Short List - PD 26-27.013 Bayou Chico Sediment Remediation (Final and Post-Design) - RESTORE","Escambia County","Escambia","sitework-heavy-civil","2026-12-28","https://myescambia.com/our-services/purchasing","3c6a56f90ba79c1d"]],1,8,3],
  "escambia/commercial-general-contracting": [7,3,4,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["27-005 West Main Street Corridor Improvements","Pensacola International Airport","Escambia","commercial-general-contracting","2027-01-19","https://cityofpensacola.com/bids.aspx?bidID=656","0582fc07559f86bc"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],2,5,3],
  "escambia/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "escambia/landscaping": [2,1,1,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],1,1,1],
  "flagler/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "flagler/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "flagler/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "flagler/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "flagler/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "flagler/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "franklin/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "franklin/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "franklin/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "franklin/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "franklin/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "franklin/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gadsden/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gadsden/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gadsden/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "gadsden/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "gadsden/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gadsden/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gilchrist/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gilchrist/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gilchrist/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "gilchrist/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "gilchrist/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gilchrist/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "glades/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "glades/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "glades/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "glades/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "glades/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "glades/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gulf/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gulf/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gulf/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "gulf/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "gulf/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gulf/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hamilton/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hamilton/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hamilton/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "hamilton/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "hamilton/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hamilton/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hardee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hardee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hardee/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "hardee/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "hardee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hardee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hendry/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hendry/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hendry/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "hendry/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "hendry/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hendry/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hernando/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hernando/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hernando/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "hernando/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "hernando/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hernando/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "highlands/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "highlands/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "highlands/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "highlands/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "highlands/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "highlands/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hillsborough/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hillsborough/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hillsborough/plumbing-hvac": [3,1,2,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"]],1,2,1],
  "hillsborough/sitework-heavy-civil": [2,1,1,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"]],1,1,1],
  "hillsborough/commercial-general-contracting": [3,1,2,[["TRAFFIC OPERATIONS DESIGN BUILD PUSH BUTTON (SAFETY FUNDS) - TRAFFIC OPS IMPROVEMENT","FDOT District 7","Hillsborough","commercial-general-contracting","2027-02-18","https://bqa.fdot.gov/proposal","746a6bc49cf867e8"]],2,1,1],
  "hillsborough/landscaping": [4,2,2,[["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"],["Grass and Sod Services","Hillsborough County Public Schools","Hillsborough","landscaping","2027-01-22","https://www.myvendorlink.com/external/bids?a=55","33f6225e9a94ef9d"]],1,3,2],
  "holmes/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "holmes/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "holmes/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "holmes/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "holmes/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "holmes/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "indian-river/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "indian-river/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "indian-river/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "indian-river/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "indian-river/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "indian-river/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "jackson/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "jackson/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "jackson/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "jackson/sitework-heavy-civil": [3,1,2,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","sitework-heavy-civil","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"]],1,2,1],
  "jackson/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "jackson/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "jefferson/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "jefferson/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "jefferson/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "jefferson/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "jefferson/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "jefferson/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lafayette/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lafayette/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "lafayette/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "lafayette/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "lafayette/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "lafayette/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lake/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lake/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "lake/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "lake/sitework-heavy-civil": [4,2,2,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"],["Hall Circle Vault Box","City of Leesburg","Lake","sitework-heavy-civil","2027-01-15","https://www.myvendorlink.com/external/bids?a=21","e766df128b2cb6cf"]],1,3,2],
  "lake/commercial-general-contracting": [3,1,2,[["Mascotte Fl - Midway Avenue Elevated Storage Tank","City of Mascotte","Lake","commercial-general-contracting","","https://www.cityofmascotte.com/bids.aspx?bidID=16","f371e124c8d44ddd"]],2,1,1],
  "lake/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lee/electrical": [3,1,2,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"]],2,1,1],
  "lee/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "lee/sitework-heavy-civil": [2,1,1,[["Construction Management Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","sitework-heavy-civil","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260690","cd6fdf7e14e96c06"]],1,1,1],
  "lee/commercial-general-contracting": [3,1,2,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"]],2,1,1],
  "lee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "leon/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "leon/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "leon/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "leon/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "leon/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "leon/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "levy/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "levy/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "levy/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "levy/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "levy/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "levy/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "liberty/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "liberty/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "liberty/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "liberty/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "liberty/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "liberty/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "madison/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "madison/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "madison/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "madison/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "madison/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "madison/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "manatee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "manatee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "manatee/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "manatee/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "manatee/commercial-general-contracting": [3,1,2,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],2,1,1],
  "manatee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "marion/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "marion/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "marion/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "marion/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "marion/commercial-general-contracting": [4,2,2,[["ITB12032600000163 - Ocala Golf Club Bunker Renovations","City of Ocala","Marion","commercial-general-contracting","2027-01-19","https://florida.prorfx.com/bids/ITB12032600000163","228a05e9a7943060"],["Residential Rehabilitation - Donaldson (20 SW 24th Ave.)","City of Ocala","Marion","commercial-general-contracting","2026-12-23","https://florida.prorfx.com/Listings.aspx","e43ab0e861a8f260"]],2,2,2],
  "marion/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "martin/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "martin/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "martin/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "martin/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "martin/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "martin/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "miami-dade/roofing": [2,1,1,[["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],1,1,1],
  "miami-dade/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "miami-dade/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "miami-dade/sitework-heavy-civil": [5,2,3,[["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["ITB No. 26-08 Cutler Bay US-1 Beautification Project-Phase 1","Town of Cutler Bay","Miami-Dade","sitework-heavy-civil","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-08-cutler-bay-us-1-beautification-project-phase-1","ae7fc12a813f036b"]],1,4,2],
  "miami-dade/commercial-general-contracting": [6,3,3,[["Public Notice - IFB 2026-038 - Park Renovation and Tree Installation \u2013 Ferdinand Park","City of Coral Gables","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.coralgables.com/department/procurement/procurement-notices","fc5d95d5047f6f52"],["Doors and Windows Replacement at Fire Stations 2, 9, and 12 - D2/5","City of Miami","Miami-Dade","commercial-general-contracting","2026-12-31","https://www.bidnetdirect.com/florida/cityofmiami","23260aab4197c0b0"],["ITB No. 26-09 Old Cutler Commons UN1 & UN2 Sub-Basins Water Quality Improvement Project","Town of Cutler Bay","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-09-old-cutler-commons-un1-un2-sub-basins-water-quality-improvement","08687c8191df81da"]],2,4,3],
  "miami-dade/landscaping": [2,1,1,[["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],1,1,1],
  "monroe/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "monroe/electrical": [3,1,2,[["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-04","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],2,1,1],
  "monroe/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "monroe/sitework-heavy-civil": [5,2,3,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["Gillett Road Bridge Preventive Maintenance Sole Contact: Andrew Kinsley - [email protected]","Monroe County Industrial Development Authority","Monroe","sitework-heavy-civil","2027-01-08","https://www2.monroecounty.gov/bid/list/publicsp","7b3efeadc6cefc12"]],1,4,2],
  "monroe/commercial-general-contracting": [6,3,3,[["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"],["Northeast Quadrant (Gloria Drive) Landfill Improvements Project Sole Contact: Megan Steward - [email protected] Pre-Bid Meeting On 1/12/27 09:00AM Gloria Drive Landfill, intersection of Atlantic Avenue and Gloria Drive, Penfield, NY 14526","Monroe County Industrial Development Authority","Monroe","commercial-general-contracting","2027-01-28","https://www2.monroecounty.gov/bid/list/publicsp","db31814803c153aa"],["Habitat Restoration Project on Monroe County Conservation Lands Located in Hibiscus Park, Key Largo","Monroe County","Monroe","commercial-general-contracting","2026-12-29","https://monroecounty-fl.bonfirehub.com/opportunities/262289","cd08941f378cca9f"]],2,4,3],
  "monroe/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "nassau/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "nassau/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "nassau/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "nassau/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "nassau/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "nassau/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "okaloosa/roofing": [2,1,1,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],1,1,1],
  "okaloosa/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "okaloosa/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "okaloosa/sitework-heavy-civil": [5,2,3,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=1","a80271f1c62661ec"]],1,4,2],
  "okaloosa/commercial-general-contracting": [6,3,3,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["27-001 ITB - Golf Course Range Tee Renovation","City of Fort Walton Beach (CivicEngage path)","Okaloosa","commercial-general-contracting","2027-01-07","https://www.bidnetdirect.com/florida/solicitations/open-bids/27-001-ITB-Golf-Course-Range-Tee-Renovation/0000444479?purchasingGroupId=8408751&origin=2","3769157b57ab56b4"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],2,4,3],
  "okaloosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "okaloosa/landscaping": [2,1,1,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],1,1,1],
  "okeechobee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "okeechobee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "okeechobee/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "okeechobee/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "okeechobee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "okeechobee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "orange/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "orange/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "orange/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "orange/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "orange/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "orange/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "osceola/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "osceola/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "osceola/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "osceola/sitework-heavy-civil": [3,1,2,[["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"]],1,2,1],
  "osceola/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "osceola/painting": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "osceola/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "palm-beach/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "palm-beach/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "palm-beach/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "palm-beach/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "palm-beach/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "palm-beach/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "pasco/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "pasco/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "pasco/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "pasco/sitework-heavy-civil": [2,1,1,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],1,1,1],
  "pasco/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "pasco/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "pinellas/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "pinellas/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "pinellas/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "pinellas/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "pinellas/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "pinellas/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "polk/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "polk/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "polk/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "polk/sitework-heavy-civil": [2,1,1,[["E1Y95-R0","FDOT District 1","Polk","sitework-heavy-civil","2027-01-21","https://www.fdot.gov/contracts/district-offices/d1/lettings/dist-letting-project-info.shtm","517e961550920c10"]],1,1,1],
  "polk/commercial-general-contracting": [3,1,2,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"]],2,1,1],
  "polk/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "putnam/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "putnam/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "putnam/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "putnam/sitework-heavy-civil": [2,1,1,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"]],1,1,1],
  "putnam/commercial-general-contracting": [4,2,2,[["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County School District","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","cc8fc6fbab667489"],["PLATT DREW RECLAMATION FACILITY HEADWORKS REHABILITATION PROJECT","Palatka Downtown Redevelopment Agency","Putnam","commercial-general-contracting","","https://palatka-fl.gov/bids.aspx?bidID=225","68a5856472271670"]],2,2,2],
  "putnam/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "st-johns/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "st-johns/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "st-johns/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "st-johns/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "st-johns/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "st-johns/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "st-lucie/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "st-lucie/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "st-lucie/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "st-lucie/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "st-lucie/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "st-lucie/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "santa-rosa/roofing": [2,1,1,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],1,1,1],
  "santa-rosa/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "santa-rosa/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "santa-rosa/sitework-heavy-civil": [7,3,4,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2027-01-07","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"],["Carriage Hills GAC Treatment Piping","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=1","a80271f1c62661ec"]],1,6,3],
  "santa-rosa/commercial-general-contracting": [5,2,3,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],2,3,2],
  "santa-rosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "santa-rosa/landscaping": [2,1,1,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],1,1,1],
  "sarasota/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "sarasota/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "sarasota/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "sarasota/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "sarasota/commercial-general-contracting": [3,1,2,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],2,1,1],
  "sarasota/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "seminole/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "seminole/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "seminole/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "seminole/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "seminole/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "seminole/landscaping": [2,1,1,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"]],1,1,1],
  "sumter/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "sumter/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "sumter/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "sumter/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "sumter/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "sumter/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "suwannee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "suwannee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "suwannee/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "suwannee/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "suwannee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "suwannee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "taylor/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "taylor/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "taylor/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "taylor/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "taylor/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "taylor/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "union/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "union/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "union/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "union/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "union/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "union/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "volusia/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "volusia/electrical": [3,1,2,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"]],2,1,1],
  "volusia/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "volusia/sitework-heavy-civil": [5,2,3,[["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],1,4,2],
  "volusia/commercial-general-contracting": [3,1,2,[["RFP 36-26 Gateway Park Entrance","Orlandia Heights Special Neighborhood Improvement District","Volusia","commercial-general-contracting","","https://debary.org/bids.aspx?bidID=23","a73650b6ebb3ed9b"]],2,1,1],
  "volusia/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "wakulla/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "wakulla/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "wakulla/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "wakulla/sitework-heavy-civil": [1,1,0,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],1,0,0],
  "wakulla/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "wakulla/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "walton/roofing": [2,1,1,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],1,1,1],
  "walton/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "walton/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "walton/sitework-heavy-civil": [5,2,3,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=1","a80271f1c62661ec"]],1,4,2],
  "walton/commercial-general-contracting": [5,2,3,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],2,3,2],
  "walton/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "walton/landscaping": [2,1,1,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],1,1,1],
  "washington/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "washington/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "washington/plumbing-hvac": [1,1,0,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],1,0,0],
  "washington/sitework-heavy-civil": [4,2,2,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"],["E319A","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","3ea2870b6c89dc0c"]],1,3,2],
  "washington/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "washington/landscaping": [2,1,1,[["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"]],1,1,1],
};
// END PUBLIC_PAGES
