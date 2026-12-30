import { planByKey, type PlanKey } from "@/config/planCopy";
import { TRADES } from "@/data/ltb";
import { stateName } from "@/data/states";
import { formatCountyName } from "@/lib/countyName";
import { formatNameList, signupCountiesForState } from "@/lib/listingSignup";

export const PAID_SUMMARY_KEY = "ltb_paid_summary";

export type PaidSummary = {
  planName: string;
  price: number;
  area: string;
  trades: string;
  email: string;
};

function countyLabel(state: string, slug: string): string {
  const hit = signupCountiesForState(state).find((c) => c.slug === slug);
  return formatCountyName(hit?.name ?? slug);
}

export function areaLabelForSummary(input: {
  plan: PlanKey;
  state: string;
  county: string;
  counties: string[];
  states: string[];
}): string {
  if (input.plan === "local") {
    return `${countyLabel(input.state, input.county)}, ${input.state} (plus bordering counties)`;
  }
  if (input.plan === "multi-county") {
    const names = input.counties.map((slug) => countyLabel(input.state, slug));
    return `${formatNameList(names)}, ${input.state}`;
  }
  if (input.plan === "multi-state") {
    return formatNameList(input.states.map((code) => stateName(code)));
  }
  return stateName(input.state);
}

export function tradesLabelForSummary(slugs: string[]): string {
  const all = TRADES.map((t) => t.slug);
  if (all.length > 0 && all.every((slug) => slugs.includes(slug))) {
    return "All eight trades";
  }
  const names = slugs
    .map((slug) => TRADES.find((t) => t.slug === slug)?.name)
    .filter((name): name is string => Boolean(name));
  return formatNameList(names);
}

export function buildPaidSummary(input: {
  plan: PlanKey;
  state: string;
  county: string;
  counties: string[];
  states: string[];
  trades: string[];
  email: string;
}): PaidSummary {
  const plan = planByKey(input.plan);
  return {
    planName: plan.name,
    price: plan.price,
    area: areaLabelForSummary(input),
    trades: tradesLabelForSummary(input.trades),
    email: input.email,
  };
}

export function savePaidSummary(summary: PaidSummary): void {
  if (typeof sessionStorage === "undefined") return;
  sessionStorage.setItem(PAID_SUMMARY_KEY, JSON.stringify(summary));
}

function isPaidSummary(value: unknown): value is PaidSummary {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row["planName"] === "string" &&
    typeof row["price"] === "number" &&
    Number.isFinite(row["price"]) &&
    typeof row["area"] === "string" &&
    typeof row["trades"] === "string" &&
    typeof row["email"] === "string"
  );
}

/** Read the summary once, then delete the key. Missing or malformed data returns null. */
export function takePaidSummary(): PaidSummary | null {
  if (typeof sessionStorage === "undefined") return null;
  const raw = sessionStorage.getItem(PAID_SUMMARY_KEY);
  sessionStorage.removeItem(PAID_SUMMARY_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isPaidSummary(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
