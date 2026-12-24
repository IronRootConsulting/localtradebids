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
// sha256 5f347dc73b980b74f43d5bf34e76b54e801d0fe5010cc1a7a5472075cf5e3d50; as_of 2026-12-24; generated_at 2026-12-24T02:00:34-05:00
// 107 pages, 144 rows. Rule: shown = min(3, max(1, floor(open/2))); pages with open_count=0 are omitted; county-local bids first, then Statewide
// Regenerate: python3 -m ltb.publish (Precision, ~/Isidore/ltb)
// Page key: county slug, trade slug, or county/trade. Missing key = 0 open bids.
// Page: [open_count, shown_count, more_count, rows, statewide_count, local_count, local_shown(, statewide_shown, unlisted_count)]. Rows in Bede's order, never re-sorted.
// rows = local_rows, then statewide_rows, then unlisted_rows; the last two elements are present only when the page has unlisted bids.
// statewide_count: Statewide-only bids inside open_count (county pages include them; label them Statewide).
// unlisted_count: bids with no county listed ('Federal, location not listed' / 'Florida (county not listed)'); home and statewide trade pages only.
// Row: [title, agency, county, trade, due (YYYY-MM-DD, blank, or verbatim), url, opportunity_id]
export type PublicRow = [string, string, string, string, string, string, string];
export type PublicPage = [number, number, number, PublicRow[], number, number, number, number?, number?];
export const PUBLIC_PAGES_AS_OF = "2026-12-24";
export const PUBLIC_PAGES: Record<string, PublicPage> = {
  "home": [122,3,119,[["IFB 2234387 - Invitation for Bid for Street Sweeping Services","City of Miami","Miami-Dade","sitework-heavy-civil","2027-01-08","https://www.bidnetdirect.com/florida/solicitations/open-bids/IFB-2234387-Invitation-for-Bid-for-Street-Sweeping-Services/0000444650?purchasingGroupId=8408751&origin=2","63bba8f14403fa12"],["Furnish, install and establish highway landscaping and irrigation at SR 25","FDOT District 2","Columbia","landscaping","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e22f7.pdf?sfvrsn=5abbf8db_1","9491fd4c36ff8c1d"],["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],0,94,3,0,28],
  "alachua": [2,1,1,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],0,2,1],
  "bay": [5,2,3,[["Project Storm \u2013 Group J","City of Panama City","Bay","sitework-heavy-civil","2027-01-27","https://www.panamacity.gov/bids.aspx?bidID=569","1d25b202ab8ad080"],["Minnesota Ave. to Timbers Crossing Watermain Loop PE File #1500.105","City of Lynn Haven","Bay","sitework-heavy-civil","2027-01-12","https://www.cityoflynnhaven.gov/bids.aspx?bidID=169","e52c821643c35a32"]],0,5,2],
  "brevard": [4,2,2,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"],["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","landscaping","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],0,4,2],
  "broward": [6,3,3,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"],["2026-14 51st Year CDBG Mickel Park Electrical Upgrades - Re-Bid","Wilton Drive Improvement District","Broward","electrical","","https://www.wiltonmanors.gov/bids.aspx?bidID=165","7feb97efbe5c66a3"],["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"]],0,6,3],
  "collier": [1,1,0,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],0,1,1],
  "columbia": [3,1,2,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"]],0,3,1],
  "duval": [2,1,1,[["ITB C-894 RTR Facility at JAX","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/MoreInfo.aspx?id=866","c1a7567532fb86b4"]],0,2,1],
  "escambia": [13,3,10,[["27-005 West Main Street Corridor Improvements","Port of Pensacola","Escambia","commercial-general-contracting","2027-01-19","https://www.cityofpensacola.com/bids.aspx?bidID=656","3660990d7abef683"],["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],0,13,3],
  "hillsborough": [6,3,3,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"],["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"]],0,6,3],
  "jackson": [2,1,1,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Eva Mae Street to McPherson Street","Marianna Health and Rehabilitation Center","Jackson","sitework-heavy-civil","2027-01-12","https://cityofmarianna.com/bids.aspx?bidID=74","70cbc83b2f5aa66f"]],0,2,1],
  "lake": [4,2,2,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"],["Hall Circle Vault Box","City of Leesburg","Lake","sitework-heavy-civil","2027-01-15","https://www.myvendorlink.com/external/bids?a=21","e766df128b2cb6cf"]],0,4,2],
  "lee": [3,1,2,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"]],0,3,1],
  "manatee": [1,1,0,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],0,1,1],
  "marion": [3,1,2,[["Development - Affordable Housing - NW 7thAvenueSubdivision- Section 4","City of Ocala","Marion","commercial-general-contracting","2027-02-08","https://florida.prorfx.com/bids/RFP12082600000165","2809f873c0e4fc39"]],0,3,1],
  "miami-dade": [10,3,7,[["IFB 2234387 - Invitation for Bid for Street Sweeping Services","City of Miami","Miami-Dade","sitework-heavy-civil","2027-01-08","https://www.bidnetdirect.com/florida/solicitations/open-bids/IFB-2234387-Invitation-for-Bid-for-Street-Sweeping-Services/0000444650?purchasingGroupId=8408751&origin=2","63bba8f14403fa12"],["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],0,10,3],
  "monroe": [5,2,3,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2027-01-12","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"],["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-15","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],0,5,2],
  "okaloosa": [9,3,6,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["27-001 ITB - Golf Course Range Tee Renovation","City of Fort Walton Beach (CivicEngage path)","Okaloosa","commercial-general-contracting","2027-01-07","https://www.bidnetdirect.com/florida/solicitations/open-bids/27-001-ITB-Golf-Course-Range-Tee-Renovation/0000444479?purchasingGroupId=8408751&origin=2","3769157b57ab56b4"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],0,9,3],
  "okeechobee": [1,1,0,[["State Road 78 West Water Main Improvements - Phase III","Okeechobee Utility Authority","Okeechobee","sitework-heavy-civil","2027-01-11","https://www.ouafl.com/state-road-78w-water-main-improvements-phase-iii","6b915548a65f1f86"]],0,1,1],
  "osceola": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "palm-beach": [1,1,0,[["Invitation to Bid - Cleaning Services for Lift Stations and Wastewater Tanks for Utilities Department - BID NO. 27-03/AL","Solid Waste Authority of Palm Beach County","Palm Beach","sitework-heavy-civil","2027-01-06","https://www.swa.org/Calendar.aspx?EID=5672","f335e814caaefb5b"]],0,1,1],
  "pasco": [1,1,0,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],0,1,1],
  "polk": [2,1,1,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"]],0,2,1],
  "putnam": [3,1,2,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"]],0,3,1],
  "santa-rosa": [10,3,7,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2027-01-07","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"]],0,10,3],
  "sarasota": [1,1,0,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],0,1,1],
  "seminole": [1,1,0,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"]],0,1,1],
  "taylor": [1,1,0,[["SOUTHSIDE PARK PHASE 2 PICKLEBALL COURT(S) PROJECT","Taylor County","Taylor","sitework-heavy-civil","2027-04-15","https://www.taylorcountygov.com/bid_detail_T25_R194.php","1bfd5f82e8c4d9de"]],0,1,1],
  "volusia": [5,2,3,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],0,5,2],
  "walton": [8,3,5,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"],["House Repairs (Hollywood)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/House-Repairs-Hollywood/0000446961?purchasingGroupId=8408751&origin=1","054a08aeb1bfbb4d"],["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,8,3],
  "washington": [4,2,2,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"],["E319A","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","3ea2870b6c89dc0c"]],0,4,2],
  "roofing": [3,1,2,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,3,1],
  "electrical": [9,3,6,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"],["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"],["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"]],0,6,3,0,3],
  "plumbing-hvac": [5,2,3,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"],["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],0,4,2,0,1],
  "sitework-heavy-civil": [59,3,56,[["IFB 2234387 - Invitation for Bid for Street Sweeping Services","City of Miami","Miami-Dade","sitework-heavy-civil","2027-01-08","https://www.bidnetdirect.com/florida/solicitations/open-bids/IFB-2234387-Invitation-for-Bid-for-Street-Sweeping-Services/0000444650?purchasingGroupId=8408751&origin=2","63bba8f14403fa12"],["Project Storm \u2013 Group J","City of Panama City","Bay","sitework-heavy-civil","2027-01-27","https://www.panamacity.gov/bids.aspx?bidID=569","1d25b202ab8ad080"],["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"]],0,45,3,0,14],
  "commercial-general-contracting": [31,3,28,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"],["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"],["27-005 West Main Street Corridor Improvements","Port of Pensacola","Escambia","commercial-general-contracting","2027-01-19","https://www.cityofpensacola.com/bids.aspx?bidID=656","3660990d7abef683"]],0,22,3,0,9],
  "painting": [3,1,2,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,3,1],
  "landscaping": [12,3,9,[["Furnish, install and establish highway landscaping and irrigation at SR 25","FDOT District 2","Columbia","landscaping","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e22f7.pdf?sfvrsn=5abbf8db_1","9491fd4c36ff8c1d"],["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"],["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],0,11,3,0,1],
  "alachua/sitework-heavy-civil": [1,1,0,[["ITB 2027-03","City of Newberry Community Redevelopment Agency","Alachua","sitework-heavy-civil","2027-01-12","https://www.bidexpress.com/businesses/88473/home","1e57822b59c00f75"]],0,1,1],
  "alachua/commercial-general-contracting": [1,1,0,[["ITB 2027-01","City of Newberry Community Redevelopment Agency","Alachua","commercial-general-contracting","2027-01-14","https://www.bidexpress.com/businesses/88473/home","d9af8287a5420489"]],0,1,1],
  "bay/electrical": [1,1,0,[["4399-019-R & M0145 Generator Improvements Fire Stations 3 and 4","City of Panama City","Bay","electrical","2027-01-07","https://www.panamacity.gov/bids.aspx?bidID=565","2ae553512525ba92"]],0,1,1],
  "bay/sitework-heavy-civil": [4,2,2,[["Project Storm \u2013 Group J","City of Panama City","Bay","sitework-heavy-civil","2027-01-27","https://www.panamacity.gov/bids.aspx?bidID=569","1d25b202ab8ad080"],["Minnesota Ave. to Timbers Crossing Watermain Loop PE File #1500.105","City of Lynn Haven","Bay","sitework-heavy-civil","2027-01-12","https://www.cityoflynnhaven.gov/bids.aspx?bidID=169","e52c821643c35a32"]],0,4,2],
  "brevard/roofing": [1,1,0,[["County Service Complex - Titusville - Building B Roof Replacement","Brevard County Board of County Commissioners","Brevard","roofing","2027-01-07","https://www.myvendorlink.com/external/bids?a=70","b8126ba06ae620ae"]],0,1,1],
  "brevard/plumbing-hvac": [1,1,0,[["County Service Complex \u2013 Merritt Island - Cooling Tower Refurbishment","Brevard County Board of County Commissioners","Brevard","plumbing-hvac","2027-01-06","https://www.myvendorlink.com/external/bids?a=70","e001cde82e6a59c0"]],0,1,1],
  "brevard/sitework-heavy-civil": [1,1,0,[["South Beaches Wastewater Treatment Facility, Biological Nutrient Removal and Sludge Holding Tank Improvements","Brevard County Board of County Commissioners","Brevard","sitework-heavy-civil","2027-01-13","https://www.myvendorlink.com/external/bids?a=70","50a2f3f5a6f595ca"]],0,1,1],
  "brevard/landscaping": [1,1,0,[["CB27 001 Minutemen Shoreline Stabilization Project PH1","City of Cocoa Beach","Brevard","landscaping","2027-01-15","http://www.cityofcocoabeach.com/bids.aspx?bidID=117","aa50c1b067010ddd"]],0,1,1],
  "broward/electrical": [2,1,1,[["F4018 Broward Operations Center Transformer Replacement Project Upgrade","FDOT District 4 (Fixed Capital Outlay / building)","Broward","electrical","2027-01-13","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d4/fco/f4018/f4018invitationtobid.pdf?sfvrsn=ebe0d42b_2","a20bf80d5cc69745"]],0,2,1],
  "broward/sitework-heavy-civil": [4,2,2,[["2027-03 Lift Station No. 5 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=167","8028996fd3ebfd7c"],["2027-02 Lift Station No. 7 Replacement","Wilton Drive Improvement District","Broward","sitework-heavy-civil","","https://www.wiltonmanors.gov/bids.aspx?bidID=166","f94f202435dfcb37"]],0,4,2],
  "collier/plumbing-hvac": [1,1,0,[["HVAC Duct Repair and Related Services","Collier County Public Schools","Collier","plumbing-hvac","2027-01-08","https://www.myvendorlink.com/external/bids?a=427","9cdd3ea6484a30d3"]],0,1,1],
  "columbia/sitework-heavy-civil": [1,1,0,[["Remove and replace of concrete mitered end sections, sidewalks, driveways","FDOT District 2","Columbia","sitework-heavy-civil","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e21x8-r0.pdf?sfvrsn=1770343a_1","091d968740191193"]],0,1,1],
  "columbia/landscaping": [2,1,1,[["Furnish, install and establish highway landscaping and irrigation at SR 25","FDOT District 2","Columbia","landscaping","2027-01-20","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d2/lettings/2027/jan20/e22f7.pdf?sfvrsn=5abbf8db_1","9491fd4c36ff8c1d"]],0,2,1],
  "duval/commercial-general-contracting": [1,1,0,[["ITB C-894 RTR Facility at JAX","Jacksonville Aviation Authority","Duval","commercial-general-contracting","2027-01-26","https://www.flyjacksonville.com/MoreInfo.aspx?id=866","c1a7567532fb86b4"]],0,1,1],
  "duval/landscaping": [1,1,0,[["RFP 27-01 Tree Inventory Services","City of Atlantic Beach","Duval","landscaping","2026-12-30","https://www.coab.us/bids.aspx?bidID=405","99cd86907f8bba53"]],0,1,1],
  "escambia/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "escambia/sitework-heavy-civil": [5,2,3,[["Carriage Hills GAC Treatment Piping","Emerald Coast Utilities Authority","Escambia","sitework-heavy-civil","2027-01-14","https://www.bidnetdirect.com/florida/solicitations/open-bids/Carriage-Hills-GAC-Treatment-Piping/0000446555?purchasingGroupId=8408751&origin=2","57a625f5b24eafc2"],["Allapattah Flood Mitigation, Phase 1 \u2013 D1","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Allapattah-Flood-Mitigation-Phase-1-D1/0000445691?purchasingGroupId=8408751&origin=1","e9f09f12b5e16cdd"]],0,5,2],
  "escambia/commercial-general-contracting": [4,2,2,[["27-005 West Main Street Corridor Improvements","Port of Pensacola","Escambia","commercial-general-contracting","2027-01-19","https://www.cityofpensacola.com/bids.aspx?bidID=656","3660990d7abef683"],["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],0,4,2],
  "escambia/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "escambia/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "hillsborough/plumbing-hvac": [2,1,1,[["HVAC TESTING, ADJUSTING AND BALANCING SERVICES","Hillsborough County Public Schools","Hillsborough","plumbing-hvac","2027-01-18","https://www.myvendorlink.com/external/bids?a=55","158f78213386e437"]],0,2,1],
  "hillsborough/sitework-heavy-civil": [1,1,0,[["E7Q96","FDOT District 7","Hillsborough","sitework-heavy-civil","2027-01-13","https://ftp.fdot.gov/public/file/lricosfng0mnt5iufkfhtq/E7Q96.pdf","361968b981aa189f"]],0,1,1],
  "hillsborough/landscaping": [3,1,2,[["E7V06-R0","FDOT District 7","Hillsborough","landscaping","2027-01-13","https://ftp.fdot.gov/public/file/xxey3kjm80qgljs0uiprow/E7V06-R0.pdf","6b482bcb94f8143a"]],0,3,1],
  "jackson/sitework-heavy-civil": [2,1,1,[["CR 167 (South Street) \u2013 Pedestrian Improvements from Eva Mae Street to McPherson Street","Marianna Health and Rehabilitation Center","Jackson","sitework-heavy-civil","2027-01-12","https://cityofmarianna.com/bids.aspx?bidID=74","70cbc83b2f5aa66f"]],0,2,1],
  "lake/sitework-heavy-civil": [3,1,2,[["E53G2","FDOT District 5","Lake","sitework-heavy-civil","2027-02-02","https://www.fdot.gov/contracts/district-offices/d5/lettings/dist-letting-project-info.shtm","972c1c120afa148b"]],0,3,1],
  "lake/commercial-general-contracting": [1,1,0,[["Mascotte Fl - Midway Avenue Elevated Storage Tank","City of Mascotte","Lake","commercial-general-contracting","","https://www.cityofmascotte.com/bids.aspx?bidID=16","f371e124c8d44ddd"]],0,1,1],
  "lee/electrical": [1,1,0,[["Mechanical, Electrical and Plumbing Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","electrical","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260688","13d891ce2f10ecc5"]],0,1,1],
  "lee/sitework-heavy-civil": [1,1,0,[["Construction Management Services North Fort Myers Academy for the Arts Chilled Water Line Replacement","Lee County School District","Lee","sitework-heavy-civil","2027-01-05","https://leeschools.bonfirehub.com/opportunities/260690","cd6fdf7e14e96c06"]],0,1,1],
  "lee/commercial-general-contracting": [1,1,0,[["Informal Request for Proposals for Lake Bank Restoration Project","Habitat Community Development District","Lee","commercial-general-contracting","2027-01-11","https://habitatcdd.com/project-manual-habitat-cdd-lake-bank-restoration-project-for-lakes-5-and-10/","99b16205ea88c365"]],0,1,1],
  "manatee/commercial-general-contracting": [1,1,0,[["CONSTRUCTION MANAGEMENT AT RISK MANATEE HIGH SCHOOL SOUTH GYM REPLACEMENT, No. 2027-04","Manatee County Schools","Manatee","commercial-general-contracting","2027-01-20","https://www.myvendorlink.com/external/bids?a=59","512fbf9c906dcad5"]],0,1,1],
  "marion/commercial-general-contracting": [3,1,2,[["Development - Affordable Housing - NW 7thAvenueSubdivision- Section 4","City of Ocala","Marion","commercial-general-contracting","2027-02-08","https://florida.prorfx.com/bids/RFP12082600000165","2809f873c0e4fc39"]],0,3,1],
  "miami-dade/roofing": [1,1,0,[["Public Notice - IFB 2026-036 - Roof Repairs and Restoration Museum Tower","City of Coral Gables","Miami-Dade","roofing","2027-01-07","https://www.coralgables.com/department/procurement/procurement-notices","c8d76aef57c76529"]],0,1,1],
  "miami-dade/sitework-heavy-civil": [5,2,3,[["IFB 2234387 - Invitation for Bid for Street Sweeping Services","City of Miami","Miami-Dade","sitework-heavy-civil","2027-01-08","https://www.bidnetdirect.com/florida/solicitations/open-bids/IFB-2234387-Invitation-for-Bid-for-Street-Sweeping-Services/0000444650?purchasingGroupId=8408751&origin=2","63bba8f14403fa12"],["W-2 Water Pump Station Rehabilitation","City of Miami Beach","Miami-Dade","sitework-heavy-civil","2027-02-01","https://www.bidnetdirect.com/florida/solicitations/open-bids/W-2-Water-Pump-Station-Rehabilitation/0000446970?purchasingGroupId=8408751&origin=2","d0be5fc7b44d6c12"]],0,5,2],
  "miami-dade/commercial-general-contracting": [3,1,2,[["Public Notice - IFB 2026-038 - Park Renovation and Tree Installation \u2013 Ferdinand Park","City of Coral Gables","Miami-Dade","commercial-general-contracting","2027-01-13","https://www.coralgables.com/department/procurement/procurement-notices","fc5d95d5047f6f52"]],0,3,1],
  "miami-dade/landscaping": [1,1,0,[["Mowing and Litter Removal (Urban)","FDOT District 6","Miami-Dade","landscaping","2027-01-28","https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/contracts/d6/lettings/2027/jan28/d6-01-28-27bsn.pdf?sfvrsn=f0be1966_1","63a9293fd7c0bd8f"]],0,1,1],
  "monroe/electrical": [1,1,0,[["KEYS Bid 02-27 Specifications for Procurement and Installation of White Street Substation Capacitor Banks","Key West International Airport (Monroe County)","Monroe","electrical","2027-01-15","https://www.keysenergy.com/bid-information","7f68ead3bd0134e0"]],0,1,1],
  "monroe/sitework-heavy-civil": [3,1,2,[["Purchase of Wastewater Treatment Chemicals for the FKAA Wastewater Operations Department","Florida Keys Aqueduct Authority","Monroe","sitework-heavy-civil","2027-01-12","https://www.fkaa.com/bids.aspx?bidID=352","372dbe90ce00a2a2"]],0,3,1],
  "monroe/commercial-general-contracting": [1,1,0,[["J. R. DEAN WTP DIESEL PUMP UPGRADES \u2013 PHASE II PUMP REHAB","Florida Keys Aqueduct Authority","Monroe","commercial-general-contracting","2027-02-01","https://www.fkaa.com/bids.aspx?bidID=353","0e5ca1cc3b28a4ea"]],0,1,1],
  "okaloosa/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "okaloosa/sitework-heavy-civil": [2,1,1,[["Allapattah Flood Mitigation, Phase 1 \u2013 D1","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Allapattah-Flood-Mitigation-Phase-1-D1/0000445691?purchasingGroupId=8408751&origin=1","e9f09f12b5e16cdd"]],0,2,1],
  "okaloosa/commercial-general-contracting": [3,1,2,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],0,3,1],
  "okaloosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "okaloosa/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "okeechobee/sitework-heavy-civil": [1,1,0,[["State Road 78 West Water Main Improvements - Phase III","Okeechobee Utility Authority","Okeechobee","sitework-heavy-civil","2027-01-11","https://www.ouafl.com/state-road-78w-water-main-improvements-phase-iii","6b915548a65f1f86"]],0,1,1],
  "osceola/painting": [1,1,0,[["Exterior Stucco Restoration, Foundation Waterproofing & Exterior Painting for Ten (10) Four-Unit Residential Buildings","City of Kissimmee","Osceola","painting","2027-01-05","https://www.myvendorlink.com/external/bids?a=10","0023ff59fdac3b8a"]],0,1,1],
  "palm-beach/sitework-heavy-civil": [1,1,0,[["Invitation to Bid - Cleaning Services for Lift Stations and Wastewater Tanks for Utilities Department - BID NO. 27-03/AL","Solid Waste Authority of Palm Beach County","Palm Beach","sitework-heavy-civil","2027-01-06","https://www.swa.org/Calendar.aspx?EID=5672","f335e814caaefb5b"]],0,1,1],
  "pasco/sitework-heavy-civil": [1,1,0,[["REQUEST FOR PROPOSALS: PALM STREET MINOR PAVING & DRAINAGE CONSTRUCTION/REPAIR","City of San Antonio","Pasco","sitework-heavy-civil","2027-01-19","https://www.sanantonioflorida.org/m/newsflash?cat=5","a02db7de914890a7"]],0,1,1],
  "polk/sitework-heavy-civil": [1,1,0,[["E1Y95-R0","FDOT District 1","Polk","sitework-heavy-civil","2027-01-21","https://www.fdot.gov/contracts/district-offices/d1/lettings/dist-letting-project-info.shtm","517e961550920c10"]],0,1,1],
  "polk/commercial-general-contracting": [1,1,0,[["Request for Qualifications: Fire Station 2 Design-Build","City of Auburndale","Polk","commercial-general-contracting","2027-01-15","https://auburndalefl.com/rfps/","e0c8edb72b37e4fe"]],0,1,1],
  "putnam/sitework-heavy-civil": [1,1,0,[["Bardin Bridge 764005 Rehabilitation","Putnam County School District","Putnam","sitework-heavy-civil","2027-01-07","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","b9d01310918b6d99"]],0,1,1],
  "putnam/commercial-general-contracting": [2,1,1,[["Veteran\u2019s Services and Information Technology Departments Office Renovation Project","Putnam County School District","Putnam","commercial-general-contracting","2027-01-11","https://apps.putnam-fl.com/bocc/callForBidsViewer/main.php","cc8fc6fbab667489"]],0,2,1],
  "santa-rosa/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "santa-rosa/sitework-heavy-civil": [4,2,2,[["Allapattah Flood Mitigation, Phase 1 \u2013 D1","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Allapattah-Flood-Mitigation-Phase-1-D1/0000445691?purchasingGroupId=8408751&origin=1","e9f09f12b5e16cdd"],["2026.15 Effluent Discharge System Downtown Plant Pump Station","City of Milton","Santa Rosa","sitework-heavy-civil","2027-01-07","https://www.miltonfl.org/bids.aspx?bidID=125","118fa80b13ac6b11"]],0,4,2],
  "santa-rosa/commercial-general-contracting": [2,1,1,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],0,2,1],
  "santa-rosa/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "santa-rosa/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "sarasota/commercial-general-contracting": [1,1,0,[["REQUEST FOR PROPOSAL (RFP) No. 2027-P01 Construction Management/Manager At Risk (CMAR) Services","Sarasota Housing Authority","Sarasota","commercial-general-contracting","2027-02-02","https://www.sarasotahousing.org/business.aspx","f5b35906a042e95b"]],0,1,1],
  "seminole/landscaping": [1,1,0,[["RFP #11-26-01 CS Aquatic Vegetation Control and Pond Maintenance","City of Winter Springs","Seminole","landscaping","2027-01-15","https://www.winterspringsfl.org/bids.aspx?bidID=9","6cc3405f9b2a1ac8"]],0,1,1],
  "taylor/sitework-heavy-civil": [1,1,0,[["SOUTHSIDE PARK PHASE 2 PICKLEBALL COURT(S) PROJECT","Taylor County","Taylor","sitework-heavy-civil","2027-04-15","https://www.taylorcountygov.com/bid_detail_T25_R194.php","1bfd5f82e8c4d9de"]],0,1,1],
  "volusia/electrical": [1,1,0,[["ITB 05-27 145KV SF6 Circuit Breakers","New Smyrna Beach Utilities","Volusia","electrical","2027-01-21","https://www.myvendorlink.com/external/bids?a=358","33b9a0c9fece396a"]],0,1,1],
  "volusia/sitework-heavy-civil": [3,1,2,[["Opening BID 2027-08 2027 Roadway Resurfacing","City of Ormond Beach","Volusia","sitework-heavy-civil","2027-01-08","https://www.ormondbeach.org/Calendar.aspx?EID=8785","e939fa304a6f42b1"]],0,3,1],
  "volusia/commercial-general-contracting": [1,1,0,[["RFP 36-26 Gateway Park Entrance","Orlandia Heights Special Neighborhood Improvement District","Volusia","commercial-general-contracting","","https://debary.org/bids.aspx?bidID=23","a73650b6ebb3ed9b"]],0,1,1],
  "walton/roofing": [1,1,0,[["Roof Replacement (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","roofing","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Roof-Replacement-Big-Cypress/0000446362?purchasingGroupId=8408751&origin=1","b2826f442eee1f44"]],0,1,1],
  "walton/sitework-heavy-civil": [2,1,1,[["Allapattah Flood Mitigation, Phase 1 \u2013 D1","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","sitework-heavy-civil","2027-01-19","https://www.bidnetdirect.com/florida/solicitations/open-bids/Allapattah-Flood-Mitigation-Phase-1-D1/0000445691?purchasingGroupId=8408751&origin=1","e9f09f12b5e16cdd"]],0,2,1],
  "walton/commercial-general-contracting": [2,1,1,[["Gate Installations (Immokalee)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","commercial-general-contracting","2027-01-12","https://www.bidnetdirect.com/florida/solicitations/open-bids/Gate-Installations-Immokalee/0000446918?purchasingGroupId=8408751&origin=1","2af4a93afac9956e"]],0,2,1],
  "walton/painting": [2,1,1,[["Rainbow Lane Exterior Painting and Repairs (Brighton)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","painting","2027-01-28","https://www.bidnetdirect.com/florida/solicitations/open-bids/Rainbow-Lane-Exterior-Painting-and-Repairs-Brighton/0000446544?purchasingGroupId=8408751&origin=1","0674feb64eefe854"]],0,2,1],
  "walton/landscaping": [1,1,0,[["Hazardous Tree Trimming (Big Cypress)","Okaloosa Gas District","Escambia/Okaloosa/Santa Rosa/Walton","landscaping","2027-01-29","https://www.bidnetdirect.com/florida/solicitations/open-bids/Hazardous-Tree-Trimming-Big-Cypress/0000446730?purchasingGroupId=8408751&origin=1","8c4d2be60fbe5e15"]],0,1,1],
  "washington/sitework-heavy-civil": [3,1,2,[["E316A-R0","FDOT District 3","Washington","sitework-heavy-civil","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","2bf31d753d990010"]],0,3,1],
  "washington/landscaping": [1,1,0,[["E3Z73","FDOT District 3","Washington","landscaping","2027-01-14","https://www.fdot.gov/contracts/district-offices/d3/lettings/dist-letting-project-info.shtm","62a1b036e155ff7c"]],0,1,1],
};
// END PUBLIC_PAGES
