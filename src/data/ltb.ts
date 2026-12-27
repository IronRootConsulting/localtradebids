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
  /** Optional first-seen date (YYYY-MM-DD). Phase 3 exporter field; omitted on current rows. */
  firstSeen?: string;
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

// BEGIN PUBLIC PAGE INDEX (generated)
// Source: precision:~/ltb/data/out/site/ltb_public_pages.json
// sha256 b13a60d313f7e846975d2f75f4105d8c96d453dde8d6399537f540db8777400c; as_of 2026-12-27; generated_at 2026-12-27T06:52:05-05:00
// 188 pages, 293 rows. Full bid tuples live in src/data/states/<slug>.json.
// Page key: county slug, trade slug, or county/trade. Missing key = 0 open bids.
// Page: [open_count, shown_count, more_count, rows, statewide_count, local_count, local_shown(, statewide_shown, unlisted_count)]. Rows in Bede's order, never re-sorted.
// rows = local_rows, then statewide_rows, then unlisted_rows; the last two elements are present only when the page has unlisted bids.
// statewide_count: Statewide-only bids inside open_count (county pages include them; label them Statewide).
// unlisted_count: bids with no county listed ('Federal, location not listed' / 'Florida (county not listed)'); home and statewide trade pages only.
// Row: [title, agency, county, trade, due (YYYY-MM-DD, blank, or verbatim), url, opportunity_id]
export type PublicRow = [string, string, string, string, string, string, string];
export type PublicPage = [number, number, number, PublicRow[], number, number, number, number?, number?];
export const PUBLIC_PAGES_AS_OF = "2026-12-27";

/** Compact homepage sample (Florida "home" page). Full Florida bid pages load from florida.json. */
export const HOME_PUBLIC_PAGE: PublicPage = [417,3,414,[["OGS Septic System","Orlando Utilities Commission","Orange","sitework-heavy-civil","2027-01-05","https://www.myvendorlink.com/external/bids#ref=9006","8d397af4905fe080"],["Painting Services (IDIQ)","Canaveral Port Authority","Brevard","painting","2027-01-06","https://www.myvendorlink.com/external/bids#ref=RFP-27-3","39ec115bd287d010"],["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County BOCC","Putnam","commercial-general-contracting","2027-01-19","https://www.myvendorlink.com/external/bids#ref=Bid%2027-04","1bf77fa1a96a0070"]],0,307,3,0,110];

export type StateSummary = {
  openBids: number;
  countiesWithBids: number;
  agencies?: number;
  pageKeys: string[];
};

/** Lean per-state metadata for /, /states/, prerender, and navigation. No bid row arrays. */
export const STATE_SUMMARIES: Record<string, StateSummary> = {
  "florida": {
    "openBids": 417,
    "countiesWithBids": 44,
    "agencies": 106,
    "pageKeys": [
      "alachua",
      "alachua/commercial-general-contracting",
      "alachua/sitework-heavy-civil",
      "bay",
      "bay/electrical",
      "bay/sitework-heavy-civil",
      "bradford",
      "bradford/sitework-heavy-civil",
      "brevard",
      "brevard/commercial-general-contracting",
      "brevard/landscaping",
      "brevard/painting",
      "brevard/plumbing-hvac",
      "brevard/roofing",
      "brevard/sitework-heavy-civil",
      "broward",
      "broward/commercial-general-contracting",
      "broward/electrical",
      "broward/painting",
      "broward/plumbing-hvac",
      "broward/roofing",
      "broward/sitework-heavy-civil",
      "charlotte",
      "charlotte/electrical",
      "citrus",
      "citrus/commercial-general-contracting",
      "citrus/sitework-heavy-civil",
      "clay",
      "clay/sitework-heavy-civil",
      "collier",
      "collier/commercial-general-contracting",
      "collier/plumbing-hvac",
      "collier/sitework-heavy-civil",
      "columbia",
      "columbia/landscaping",
      "columbia/roofing",
      "columbia/sitework-heavy-civil",
      "commercial-general-contracting",
      "duval",
      "duval/commercial-general-contracting",
      "duval/landscaping",
      "duval/sitework-heavy-civil",
      "electrical",
      "escambia",
      "escambia/commercial-general-contracting",
      "escambia/landscaping",
      "escambia/painting",
      "escambia/roofing",
      "escambia/sitework-heavy-civil",
      "fire-life-safety",
      "flagler",
      "flagler/electrical",
      "flagler/sitework-heavy-civil",
      "hernando",
      "hernando/landscaping",
      "hernando/plumbing-hvac",
      "hillsborough",
      "hillsborough/commercial-general-contracting",
      "hillsborough/landscaping",
      "hillsborough/plumbing-hvac",
      "hillsborough/sitework-heavy-civil",
      "home",
      "indian-river",
      "indian-river/commercial-general-contracting",
      "indian-river/sitework-heavy-civil",
      "jackson",
      "jackson/sitework-heavy-civil",
      "lake",
      "lake/commercial-general-contracting",
      "lake/sitework-heavy-civil",
      "landscaping",
      "lee",
      "lee/commercial-general-contracting",
      "lee/electrical",
      "lee/landscaping",
      "lee/sitework-heavy-civil",
      "leon",
      "leon/commercial-general-contracting",
      "leon/electrical",
      "leon/sitework-heavy-civil",
      "manatee",
      "manatee/commercial-general-contracting",
      "manatee/sitework-heavy-civil",
      "marion",
      "marion/commercial-general-contracting",
      "marion/electrical",
      "marion/fire-life-safety",
      "marion/landscaping",
      "marion/sitework-heavy-civil",
      "martin",
      "martin/commercial-general-contracting",
      "martin/landscaping",
      "martin/sitework-heavy-civil",
      "miami-dade",
      "miami-dade/commercial-general-contracting",
      "miami-dade/electrical",
      "miami-dade/landscaping",
      "miami-dade/roofing",
      "miami-dade/sitework-heavy-civil",
      "monroe",
      "monroe/commercial-general-contracting",
      "monroe/electrical",
      "monroe/sitework-heavy-civil",
      "nassau",
      "nassau/commercial-general-contracting",
      "okaloosa",
      "okaloosa/commercial-general-contracting",
      "okaloosa/landscaping",
      "okaloosa/painting",
      "okaloosa/roofing",
      "okaloosa/sitework-heavy-civil",
      "okeechobee",
      "okeechobee/sitework-heavy-civil",
      "orange",
      "orange/commercial-general-contracting",
      "orange/electrical",
      "orange/fire-life-safety",
      "orange/landscaping",
      "orange/painting",
      "orange/roofing",
      "orange/sitework-heavy-civil",
      "osceola",
      "osceola/electrical",
      "osceola/painting",
      "osceola/roofing",
      "osceola/sitework-heavy-civil",
      "painting",
      "palm-beach",
      "palm-beach/commercial-general-contracting",
      "palm-beach/electrical",
      "palm-beach/plumbing-hvac",
      "palm-beach/roofing",
      "palm-beach/sitework-heavy-civil",
      "pasco",
      "pasco/sitework-heavy-civil",
      "pinellas",
      "pinellas/commercial-general-contracting",
      "pinellas/electrical",
      "pinellas/roofing",
      "pinellas/sitework-heavy-civil",
      "plumbing-hvac",
      "polk",
      "polk/commercial-general-contracting",
      "polk/electrical",
      "polk/landscaping",
      "polk/plumbing-hvac",
      "polk/sitework-heavy-civil",
      "putnam",
      "putnam/commercial-general-contracting",
      "putnam/sitework-heavy-civil",
      "roofing",
      "santa-rosa",
      "santa-rosa/commercial-general-contracting",
      "santa-rosa/landscaping",
      "santa-rosa/painting",
      "santa-rosa/roofing",
      "santa-rosa/sitework-heavy-civil",
      "sarasota",
      "sarasota/commercial-general-contracting",
      "sarasota/sitework-heavy-civil",
      "seminole",
      "seminole/commercial-general-contracting",
      "seminole/landscaping",
      "seminole/plumbing-hvac",
      "seminole/sitework-heavy-civil",
      "sitework-heavy-civil",
      "st-johns",
      "st-johns/commercial-general-contracting",
      "st-johns/sitework-heavy-civil",
      "st-lucie",
      "st-lucie/commercial-general-contracting",
      "st-lucie/electrical",
      "taylor",
      "taylor/sitework-heavy-civil",
      "volusia",
      "volusia/commercial-general-contracting",
      "volusia/electrical",
      "volusia/landscaping",
      "volusia/roofing",
      "volusia/sitework-heavy-civil",
      "walton",
      "walton/commercial-general-contracting",
      "walton/landscaping",
      "walton/painting",
      "walton/roofing",
      "walton/sitework-heavy-civil",
      "washington",
      "washington/sitework-heavy-civil"
    ]
  }
};

export const PUBLIC_PAGE_KEYS: readonly string[] = Object.values(STATE_SUMMARIES).flatMap((s) => s.pageKeys);
// END PUBLIC PAGE INDEX
