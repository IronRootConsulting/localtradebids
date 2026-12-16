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
// sha256 d4dc9a379934fa4e3465de9dffc80548dc90ab62034832b8db3baff49e29194b; as_of 2026-12-16; generated_at 2026-12-16T07:51:18-05:00
// 479 pages, 642 rows. Rule: shown = min(3, max(1, floor(open/2))); pages with open_count=0 are omitted; county-local bids first, then Statewide
// Regenerate: python3 -m ltb.publish (Precision, ~/Isidore/ltb)
// Page key: county slug, trade slug, or county/trade. Missing key = 0 open bids.
// Page: [open_count, shown_count, more_count, rows, statewide_count, local_count, local_shown(, statewide_shown, unlisted_count)]. Rows in Bede's order, never re-sorted.
// rows = local_rows, then statewide_rows, then unlisted_rows; the last two elements are present only when the page has unlisted bids.
// statewide_count: Statewide-only bids inside open_count (county pages include them; label them Statewide).
// unlisted_count: bids with no county listed ('Federal, location not listed' / 'Florida (county not listed)'); home and statewide trade pages only.
// Row: [title, agency, county, trade, due (YYYY-MM-DD, blank, or verbatim), url, opportunity_id]
export type PublicRow = [string, string, string, string, string, string, string];
export type PublicPage = [number, number, number, PublicRow[], number, number, number, number?, number?];
export const PUBLIC_PAGES_AS_OF = "2026-12-16";
export const PUBLIC_PAGES: Record<string, PublicPage> = {
  "home": [157,3,154,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"],["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"],["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"]],10,62,3,0,85],
  "alachua": [11,3,8,[["Legacy Park Substation Transformer #2","City of Alachua","Alachua","electrical","2026-12-22","https://www.cityofalachua.com/bids.aspx?bidID=9","e5be603b142f7d65"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "baker": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "bay": [15,3,12,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"],["Fire Station #1 Wind Retrofit & Safe Room","City of Lynn Haven","Bay","commercial-general-contracting","2026-12-16","https://www.cityoflynnhaven.gov/bids.aspx?bidID=167","cf5faed0849207ea"],["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","commercial-general-contracting","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"]],10,5,3],
  "bradford": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "brevard": [12,3,9,[["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"],["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2026-12-17","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "broward": [11,3,8,[["STREETLIGHT POLE ASSESSMENT, REPAIR, AND MAINTENANCE SERVICES","City of Hallandale Beach","Broward","commercial-general-contracting","2027-01-21","https://www.cohb.org/bids.aspx?bidID=15","46278c3064ae02ad"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "calhoun": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "charlotte": [13,3,10,[["Ackerman Vacuum Sewer Zone 4 - Plumbing Contract 2","Charlotte County","Charlotte","plumbing-hvac","2027-01-06","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","5ff043ea83aaac5d"],["Gasparilla Road Sidewalk Construction","Charlotte County","Charlotte","sitework-heavy-civil","2026-12-16","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","4a36cbf4e98c508a"],["Port Charlotte Beach Park Boat Ramp Replacement","Charlotte County","Charlotte","sitework-heavy-civil","2026-12-16","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","bc9ee7dab465fcbc"]],10,3,3],
  "citrus": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "clay": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "collier": [11,3,8,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2026-12-18","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "columbia": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "desoto": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "dixie": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "duval": [11,3,8,[["ITB C-2090A 21ST STREET WAREHOUSE ROOF REPLACEMENT","JAXPORT (Jacksonville Port Authority)","Duval","roofing","2026-12-21","https://procurement.opengov.com/portal/jaxportfl/projects/326362","be7a512fcacc9886"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "escambia": [12,3,9,[["27-007 Historic Redevelopment & Investment Opportunity John A. Gibson School","City of Pensacola","Escambia","commercial-general-contracting","2027-02-12","https://www.cityofpensacola.com/bids.aspx?bidID=655","8e714f53a9e8867a"],["SR 8 (I-10) ESCAMBIA BAY BRIDGE LIGHTING REPAIR - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Escambia","electrical","2026-12-16","https://bqa.fdot.gov/proposal","76d4b44c045dc94e"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "flagler": [11,3,8,[["Construction Defect Attorney Services","City of Bunnell","Flagler","commercial-general-contracting","2027-01-13","https://www.bunnellcity.us/bids.aspx?bidID=1","1362fa299e633655"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "franklin": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "gadsden": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "gilchrist": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "glades": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "gulf": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "hamilton": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "hardee": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "hendry": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "hernando": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "highlands": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "hillsborough": [14,3,11,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["TRAFFIC OPERATIONS DESIGN BUILD PUSH BUTTON (SAFETY FUNDS) - TRAFFIC OPS IMPROVEMENT","FDOT District 7","Hillsborough","commercial-general-contracting","2027-02-18","https://bqa.fdot.gov/proposal","746a6bc49cf867e8"],["Boiler Services","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-20","https://www.myvendorlink.com/external/bids?a=55","b8d865a6fc242b17"]],10,4,3],
  "holmes": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "indian-river": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "jackson": [12,3,9,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","commercial-general-contracting","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"],["CR 167 (South Street) \u2013 Pedestrian Improvements from Eva Mae Street to McPherson Street","City of Marianna","Jackson","commercial-general-contracting","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=74","9bca5a5ff39e016d"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "jefferson": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "lafayette": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "lake": [13,3,10,[["Hartwood Marsh Road from US 27 to Majestic Isle Drive","Lake County","Lake","sitework-heavy-civil","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=26-707","ad5d5307c0ada3b4"],["CR 466A Fruitland Park Utility Project","Lake County","Lake","commercial-general-contracting","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=27-607","8b50f200b8d85a63"],["CR 466A from East of Timbertop Lane to East of Poinsettia Avenue Project","Lake County","Lake","commercial-general-contracting","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=26-710","7dfc9b8a004dad53"]],10,3,3],
  "lee": [16,3,13,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"],["Repair to Sands Boulevard Bridge over Eternity Canal","City of Cape Coral","Lee","sitework-heavy-civil","2026-12-30","https://procurement.opengov.com/portal/capecoralfl/projects/322219","2fa7c3603aa6940e"],["Repair to Surfside Boulevard Bridge over Maxine Canal","City of Cape Coral","Lee","sitework-heavy-civil","2026-12-30","https://procurement.opengov.com/portal/capecoralfl/projects/322216","c5dcd264ce9f6b04"]],10,6,3],
  "leon": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "levy": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "liberty": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "madison": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "manatee": [11,3,8,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "marion": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "martin": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "miami-dade": [14,3,11,[["ITB No. 26-09 Old Cutler Commons UN1 & UN2 Sub-Basins Water Quality Improvement Project","Town of Cutler Bay","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-09-old-cutler-commons-un1-un2-sub-basins-water-quality-improvement","08687c8191df81da"],["MOWING AND LITTER REMOVAL TAMIAMI TRAIL MIAMI-DADE COUNTY","FDOT District 6","Miami-Dade","landscaping","2026-12-17","https://bqa.fdot.gov/proposal","607032f158712205"],["RFP 26-1231200 Public Works Facility Hardening Improvements","City of Opa-locka","Miami-Dade","commercial-general-contracting","","https://www.opalockafl.gov/bids.aspx?bidID=236","28dff000e06d0c8d"]],10,4,3],
  "monroe": [12,3,9,[["Habitat Restoration Project on Monroe County Conservation Lands Located in Hibiscus Park, Key Largo","Monroe County","Monroe","commercial-general-contracting","2026-12-29","https://monroecounty-fl.bonfirehub.com/opportunities/262289","cd08941f378cca9f"],["Countywide Chiller Maintenance and Service-Multiple Locations","Monroe County","Monroe","plumbing-hvac","2026-12-17","https://monroecounty-fl.bonfirehub.com/opportunities/262607","f5d32b632b003d4a"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "nassau": [11,3,8,[["Beach Access 9 Boardwalk Construction","City of Fernandina Beach","Nassau","commercial-general-contracting","2026-12-18","https://www.fbfl.us/bids.aspx?bidID=396","9d1daadf5260ec11"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "okaloosa": [11,3,8,[["SR 293 MID-BAY BRIDGE OVER CHOCTAWHATCHEE BAY - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Okaloosa","sitework-heavy-civil","2026-12-16","https://bqa.fdot.gov/proposal","b6446fc07f8a1b04"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "okeechobee": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "orange": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "osceola": [14,3,11,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"],["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"],["Septic Repairs & Maintenance Services","Osceola County","Osceola","sitework-heavy-civil","2026-12-22","https://vendorlink.osceola.org/external/bids","6d25758f9c0d962c"]],10,4,3],
  "palm-beach": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "pasco": [11,3,8,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "pinellas": [11,3,8,[["Northeast Advanced Pollution Control Facility Install Generator Docking Station at Sand Filter and Reclaim Buildings","City of Clearwater","Pinellas","electrical","2026-12-16","https://procurement.opengov.com/portal/myclearwater","c263589d07597fc4"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "polk": [11,3,8,[["Water & Wastewater Utilities Supplies, Parts & Equipment \u2013 Catalog Discount","City of Bartow","Polk","sitework-heavy-civil","2029-05-31","https://www.cityofbartow.net/bids.aspx?bidID=27","ba90e38fcec93ce2"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "putnam": [13,3,10,[["Professional Services for the Engineering Design of the Widening and Resurfacing of CR 309D (Bardin Road) from Old Stark Road to the Clay County Line","Putnam County BOCC","Putnam","sitework-heavy-civil","2027-01-06","https://apps.putnam-fl.com/bocc/callForBidsViewer/","c778f9b78f085c5d"],["Bardin Bridge 764005 Rehabilitation","Putnam County BOCC","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/","badd4b90eec770b9"],["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County BOCC","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/","5c57200a0e431087"]],10,3,3],
  "st-johns": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "st-lucie": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "santa-rosa": [12,3,9,[["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2026-12-17","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"],["2026.16 Effluent Discharge System Pipeline \u2013 Pump Station \u2013 Sprayfield 2","City of Milton","Santa Rosa","sitework-heavy-civil","2026-12-17","https://www.miltonfl.org/bids.aspx?bidID=126","98c17ff89acec61d"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "sarasota": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "seminole": [12,3,9,[["Construction Manager at Risk (CMAR) Agreement for Greenwood Lakes Water Reclamation Facility Critical Storm Vulnerability and Class I Reliability Improve Projects","Seminole County BOCC","Seminole","commercial-general-contracting","2026-12-16","https://procurement.opengov.com/portal/seminolefl/projects/322235","202ab03c0323c6b6"],["Mechanical Treatment, Mowing and Firebreak Creation Services","Seminole County BOCC","Seminole","landscaping","2026-12-16","https://procurement.opengov.com/portal/seminolefl/projects/314861","fc717a32030fbc1f"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],10,2,2],
  "sumter": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "suwannee": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "taylor": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "union": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "volusia": [16,3,13,[["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Roof Repairs and Rehabilitation","City of New Smyrna Beach","Volusia","roofing","2027-01-08","https://procurement.opengov.com/portal/cityofnsb/projects/319234","48cfa3519a36fa56"],["3rd BTU & Resiliency Improvements, Phase 2, Parts A & B","City of Holly Hill","Volusia","commercial-general-contracting","2026-12-16","https://www.myvendorlink.com/external/bids?a=171","c9e0db3e7e2d4bbd"]],10,6,3],
  "wakulla": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "walton": [11,3,8,[["SR 8 (I-10) WILDLIFE FENCE REPAIRS WALTON CO - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Walton","commercial-general-contracting","2026-12-16","https://bqa.fdot.gov/proposal","c1bfbddb882d1dac"],["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],10,1,1],
  "washington": [10,3,7,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"],["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"],["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],10,0,0],
  "roofing": [7,3,4,[["Roof Repairs and Rehabilitation","City of New Smyrna Beach","Volusia","roofing","2027-01-08","https://procurement.opengov.com/portal/cityofnsb/projects/319234","48cfa3519a36fa56"],["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2026-12-17","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"],["ITB C-2090A 21ST STREET WAREHOUSE ROOF REPLACEMENT","JAXPORT (Jacksonville Port Authority)","Duval","roofing","2026-12-21","https://procurement.opengov.com/portal/jaxportfl/projects/326362","be7a512fcacc9886"]],1,3,3,0,3],
  "electrical": [17,3,14,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"],["Legacy Park Substation Transformer #2","City of Alachua","Alachua","electrical","2026-12-22","https://www.cityofalachua.com/bids.aspx?bidID=9","e5be603b142f7d65"],["SR 8 (I-10) ESCAMBIA BAY BRIDGE LIGHTING REPAIR - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Escambia","electrical","2026-12-16","https://bqa.fdot.gov/proposal","76d4b44c045dc94e"]],2,4,3,0,11],
  "plumbing-hvac": [9,3,6,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["Ackerman Vacuum Sewer Zone 4 - Plumbing Contract 2","Charlotte County","Charlotte","plumbing-hvac","2027-01-06","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","5ff043ea83aaac5d"],["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2026-12-18","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],2,5,3,0,2],
  "sitework-heavy-civil": [50,3,47,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"],["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"]],2,23,3,0,25],
  "commercial-general-contracting": [59,3,56,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"],["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"],["Construction Defect Attorney Services","City of Bunnell","Flagler","commercial-general-contracting","2027-01-13","https://www.bunnellcity.us/bids.aspx?bidID=1","1362fa299e633655"]],2,23,3,0,34],
  "painting": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "landscaping": [13,3,10,[["Grass and Sod Services","Hillsborough County Public Schools","Hillsborough","landscaping","2027-01-22","https://www.myvendorlink.com/external/bids?a=55","33f6225e9a94ef9d"],["Mechanical Treatment, Mowing and Firebreak Creation Services","Seminole County BOCC","Seminole","landscaping","2026-12-16","https://procurement.opengov.com/portal/seminolefl/projects/314861","fc717a32030fbc1f"],["MOWING AND LITTER REMOVAL TAMIAMI TRAIL MIAMI-DADE COUNTY","FDOT District 6","Miami-Dade","landscaping","2026-12-17","https://bqa.fdot.gov/proposal","607032f158712205"]],1,3,3,0,9],
  "fire-life-safety": [1,1,0,[["Fire Alarm System Testing, Monitoring & Inspections","St. Lucie County - Purchasing Department","Florida (county not listed)","fire-life-safety","2026-12-16","https://www.demandstar.com/app/suppliers/bids/557469/details","fc288ca314d70d6f"]],0,0,0,0,1],
  "alachua/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "alachua/electrical": [3,1,2,[["Legacy Park Substation Transformer #2","City of Alachua","Alachua","electrical","2026-12-22","https://www.cityofalachua.com/bids.aspx?bidID=9","e5be603b142f7d65"]],2,1,1],
  "alachua/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "alachua/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "alachua/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "alachua/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "baker/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "baker/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "baker/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "baker/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "baker/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "baker/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "bay/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "bay/electrical": [3,1,2,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"]],2,1,1],
  "bay/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "bay/sitework-heavy-civil": [4,2,2,[["FEMA Roads Repairs - Group A","City of Panama City","Bay","sitework-heavy-civil","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=562","b181fd861bc72828"],["E 7th St Water Main Improvements","City of Panama City","Bay","sitework-heavy-civil","2026-12-16","https://www.panamacity.gov/bids.aspx?bidID=564","f684a16f530d28ff"]],2,2,2],
  "bay/commercial-general-contracting": [4,2,2,[["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","commercial-general-contracting","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"],["Fire Station #1 Wind Retrofit & Safe Room","City of Lynn Haven","Bay","commercial-general-contracting","2026-12-16","https://www.cityoflynnhaven.gov/bids.aspx?bidID=167","cf5faed0849207ea"]],2,2,2],
  "bay/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "bradford/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "bradford/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "bradford/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "bradford/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "bradford/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "bradford/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "brevard/roofing": [2,1,1,[["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2026-12-17","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"]],1,1,1],
  "brevard/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "brevard/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "brevard/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "brevard/commercial-general-contracting": [3,1,2,[["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],2,1,1],
  "brevard/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "broward/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "broward/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "broward/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "broward/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "broward/commercial-general-contracting": [3,1,2,[["STREETLIGHT POLE ASSESSMENT, REPAIR, AND MAINTENANCE SERVICES","City of Hallandale Beach","Broward","commercial-general-contracting","2027-01-21","https://www.cohb.org/bids.aspx?bidID=15","46278c3064ae02ad"]],2,1,1],
  "broward/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "calhoun/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "calhoun/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "calhoun/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "calhoun/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "calhoun/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "calhoun/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "charlotte/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "charlotte/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "charlotte/plumbing-hvac": [3,1,2,[["Ackerman Vacuum Sewer Zone 4 - Plumbing Contract 2","Charlotte County","Charlotte","plumbing-hvac","2027-01-06","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","5ff043ea83aaac5d"]],2,1,1],
  "charlotte/sitework-heavy-civil": [4,2,2,[["Gasparilla Road Sidewalk Construction","Charlotte County","Charlotte","sitework-heavy-civil","2026-12-16","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","4a36cbf4e98c508a"],["Port Charlotte Beach Park Boat Ramp Replacement","Charlotte County","Charlotte","sitework-heavy-civil","2026-12-16","https://purchasingbids.charlottecountyfl.gov/ContractsCatalogs","bc9ee7dab465fcbc"]],2,2,2],
  "charlotte/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "charlotte/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "citrus/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "citrus/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "citrus/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "citrus/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "citrus/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "citrus/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "clay/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "clay/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "clay/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "clay/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "clay/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "clay/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "collier/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "collier/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "collier/plumbing-hvac": [3,1,2,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2026-12-18","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],2,1,1],
  "collier/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "collier/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "collier/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "columbia/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "columbia/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "columbia/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "columbia/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "columbia/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "columbia/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "desoto/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "desoto/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "desoto/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "desoto/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "desoto/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "desoto/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "dixie/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "dixie/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "dixie/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "dixie/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "dixie/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "dixie/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "duval/roofing": [2,1,1,[["ITB C-2090A 21ST STREET WAREHOUSE ROOF REPLACEMENT","JAXPORT (Jacksonville Port Authority)","Duval","roofing","2026-12-21","https://procurement.opengov.com/portal/jaxportfl/projects/326362","be7a512fcacc9886"]],1,1,1],
  "duval/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "duval/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "duval/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "duval/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "duval/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "escambia/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "escambia/electrical": [3,1,2,[["SR 8 (I-10) ESCAMBIA BAY BRIDGE LIGHTING REPAIR - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Escambia","electrical","2026-12-16","https://bqa.fdot.gov/proposal","76d4b44c045dc94e"]],2,1,1],
  "escambia/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "escambia/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "escambia/commercial-general-contracting": [3,1,2,[["27-007 Historic Redevelopment & Investment Opportunity John A. Gibson School","City of Pensacola","Escambia","commercial-general-contracting","2027-02-12","https://www.cityofpensacola.com/bids.aspx?bidID=655","8e714f53a9e8867a"]],2,1,1],
  "escambia/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "flagler/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "flagler/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "flagler/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "flagler/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "flagler/commercial-general-contracting": [3,1,2,[["Construction Defect Attorney Services","City of Bunnell","Flagler","commercial-general-contracting","2027-01-13","https://www.bunnellcity.us/bids.aspx?bidID=1","1362fa299e633655"]],2,1,1],
  "flagler/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "franklin/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "franklin/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "franklin/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "franklin/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "franklin/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "franklin/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gadsden/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gadsden/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gadsden/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "gadsden/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "gadsden/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gadsden/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gilchrist/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gilchrist/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gilchrist/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "gilchrist/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "gilchrist/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gilchrist/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "glades/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "glades/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "glades/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "glades/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "glades/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "glades/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "gulf/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "gulf/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "gulf/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "gulf/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "gulf/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "gulf/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hamilton/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hamilton/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hamilton/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "hamilton/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "hamilton/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hamilton/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hardee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hardee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hardee/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "hardee/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "hardee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hardee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hendry/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hendry/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hendry/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "hendry/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "hendry/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hendry/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hernando/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hernando/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hernando/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "hernando/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "hernando/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "hernando/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "highlands/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "highlands/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "highlands/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "highlands/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "highlands/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "highlands/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "hillsborough/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "hillsborough/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "hillsborough/plumbing-hvac": [4,2,2,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["Boiler Services","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-20","https://www.myvendorlink.com/external/bids?a=55","b8d865a6fc242b17"]],2,2,2],
  "hillsborough/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "hillsborough/commercial-general-contracting": [3,1,2,[["TRAFFIC OPERATIONS DESIGN BUILD PUSH BUTTON (SAFETY FUNDS) - TRAFFIC OPS IMPROVEMENT","FDOT District 7","Hillsborough","commercial-general-contracting","2027-02-18","https://bqa.fdot.gov/proposal","746a6bc49cf867e8"]],2,1,1],
  "hillsborough/landscaping": [2,1,1,[["Grass and Sod Services","Hillsborough County Public Schools","Hillsborough","landscaping","2027-01-22","https://www.myvendorlink.com/external/bids?a=55","33f6225e9a94ef9d"]],1,1,1],
  "holmes/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "holmes/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "holmes/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "holmes/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "holmes/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "holmes/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "indian-river/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "indian-river/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "indian-river/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "indian-river/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "indian-river/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "indian-river/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "jackson/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "jackson/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "jackson/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "jackson/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "jackson/commercial-general-contracting": [4,2,2,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","commercial-general-contracting","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"],["CR 167 (South Street) \u2013 Pedestrian Improvements from Eva Mae Street to McPherson Street","City of Marianna","Jackson","commercial-general-contracting","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=74","9bca5a5ff39e016d"]],2,2,2],
  "jackson/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "jefferson/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "jefferson/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "jefferson/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "jefferson/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "jefferson/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "jefferson/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lafayette/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lafayette/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "lafayette/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "lafayette/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "lafayette/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "lafayette/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lake/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lake/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "lake/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "lake/sitework-heavy-civil": [3,1,2,[["Hartwood Marsh Road from US 27 to Majestic Isle Drive","Lake County","Lake","sitework-heavy-civil","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=26-707","ad5d5307c0ada3b4"]],2,1,1],
  "lake/commercial-general-contracting": [4,2,2,[["CR 466A Fruitland Park Utility Project","Lake County","Lake","commercial-general-contracting","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=27-607","8b50f200b8d85a63"],["CR 466A from East of Timbertop Lane to East of Poinsettia Avenue Project","Lake County","Lake","commercial-general-contracting","2026-12-17","https://c.lakecountyfl.gov/offices/procurement_services/bid_details.aspx?bid_number=26-710","7dfc9b8a004dad53"]],2,2,2],
  "lake/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "lee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "lee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "lee/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "lee/sitework-heavy-civil": [6,3,3,[["Repair to Sands Boulevard Bridge over Eternity Canal","City of Cape Coral","Lee","sitework-heavy-civil","2026-12-30","https://procurement.opengov.com/portal/capecoralfl/projects/322219","2fa7c3603aa6940e"],["Repair to Surfside Boulevard Bridge over Maxine Canal","City of Cape Coral","Lee","sitework-heavy-civil","2026-12-30","https://procurement.opengov.com/portal/capecoralfl/projects/322216","c5dcd264ce9f6b04"],["Inflow and Infiltration Sanitary Sewer Lining, Remediation, and Repair","City of Cape Coral","Lee","sitework-heavy-civil","2026-12-17","https://procurement.opengov.com/portal/capecoralfl/projects/314865","06e374032f5473e6"]],2,4,3],
  "lee/commercial-general-contracting": [4,2,2,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"],["Construction of Building at Eagle Skate Park","City of Cape Coral","Lee","commercial-general-contracting","2026-12-18","https://procurement.opengov.com/portal/capecoralfl/projects/294448","ec92723246a90366"]],2,2,2],
  "lee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "leon/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "leon/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "leon/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "leon/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "leon/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "leon/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "levy/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "levy/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "levy/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "levy/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "levy/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "levy/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "liberty/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "liberty/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "liberty/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "liberty/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "liberty/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "liberty/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "madison/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "madison/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "madison/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "madison/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "madison/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "madison/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "manatee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "manatee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "manatee/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "manatee/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "manatee/commercial-general-contracting": [3,1,2,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],2,1,1],
  "manatee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "marion/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "marion/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "marion/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "marion/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "marion/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "marion/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "martin/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "martin/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "martin/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "martin/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "martin/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "martin/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "miami-dade/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "miami-dade/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "miami-dade/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "miami-dade/sitework-heavy-civil": [3,1,2,[["ITB 26-1113200 Sewer Infrastructure Improvement Project","City of Opa-locka","Miami-Dade","sitework-heavy-civil","","https://www.opalockafl.gov/bids.aspx?bidID=233","71dcec090d3169f6"]],2,1,1],
  "miami-dade/commercial-general-contracting": [4,2,2,[["ITB No. 26-09 Old Cutler Commons UN1 & UN2 Sub-Basins Water Quality Improvement Project","Town of Cutler Bay","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-09-old-cutler-commons-un1-un2-sub-basins-water-quality-improvement","08687c8191df81da"],["RFP 26-1231200 Public Works Facility Hardening Improvements","City of Opa-locka","Miami-Dade","commercial-general-contracting","","https://www.opalockafl.gov/bids.aspx?bidID=236","28dff000e06d0c8d"]],2,2,2],
  "miami-dade/landscaping": [2,1,1,[["MOWING AND LITTER REMOVAL TAMIAMI TRAIL MIAMI-DADE COUNTY","FDOT District 6","Miami-Dade","landscaping","2026-12-17","https://bqa.fdot.gov/proposal","607032f158712205"]],1,1,1],
  "monroe/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "monroe/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "monroe/plumbing-hvac": [3,1,2,[["Countywide Chiller Maintenance and Service-Multiple Locations","Monroe County","Monroe","plumbing-hvac","2026-12-17","https://monroecounty-fl.bonfirehub.com/opportunities/262607","f5d32b632b003d4a"]],2,1,1],
  "monroe/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "monroe/commercial-general-contracting": [3,1,2,[["Habitat Restoration Project on Monroe County Conservation Lands Located in Hibiscus Park, Key Largo","Monroe County","Monroe","commercial-general-contracting","2026-12-29","https://monroecounty-fl.bonfirehub.com/opportunities/262289","cd08941f378cca9f"]],2,1,1],
  "monroe/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "nassau/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "nassau/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "nassau/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "nassau/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "nassau/commercial-general-contracting": [3,1,2,[["Beach Access 9 Boardwalk Construction","City of Fernandina Beach","Nassau","commercial-general-contracting","2026-12-18","https://www.fbfl.us/bids.aspx?bidID=396","9d1daadf5260ec11"]],2,1,1],
  "nassau/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "okaloosa/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "okaloosa/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "okaloosa/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "okaloosa/sitework-heavy-civil": [3,1,2,[["SR 293 MID-BAY BRIDGE OVER CHOCTAWHATCHEE BAY - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Okaloosa","sitework-heavy-civil","2026-12-16","https://bqa.fdot.gov/proposal","b6446fc07f8a1b04"]],2,1,1],
  "okaloosa/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "okaloosa/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "okeechobee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "okeechobee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "okeechobee/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "okeechobee/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "okeechobee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "okeechobee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "orange/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "orange/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "orange/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "orange/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "orange/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "orange/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "osceola/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "osceola/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "osceola/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "osceola/sitework-heavy-civil": [5,2,3,[["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"],["Septic Repairs & Maintenance Services","Osceola County","Osceola","sitework-heavy-civil","2026-12-22","https://vendorlink.osceola.org/external/bids","6d25758f9c0d962c"]],2,3,2],
  "osceola/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "osceola/painting": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "osceola/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "palm-beach/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "palm-beach/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "palm-beach/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "palm-beach/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "palm-beach/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "palm-beach/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "pasco/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "pasco/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "pasco/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "pasco/sitework-heavy-civil": [3,1,2,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],2,1,1],
  "pasco/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "pasco/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "pinellas/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "pinellas/electrical": [3,1,2,[["Northeast Advanced Pollution Control Facility Install Generator Docking Station at Sand Filter and Reclaim Buildings","City of Clearwater","Pinellas","electrical","2026-12-16","https://procurement.opengov.com/portal/myclearwater","c263589d07597fc4"]],2,1,1],
  "pinellas/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "pinellas/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "pinellas/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "pinellas/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "polk/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "polk/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "polk/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "polk/sitework-heavy-civil": [3,1,2,[["Water & Wastewater Utilities Supplies, Parts & Equipment \u2013 Catalog Discount","City of Bartow","Polk","sitework-heavy-civil","2029-05-31","https://www.cityofbartow.net/bids.aspx?bidID=27","ba90e38fcec93ce2"]],2,1,1],
  "polk/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "polk/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "putnam/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "putnam/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "putnam/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "putnam/sitework-heavy-civil": [4,2,2,[["Professional Services for the Engineering Design of the Widening and Resurfacing of CR 309D (Bardin Road) from Old Stark Road to the Clay County Line","Putnam County BOCC","Putnam","sitework-heavy-civil","2027-01-06","https://apps.putnam-fl.com/bocc/callForBidsViewer/","c778f9b78f085c5d"],["Bardin Bridge 764005 Rehabilitation","Putnam County BOCC","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/","badd4b90eec770b9"]],2,2,2],
  "putnam/commercial-general-contracting": [3,1,2,[["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County BOCC","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/","5c57200a0e431087"]],2,1,1],
  "putnam/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "st-johns/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "st-johns/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "st-johns/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "st-johns/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "st-johns/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "st-johns/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "st-lucie/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "st-lucie/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "st-lucie/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "st-lucie/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "st-lucie/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "st-lucie/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "santa-rosa/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "santa-rosa/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "santa-rosa/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "santa-rosa/sitework-heavy-civil": [4,2,2,[["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2026-12-17","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"],["2026.16 Effluent Discharge System Pipeline \u2013 Pump Station \u2013 Sprayfield 2","City of Milton","Santa Rosa","sitework-heavy-civil","2026-12-17","https://www.miltonfl.org/bids.aspx?bidID=126","98c17ff89acec61d"]],2,2,2],
  "santa-rosa/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "santa-rosa/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "sarasota/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "sarasota/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "sarasota/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "sarasota/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "sarasota/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "sarasota/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "seminole/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "seminole/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "seminole/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "seminole/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "seminole/commercial-general-contracting": [3,1,2,[["Construction Manager at Risk (CMAR) Agreement for Greenwood Lakes Water Reclamation Facility Critical Storm Vulnerability and Class I Reliability Improve Projects","Seminole County BOCC","Seminole","commercial-general-contracting","2026-12-16","https://procurement.opengov.com/portal/seminolefl/projects/322235","202ab03c0323c6b6"]],2,1,1],
  "seminole/landscaping": [2,1,1,[["Mechanical Treatment, Mowing and Firebreak Creation Services","Seminole County BOCC","Seminole","landscaping","2026-12-16","https://procurement.opengov.com/portal/seminolefl/projects/314861","fc717a32030fbc1f"]],1,1,1],
  "sumter/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "sumter/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "sumter/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "sumter/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "sumter/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "sumter/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "suwannee/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "suwannee/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "suwannee/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "suwannee/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "suwannee/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "suwannee/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "taylor/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "taylor/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "taylor/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "taylor/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "taylor/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "taylor/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "union/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "union/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "union/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "union/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "union/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "union/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "volusia/roofing": [2,1,1,[["Roof Repairs and Rehabilitation","City of New Smyrna Beach","Volusia","roofing","2027-01-08","https://procurement.opengov.com/portal/cityofnsb/projects/319234","48cfa3519a36fa56"]],1,1,1],
  "volusia/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "volusia/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "volusia/sitework-heavy-civil": [5,2,3,[["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Construction of the Washington Street Roadway Improvements FPID NO. 447711-1-54-01","City of New Smyrna Beach","Volusia","sitework-heavy-civil","2027-01-13","https://procurement.opengov.com/portal/cityofnsb/projects/202297","afb20d032e11eae7"]],2,3,2],
  "volusia/commercial-general-contracting": [4,2,2,[["3rd BTU & Resiliency Improvements, Phase 2, Parts A & B","City of Holly Hill","Volusia","commercial-general-contracting","2026-12-16","https://www.myvendorlink.com/external/bids?a=171","c9e0db3e7e2d4bbd"],["Structural Repairs (Construction and Rehabilitation Services)","Daytona Beach Housing Authority","Volusia","commercial-general-contracting","2026-12-17","https://ha.internationaleprocurement.com/requests.html?company_id=76317","b2e2085ad776cd3c"]],2,2,2],
  "volusia/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "wakulla/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "wakulla/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "wakulla/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "wakulla/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "wakulla/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "wakulla/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "walton/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "walton/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "walton/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "walton/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "walton/commercial-general-contracting": [3,1,2,[["SR 8 (I-10) WILDLIFE FENCE REPAIRS WALTON CO - HURRICANE ISAIAS - EMERGENCY OPERATIONS","FDOT District 3","Walton","commercial-general-contracting","2026-12-16","https://bqa.fdot.gov/proposal","c1bfbddb882d1dac"]],2,1,1],
  "walton/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
  "washington/roofing": [1,1,0,[["Statewide Roof Maintenance, Repair, and Replacement Services","Florida Department of Corrections (FDC)","Statewide","roofing","2026-12-31","https://vendor.myfloridamarketplace.com/search/bids/detail/14026","13a92b24ec50f16b"]],1,0,0],
  "washington/electrical": [2,1,1,[["FLORIDA DEPARTMENT OF TRANSPORTATION (FDOT) DISTRICT FOUR (D4) BROWARD OPERATION CENTER TRANSFORMER","Florida Department of Transportation (FDOT)","Statewide","electrical","2027-01-13","https://vendor.myfloridamarketplace.com/search/bids/detail/17498","16b03b4d716f74a9"]],2,0,0],
  "washington/plumbing-hvac": [2,1,1,[["ITB-27-002B- Bennett Lochinvar Boiler #2 Replacement","Department of Veterans' Affairs (FDVA)","Statewide","plumbing-hvac","2027-02-01","https://vendor.myfloridamarketplace.com/search/bids/detail/16616","a047b5b6491ee759"]],2,0,0],
  "washington/sitework-heavy-civil": [2,1,1,[["DISTRICT 7 INTERSTATE HIGHWAY I-75 ASSET MAINTENANCE CONTRACT","FDOT District 7","Statewide","sitework-heavy-civil","2027-01-22","https://bqa.fdot.gov/proposal","baafddf0a622b8f0"]],2,0,0],
  "washington/commercial-general-contracting": [2,1,1,[["Construction Management Services for the State of FL 6th District Court of Appeal \u2013 New Courthouse","Department of Management Services (DMS)","Statewide","commercial-general-contracting","2027-03-02","https://vendor.myfloridamarketplace.com/search/bids/detail/17373","db7331997e2f4019"]],2,0,0],
  "washington/landscaping": [1,1,0,[["Landscape Management Services to DOS Historic Sites","Department of State (DOS)","Statewide","landscaping","2027-01-15","https://vendor.myfloridamarketplace.com/search/bids/detail/17505","f6804b7cf7947f8b"]],1,0,0],
};
// END PUBLIC_PAGES
