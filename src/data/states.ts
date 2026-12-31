/** Typed loader for Bede's states.json picker data. Do not hand-edit states.json. */
import raw from "./states.json";

export type PickerRegion = {
  id: string;
  name: string;
  counties: string[];
};

export type PickerCounty = {
  slug: string;
  name: string;
  regionId: string;
};

export type PickerState = {
  code: string;
  name: string;
  enabled: boolean;
  regions: PickerRegion[];
  counties: PickerCounty[];
};

export type StatesFile = {
  schema: "v1";
  states: PickerState[];
};

export const STATES_FILE = raw as StatesFile;

/** Standard USPS names for the state dropdown. Enabled flags come from states.json. */
export const USPS_STATES: { code: string; name: string }[] = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
];

/**
 * Free-sample and paid signup choices: the 50 states plus DC.
 * Territories such as the U.S. Virgin Islands are omitted.
 */
export const SAMPLE_STATES: { code: string; name: string }[] = (() => {
  const states = [...USPS_STATES];
  const floridaAt = states.findIndex((s) => s.code === "FL");
  states.splice(floridaAt, 0, { code: "DC", name: "District of Columbia" });
  return states;
})();

/** Paid-plan and graduate state dropdowns: live listing regions, including DC. */
export const SIGNUP_STATES = SAMPLE_STATES;

export function isSampleStateCode(code: string): boolean {
  return SAMPLE_STATES.some((s) => s.code === code);
}

export function getPickerState(code: string): PickerState | undefined {
  return STATES_FILE.states.find((s) => s.code === code);
}

export function isStateEnabled(code: string): boolean {
  return getPickerState(code)?.enabled === true;
}

export function stateName(code: string): string {
  return (
    getPickerState(code)?.name ??
    SAMPLE_STATES.find((s) => s.code === code)?.name ??
    USPS_STATES.find((s) => s.code === code)?.name ??
    code
  );
}

export function defaultStateCode(): string {
  const enabled = STATES_FILE.states.find((s) => s.enabled);
  return enabled?.code ?? "FL";
}

export function countiesForState(code: string): PickerCounty[] {
  return getPickerState(code)?.counties ?? [];
}

export function regionsForState(code: string): PickerRegion[] {
  return getPickerState(code)?.regions ?? [];
}

export function getCounty(code: string, slug: string): PickerCounty | undefined {
  return countiesForState(code).find((c) => c.slug === slug);
}

export function getRegion(code: string, id: string): PickerRegion | undefined {
  return regionsForState(code).find((r) => r.id === id);
}

/** Display-only short region name for the signup picker (Andrew 2:12 AM ET Nov 18).
 *  Drops "Regional Planning Council" / "Regional Council"; ids and stored data unchanged. */
export function shortRegionName(name: string): string {
  return name.replace(/\s+Regional(?: Planning)? Council$/, "").trim() || name;
}

/** County names for a picker region, in the region's order. */
export function regionCountyNames(code: string, region: PickerRegion): string[] {
  const all = countiesForState(code);
  return region.counties.map((slug) => all.find((c) => c.slug === slug)?.name ?? slug);
}
