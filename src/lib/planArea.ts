import {
  MAX_MULTI_COUNTIES,
  MAX_MULTI_STATES,
  type PlanKey,
} from "@/config/planCopy";

export function splitList(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(",")) {
    const value = part.trim();
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}

export function joinList(values: string[]): string {
  return values.join(",");
}

export function toggleCapped(current: string[], value: string, max: number): string[] {
  if (current.includes(value)) return current.filter((item) => item !== value);
  if (current.length >= max) return current;
  return [...current, value];
}

export function encodePlanArea(input: {
  plan: PlanKey;
  state: string;
  county: string;
  counties: string[];
  states: string[];
}): { state: string; area: string } {
  if (input.plan === "local") {
    return { state: input.state, area: input.county };
  }
  if (input.plan === "multi-county") {
    return { state: input.state, area: joinList(input.counties.slice(0, MAX_MULTI_COUNTIES)) };
  }
  if (input.plan === "multi-state") {
    const states = input.states.slice(0, MAX_MULTI_STATES);
    return { state: states[0] ?? "", area: joinList(states) };
  }
  return { state: input.state, area: "" };
}

export function localAreaIsValid(state: string, county: string): boolean {
  return Boolean(state && county);
}

export function multiCountyAreaIsValid(state: string, counties: string[]): boolean {
  return Boolean(state) && counties.length >= 1 && counties.length <= MAX_MULTI_COUNTIES;
}

export function statewideAreaIsValid(state: string): boolean {
  return Boolean(state);
}

export function multiStateAreaIsValid(states: string[]): boolean {
  return states.length >= 1 && states.length <= MAX_MULTI_STATES;
}
