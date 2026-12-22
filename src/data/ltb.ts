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
// sha256 20bfdaf6be3bcce1d72fc757386b5f3636703203bc7ad3fe98fd93f0d72322ee; as_of 2026-12-22; generated_at 2026-12-22T02:01:57-05:00
// 192 pages, 247 rows. Rule: shown = min(3, max(1, floor(open/2))); pages with open_count=0 are omitted; county-local bids first, then Statewide
// Regenerate: python3 -m ltb.publish (Precision, ~/Isidore/ltb)
// Page key: county slug, trade slug, or county/trade. Missing key = 0 open bids.
// Page: [open_count, shown_count, more_count, rows, statewide_count, local_count, local_shown(, statewide_shown, unlisted_count)]. Rows in Bede's order, never re-sorted.
// rows = local_rows, then statewide_rows, then unlisted_rows; the last two elements are present only when the page has unlisted bids.
// statewide_count: Statewide-only bids inside open_count (county pages include them; label them Statewide).
// unlisted_count: bids with no county listed ('Federal, location not listed' / 'Florida (county not listed)'); home and statewide trade pages only.
// Row: [title, agency, county, trade, due (YYYY-MM-DD, blank, or verbatim), url, opportunity_id]
export type PublicRow = [string, string, string, string, string, string, string];
export type PublicPage = [number, number, number, PublicRow[], number, number, number, number?, number?];
export const PUBLIC_PAGES_AS_OF = "2026-12-22";
export const PUBLIC_PAGES: Record<string, PublicPage> = {
  "home": [141,3,138,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"],["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"]],1,99,3,0,41],
  "alachua": [3,1,2,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],1,2,1],
  "baker": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "bay": [6,3,3,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"],["Minnesota Ave. to Timbers Crossing Watermain Loop PE File #1500.105","City of Lynn Haven","Bay","sitework-heavy-civil","2027-01-12","https://www.cityoflynnhaven.gov/bids.aspx?bidID=169","e52c821643c35a32"],["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","sitework-heavy-civil","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"]],1,5,3],
  "bradford": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "brevard": [5,2,3,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"],["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],1,4,2],
  "broward": [7,3,4,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"],["2026-14 51st Year CDBG Mickel Park Electrical Upgrades - Re-Bid","Wilton Drive Improvement District","Broward","electrical","","https://www.wiltonmanors.gov/bids.aspx?bidID=165","7feb97efbe5c66a3"],["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"]],1,6,3],
  "calhoun": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "charlotte": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "citrus": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "clay": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "collier": [2,1,1,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],1,1,1],
  "columbia": [3,1,2,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"]],1,2,1],
  "desoto": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "dixie": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "duval": [4,2,2,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["RFP 27-01 Tree Inventory Services","City of Atlantic Beach","Duval","landscaping","2026-12-30","https://www.coab.us/bids.aspx?bidID=405","99cd86907f8bba53"]],1,3,2],
  "escambia": [18,3,15,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["27-005 West Main Street Corridor Improvements","Pensacola International Airport","Escambia","commercial-general-contracting","2027-01-19","https://cityofpensacola.com/bids.aspx?bidID=656","0582fc07559f86bc"]],1,17,3],
  "flagler": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "franklin": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gadsden": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gilchrist": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "glades": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gulf": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hamilton": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hardee": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hendry": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hernando": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "highlands": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hillsborough": [7,3,4,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"],["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"]],1,6,3],
  "holmes": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "indian-river": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "jackson": [3,1,2,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","sitework-heavy-civil","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"]],1,2,1],
  "jefferson": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "lafayette": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "lake": [5,2,3,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"],["Hall Circle Vault Box","City of Leesburg","Lake","sitework-heavy-civil","2027-01-15","https://www.myvendorlink.com/external/bids?a=21","e766df128b2cb6cf"]],1,4,2],
  "lee": [4,2,2,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"],["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"]],1,3,2],
  "leon": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "levy": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "liberty": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "madison": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "manatee": [2,1,1,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],1,1,1],
  "marion": [3,1,2,[["ITB12032600000163 - Ocala Golf Club Bunker Renovations","City of Ocala","Marion","commercial-general-contracting","2027-01-19","https://florida.prorfx.com/bids/ITB12032600000163","228a05e9a7943060"]],1,2,1],
  "martin": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "miami-dade": [10,3,7,[["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"],["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],1,9,3],
  "monroe": [10,3,7,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["Gillett Road Bridge Preventive Maintenance Sole Contact: Andrew Kinsley - [email protected]","Monroe County Industrial Development Authority","Monroe","sitework-heavy-civil","2027-01-08","https://www2.monroecounty.gov/bid/list/publicsp","7b3efeadc6cefc12"],["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-04","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],1,9,3],
  "nassau": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "okaloosa": [13,3,10,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["27-001 ITB - Golf Course Range Tee Renovation","City of Fort Walton Beach (CivicEngage path)","Okaloosa","commercial-general-contracting","2027-01-07","https://www.bidnetdirect.com/florida/solicitations/open-bids/27-001-ITB-Golf-Course-Range-Tee-Renovation/0000444479?purchasingGroupId=8408751&origin=2","3769157b57ab56b4"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],1,12,3],
  "okeechobee": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "orange": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "osceola": [3,1,2,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],1,2,1],
  "palm-beach": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "pasco": [2,1,1,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],1,1,1],
  "pinellas": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "polk": [3,1,2,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"]],1,2,1],
  "putnam": [4,2,2,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"],["PLATT DREW RECLAMATION FACILITY HEADWORKS REHABILITATION PROJECT","Palatka Downtown Redevelopment Agency","Putnam","commercial-general-contracting","","https://palatka-fl.gov/bids.aspx?bidID=225","68a5856472271670"]],1,3,2],
  "st-johns": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "st-lucie": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "santa-rosa": [14,3,11,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["2026.16 Effluent Discharge System Pipeline \u2013 Pump Station \u2013 Sprayfield 2","Milton Community Redevelopment Agency","Santa Rosa","sitework-heavy-civil","2027-01-07","https://miltonfl.org/bids.aspx?bidID=126","5b47ec8fff3c5061"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","Milton Community Redevelopment Agency","Santa Rosa","sitework-heavy-civil","2027-01-07","https://miltonfl.org/bids.aspx?bidID=125","9bf125675d7355a4"]],1,13,3],
  "sarasota": [2,1,1,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],1,1,1],
  "seminole": [2,1,1,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"]],1,1,1],
  "sumter": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "suwannee": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "taylor": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "union": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "volusia": [7,3,4,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],1,6,3],
  "wakulla": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "walton": [12,3,9,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],1,11,3],
  "washington": [5,2,3,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"],["E319A","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","3ea2870b6c89dc0c"]],1,4,2],
  "roofing": [3,1,2,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,3,1],
  "electrical": [10,3,7,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"],["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"]],0,6,3,0,4],
  "plumbing-hvac": [6,3,3,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"],["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"]],0,4,3,0,2],
  "sitework-heavy-civil": [65,3,62,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"],["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"]],0,46,3,0,19],
  "commercial-general-contracting": [44,3,41,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"],["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"],["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"]],1,28,3,0,15],
  "painting": [3,1,2,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,3,1],
  "landscaping": [10,3,7,[["Furnish, install and establish highway landscaping and irrigation at SR 25","FDOT District 2","Columbia","landscaping","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e22f7.pdf?sfvrsn=5abbf8db_1","9491fd4c36ff8c1d"],["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],0,9,3,0,1],
  "alachua/sitework-heavy-civil": [1,1,0,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],0,1,1],
  "alachua/commercial-general-contracting": [2,1,1,[["ITB 2027-01","City of Newberry Community Redevelopment Agency","Alachua","commercial-general-contracting","2027-01-14","https://www.bidexpress.com/businesses/88473/home","d9af8287a5420489"]],1,1,1],
  "baker/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "bay/electrical": [1,1,0,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-04","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"]],0,1,1],
  "bay/sitework-heavy-civil": [3,1,2,[["M0166 Panama City Area QR-3 Improvements","City of Panama City","Bay","sitework-heavy-civil","2027-01-12","https://www.panamacity.gov/bids.aspx?bidID=567","17faf4e60b5e8265"]],0,3,1],
  "bay/commercial-general-contracting": [2,1,1,[["Fire Station #1 Wind Retrofit & Safe Room","City of Lynn Haven","Bay","commercial-general-contracting","2026-12-24","https://www.cityoflynnhaven.gov/bids.aspx?bidID=167","cf5faed0849207ea"]],1,1,1],
  "bradford/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "brevard/roofing": [1,1,0,[["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2027-01-07","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"]],0,1,1],
  "brevard/plumbing-hvac": [1,1,0,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"]],0,1,1],
  "brevard/sitework-heavy-civil": [1,1,0,[["South Beaches Wastewater Treatment Facility, Biological Nutrient Removal and Sludge Holding Tank Improvements","Brevard County Board of County Commissioners","Brevard","sitework-heavy-civil","2027-01-13","https://www.myvendorlink.com/external/bids?a=70","50a2f3f5a6f595ca"]],0,1,1],
  "brevard/commercial-general-contracting": [2,1,1,[["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","commercial-general-contracting","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],1,1,1],
  "broward/electrical": [2,1,1,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"]],0,2,1],
  "broward/sitework-heavy-civil": [4,2,2,[["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"],["2027-02 Lift Station No. 7 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=166","f94f202435dfcb37"]],0,4,2],
  "broward/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "calhoun/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "charlotte/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "citrus/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "clay/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "collier/plumbing-hvac": [1,1,0,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],0,1,1],
  "collier/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "columbia/sitework-heavy-civil": [1,1,0,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"]],0,1,1],
  "columbia/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "columbia/landscaping": [1,1,0,[["Furnish, install and establish highway landscaping and irrigation at SR 25","FDOT District 2","Columbia","landscaping","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e22f7.pdf?sfvrsn=5abbf8db_1","9491fd4c36ff8c1d"]],0,1,1],
  "desoto/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "dixie/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "duval/commercial-general-contracting": [3,1,2,[["INVITATION FOR BIDS","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/content.aspx?id=7","915d2561d840ee6c"]],1,2,1],
  "duval/landscaping": [1,1,0,[["RFP 27-01 Tree Inventory Services","City of Atlantic Beach","Duval","landscaping","2026-12-30","https://www.coab.us/bids.aspx?bidID=405","99cd86907f8bba53"]],0,1,1],
  "escambia/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "escambia/sitework-heavy-civil": [8,3,5,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["Short List - PD 26-27.013 Bayou Chico Sediment Remediation (Final and Post-Design) - RESTORE","Escambia County","Escambia","sitework-heavy-civil","2026-12-28","https://myescambia.com/our-services/purchasing","3c6a56f90ba79c1d"]],0,8,3],
  "escambia/commercial-general-contracting": [6,3,3,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["27-005 West Main Street Corridor Improvements","Pensacola International Airport","Escambia","commercial-general-contracting","2027-01-19","https://cityofpensacola.com/bids.aspx?bidID=656","0582fc07559f86bc"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],1,5,3],
  "escambia/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "escambia/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "flagler/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "franklin/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gadsden/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gilchrist/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "glades/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "gulf/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hamilton/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hardee/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hendry/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hernando/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "highlands/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hillsborough/plumbing-hvac": [2,1,1,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"]],0,2,1],
  "hillsborough/sitework-heavy-civil": [1,1,0,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"]],0,1,1],
  "hillsborough/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "hillsborough/landscaping": [3,1,2,[["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"]],0,3,1],
  "holmes/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "indian-river/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "jackson/sitework-heavy-civil": [2,1,1,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Gilmore Academy to Eva Mae Street","City of Marianna","Jackson","sitework-heavy-civil","2027-01-12","https://www.cityofmarianna.com/bids.aspx?bidID=75","86efb09df8fb859f"]],0,2,1],
  "jackson/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "jefferson/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "lafayette/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "lake/sitework-heavy-civil": [3,1,2,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"]],0,3,1],
  "lake/commercial-general-contracting": [2,1,1,[["Mascotte Fl - Midway Avenue Elevated Storage Tank","City of Mascotte","Lake","commercial-general-contracting","","https://www.cityofmascotte.com/bids.aspx?bidID=16","f371e124c8d44ddd"]],1,1,1],
  "lee/electrical": [1,1,0,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"]],0,1,1],
  "lee/sitework-heavy-civil": [1,1,0,[["Construction Management Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","sitework-heavy-civil","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260690","cd6fdf7e14e96c06"]],0,1,1],
  "lee/commercial-general-contracting": [2,1,1,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"]],1,1,1],
  "leon/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "levy/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "liberty/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "madison/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "manatee/commercial-general-contracting": [2,1,1,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],1,1,1],
  "marion/commercial-general-contracting": [3,1,2,[["ITB12032600000163 - Ocala Golf Club Bunker Renovations","City of Ocala","Marion","commercial-general-contracting","2027-01-19","https://florida.prorfx.com/bids/ITB12032600000163","228a05e9a7943060"]],1,2,1],
  "martin/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "miami-dade/roofing": [1,1,0,[["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],0,1,1],
  "miami-dade/sitework-heavy-civil": [4,2,2,[["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["ITB No. 26-08 Cutler Bay US-1 Beautification Project-Phase 1","Town of Cutler Bay","Miami-Dade","sitework-heavy-civil","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-08-cutler-bay-us-1-beautification-project-phase-1","ae7fc12a813f036b"]],0,4,2],
  "miami-dade/commercial-general-contracting": [4,2,2,[["Public Notice - IFB 2026-038 - Park Renovation and Tree Installation \u2013 Ferdinand Park","City of Coral Gables","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.coralgables.com/department/procurement/procurement-notices","fc5d95d5047f6f52"],["ITB No. 26-09 Old Cutler Commons UN1 & UN2 Sub-Basins Water Quality Improvement Project","Town of Cutler Bay","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.cutlerbay-fl.gov/publicworks/page/itb-no-26-09-old-cutler-commons-un1-un2-sub-basins-water-quality-improvement","08687c8191df81da"]],1,3,2],
  "miami-dade/landscaping": [1,1,0,[["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],0,1,1],
  "monroe/electrical": [1,1,0,[["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-04","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],0,1,1],
  "monroe/sitework-heavy-civil": [4,2,2,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2026-12-29","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["Gillett Road Bridge Preventive Maintenance Sole Contact: Andrew Kinsley - [email protected]","Monroe County Industrial Development Authority","Monroe","sitework-heavy-civil","2027-01-08","https://www2.monroecounty.gov/bid/list/publicsp","7b3efeadc6cefc12"]],0,4,2],
  "monroe/commercial-general-contracting": [5,2,3,[["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"],["Northeast Quadrant (Gloria Drive) Landfill Improvements Project Sole Contact: Megan Steward - [email protected] Pre-Bid Meeting On 1/12/27 09:00AM Gloria Drive Landfill, intersection of Atlantic Avenue and Gloria Drive, Penfield, NY 14526","Monroe County Industrial Development Authority","Monroe","commercial-general-contracting","2027-01-28","https://www2.monroecounty.gov/bid/list/publicsp","db31814803c153aa"]],1,4,2],
  "nassau/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "okaloosa/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "okaloosa/sitework-heavy-civil": [4,2,2,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=1","a80271f1c62661ec"]],0,4,2],
  "okaloosa/commercial-general-contracting": [5,2,3,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["27-001 ITB - Golf Course Range Tee Renovation","City of Fort Walton Beach (CivicEngage path)","Okaloosa","commercial-general-contracting","2027-01-07","https://www.bidnetdirect.com/florida/solicitations/open-bids/27-001-ITB-Golf-Course-Range-Tee-Renovation/0000444479?purchasingGroupId=8408751&origin=2","3769157b57ab56b4"]],1,4,2],
  "okaloosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "okaloosa/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "okeechobee/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "orange/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "osceola/sitework-heavy-civil": [1,1,0,[["Lift Station \u2013 P007 & Lift Station \u2013 P009, Control Panel, Floats, Transducer, and Related Equipment","Tohopekaliga Water Authority","Osceola","sitework-heavy-civil","2027-01-07","https://tohowater.bonfirehub.com/opportunities/263850","9fe4a2afbdf3e624"]],0,1,1],
  "osceola/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "osceola/painting": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "palm-beach/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "pasco/sitework-heavy-civil": [1,1,0,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],0,1,1],
  "pasco/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "pinellas/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "polk/sitework-heavy-civil": [1,1,0,[["E1Y95-R0","FDOT District 1","Polk","sitework-heavy-civil","2027-01-21","https://www.fdot.gov/contracts/district-offices/d1/lettings/dist-letting-project-info.shtm","517e961550920c10"]],0,1,1],
  "polk/commercial-general-contracting": [2,1,1,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"]],1,1,1],
  "putnam/sitework-heavy-civil": [1,1,0,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"]],0,1,1],
  "putnam/commercial-general-contracting": [3,1,2,[["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County School District","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","cc8fc6fbab667489"]],1,2,1],
  "st-johns/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "st-lucie/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "santa-rosa/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "santa-rosa/sitework-heavy-civil": [6,3,3,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["2026.16 Effluent Discharge System Pipeline \u2013 Pump Station \u2013 Sprayfield 2","Milton Community Redevelopment Agency","Santa Rosa","sitework-heavy-civil","2027-01-07","https://miltonfl.org/bids.aspx?bidID=126","5b47ec8fff3c5061"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","Milton Community Redevelopment Agency","Santa Rosa","sitework-heavy-civil","2027-01-07","https://miltonfl.org/bids.aspx?bidID=125","9bf125675d7355a4"]],0,6,3],
  "santa-rosa/commercial-general-contracting": [4,2,2,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],1,3,2],
  "santa-rosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "santa-rosa/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "sarasota/commercial-general-contracting": [2,1,1,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],1,1,1],
  "seminole/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "seminole/landscaping": [1,1,0,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"]],0,1,1],
  "sumter/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "suwannee/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "taylor/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "union/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "volusia/electrical": [1,1,0,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"]],0,1,1],
  "volusia/sitework-heavy-civil": [4,2,2,[["Tomoka Landfill Roadway Improvement and Scale Addition","Volusia County","Volusia","sitework-heavy-civil","2027-01-07","https://procurement.opengov.com/portal/volusia/projects/317774","cc97dc7a476c03b1"],["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],0,4,2],
  "volusia/commercial-general-contracting": [2,1,1,[["RFP 36-26 Gateway Park Entrance","Orlandia Heights Special Neighborhood Improvement District","Volusia","commercial-general-contracting","","https://debary.org/bids.aspx?bidID=23","a73650b6ebb3ed9b"]],1,1,1],
  "wakulla/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "walton/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "walton/sitework-heavy-civil": [4,2,2,[["W-2 Water Pump Station Rehabilitation","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=1","f3f7dafba204b0fd"],["Carriage Hills GAC Treatment Piping","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=1","a80271f1c62661ec"]],0,4,2],
  "walton/commercial-general-contracting": [4,2,2,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],1,3,2],
  "walton/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "walton/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "washington/sitework-heavy-civil": [3,1,2,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"]],0,3,1],
  "washington/commercial-general-contracting": [1,1,0,[["PUBLIC ANNOUNCEMENT FOR Memorial Hall Rooftop HVAC Unit Replacement \u2013 ITB-27-054","Florida School for the Deaf and the Blind (FSDB)","Statewide","commercial-general-contracting","2026-12-22","https://vendor.myfloridamarketplace.com/search/bids/detail/17480","ebbca22a38bfc4f8"]],1,0,0],
  "washington/landscaping": [1,1,0,[["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"]],0,1,1],
};
// END PUBLIC_PAGES
