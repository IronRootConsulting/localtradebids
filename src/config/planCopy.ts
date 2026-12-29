/**
 * Single copy/config module for plan names, prices, descriptions, and launch copy.
 * St. Ignatius pricing launch copy v1, Dec 29, 2026. Use the wording exactly.
 */
import { SITE } from "@/config/site";

export const PLAN_KEYS = ["local", "multi-county", "statewide", "multi-state"] as const;
export type PlanKey = (typeof PLAN_KEYS)[number];

export const MAX_MULTI_COUNTIES = 5;
export const MAX_MULTI_STATES = 3;

export type PlanDef = {
  key: PlanKey;
  name: string;
  price: number;
  annualPrice: number;
  coverage: string;
  bestFor: string;
  stripePriceId: string;
};

export const PLANS: PlanDef[] = [
  {
    key: "local",
    name: "Local Area",
    price: 29,
    annualPrice: 290,
    coverage: "Your home county plus the counties that border it.",
    bestFor: "Good for crews that work close to home.",
    stripePriceId: "price_1Us165Rz7lWavGOp6z51t3Ct",
  },
  {
    key: "multi-county",
    name: "Multi-County",
    price: 49,
    annualPrice: 490,
    coverage: "Up to 5 counties you pick, in one state.",
    bestFor: "For shops that bid across a few counties.",
    stripePriceId: "price_1Us166Rz7lWavGOphtwozf1M",
  },
  {
    key: "statewide",
    name: "Statewide",
    price: 69,
    annualPrice: 690,
    coverage: "All counties in one state.",
    bestFor: "For contractors who bid anywhere in their state.",
    stripePriceId: "price_1Us168Rz7lWavGOpo7tepcUn",
  },
  {
    key: "multi-state",
    name: "Multi-State",
    price: 89,
    annualPrice: 890,
    coverage: "Up to 3 neighboring states.",
    bestFor: "For firms that work across state lines.",
    stripePriceId: "price_1Us16ARz7lWavGOpg2ShBaHk",
  },
];

export function planByKey(key: PlanKey): PlanDef {
  const plan = PLANS.find((p) => p.key === key);
  if (!plan) throw new Error(`Missing plan ${key}`);
  return plan;
}

export function annualPriceFor(monthly: number): number {
  return monthly * 10;
}

/** Old ?plan=county / ?plan=region links map onto the new ids. */
export function mapPlanParam(value: string | null | undefined): PlanKey | "" {
  const v = (value ?? "").trim();
  if (v === "county") return "local";
  if (v === "region") return "multi-county";
  return PLAN_KEYS.includes(v as PlanKey) ? (v as PlanKey) : "";
}

export const PLAN_COPY = {
  heroHeadline: "Local public bids for your trade, in one Monday email.",
  heroSubhead:
    "We pull bids from public sources in 50 states, match them to your trade and your area, and send them every Monday morning. Start with a free weekly sample. No card needed.",
  heroSampleCta: "Get the free sample",
  heroPlansCta: "See plans",

  pricingHeading: "Pick your area. Every plan includes all eight trades.",
  pricingIntro:
    "Choose the area you bid in, from your home county and its neighbors up to three neighboring states. Every plan includes all eight trades and the same Monday email. Plans are billed monthly, and you can cancel anytime online.",
  liveCountLine:
    "{live_count} published listings in {area} right now. Counts change as agencies post and close bids.",
  nationalAreaLabel: "50 states",

  cardsFooter: "All eight trades included. Billed monthly. Cancel anytime online.",
  annualLine: "Save with annual: pay for 10 months, get 12.",

  safeguardShort:
    "If your paid area has no new bids matching your trades for 4 Mondays in a row, we'll email you an offer. Monthly plans can pause for up to 3 months. We'll email you a reminder 7 days before it ends, and your subscription then restarts on its own at your current price unless you cancel first.",
  safeguardDetails: "Details",
  safeguardDetailsHref: "/terms/#quiet-area-offer",
  safeguardAnnual:
    "Annual plans can't be paused. Instead, we'll offer to add one free month to the end of your paid year.",

  faq: [
    {
      q: "What plans do you offer?",
      a: "Four plans, all billed monthly: Local Area at $29/mo (your home county plus the counties that border it), Multi-County at $49/mo (up to 5 counties you pick, in one state), Statewide at $69/mo (all counties in one state), and Multi-State at $89/mo (up to 3 neighboring states). Every plan includes all eight trades.",
    },
    {
      q: "Where do you cover bids?",
      a: "We cover bids in 50 states. We list bids only from public sources we've cleared, so we can't promise listings for every county, agency or trade at any given time. Check the live count for your area before you subscribe, or start with the free weekly sample.",
    },
    {
      q: "What happened to the Region plan?",
      a: "Region covered Florida planning council areas only. Multi-County replaces it and works the same way in any of the 50 states: pick up to 5 counties in one state. If you need more than that, Statewide covers all counties in your state.",
    },
    {
      q: "What if my area goes quiet?",
      a: "If your paid area has no new bids matching your trades for 4 Mondays in a row, we'll email you an offer. Nothing changes unless you accept. On a monthly plan, we'll offer a pause first. If you'd rather not pause, you can ask for one free month instead. You can get one free month per subscriber in any 12 months. A pause means we stop charging you and stop sending your digests. It starts on your next billing date and lasts up to 3 months. We'll email you a reminder 7 days before it ends. Your subscription then restarts on its own at your current price, unless you cancel first. You can restart early or cancel anytime in Manage billing. This offer isn't a promise that any bids will be posted, and it isn't a refund.",
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel online in a few clicks in Manage billing. Your cancellation takes effect at the end of the month you've paid for, and you won't be charged again. Monthly payments are non-refundable, except as described in our Refund Policy.",
    },
    {
      q: "Can I change plans?",
      a: "Yes, anytime in Manage billing. Upgrades take effect right away, and you pay the prorated difference for the rest of the month. Downgrades take effect on your next billing date.",
    },
    {
      q: "Is there a free option?",
      a: "Yes. The free sample sends up to 10 of the newest bids from the state you pick. A week with no open bids there is skipped. No card needed.",
    },
  ],
  annualFaq: {
    q: "Do you offer annual billing?",
    a: "Yes. Pay for 10 months, get 12: Local Area $290/yr, Multi-County $490/yr, Statewide $690/yr, Multi-State $890/yr.",
  },

  howCoverageIntro: "Choose your coverage when you sign up:",
  howStepsArea:
    "Choose your home county and its neighbors, up to 5 counties, one state, or up to 3 neighboring states.",

  homePanelLine:
    "Get open bids for your trades and your area in one weekly email. Plans start at $29/mo.",
  countyEmailPlan: "Local Area plan $29/mo.",
  statewideEmailPlan:
    "Statewide plan $69/mo, or pick Local Area, Multi-County, or Multi-State.",

  paidThankYou: {
    metaTitle: "You're subscribed | LocalTradeBids",
    headline: "You're in. Your first Monday digest is on its way.",
    intro: "Thanks for subscribing to LocalTradeBids. Here's what you signed up for and what happens next.",
    boughtHeading: "What you bought",
    planLabel: "Plan:",
    areaLabel: "Area:",
    tradesLabel: "Trades:",
    billingLabel: "Billing:",
    planFallback: "your LocalTradeBids plan",
    areaFallback: "the area you picked at checkout",
    tradesFallback: "the trades you picked at checkout",
    emailFallback: "your email",
    billingBeforeEmail:
      "Monthly, renews automatically on the same day each month until you cancel. A receipt is on its way to ",
    billingAfterEmail: ".",
    digestHeading: "When your first digest arrives",
    digestBody:
      "Your first paid digest arrives next Monday at about 7:30 AM ET. Each digest lists new public bids matching your trades in your area. Some weeks bring more than others, depending on what agencies post.",
    tipBeforeEmail: "Tip: add ",
    tipAfterEmail: " to your contacts so the digest lands in your inbox, not spam.",
    manageHeading: "Manage your plan",
    manageBody:
      "You can change plans, update your card or cancel anytime online in Manage billing. If you cancel, your plan runs to the end of the month you've paid for, and you won't be charged again.",
    manageButton: "Manage billing",
    questionsHeading: "Questions?",
    questionsBeforeEmail: "Email us at ",
    questionsAfterEmail: ".",
    backLink: "Back to LocalTradeBids",
  },
} as const;

export function fillPublishedListingLine(liveCount: number, area: string): string {
  return PLAN_COPY.liveCountLine
    .replace("{live_count}", String(liveCount))
    .replace("{area}", area);
}

export function pricingFaqEntries(): { q: string; a: string }[] {
  const entries: { q: string; a: string }[] = PLAN_COPY.faq.map((item) => ({
    q: item.q,
    a: item.a,
  }));
  if (SITE.annualPricingEnabled) {
    entries.push({ q: PLAN_COPY.annualFaq.q, a: PLAN_COPY.annualFaq.a });
  }
  return entries;
}

export function planCtaLabel(plan: PlanDef, annual = false): string {
  if (annual && SITE.annualPricingEnabled) {
    return `Subscribe: ${plan.name}, $${plan.annualPrice}/year`;
  }
  return `Subscribe: ${plan.name}, $${plan.price}/month`;
}
