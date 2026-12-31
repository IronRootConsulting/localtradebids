/** All user-facing strings for the on-site plan preferences step.
 *  Plan names and coverage lines come from planCopy.ts (Ignatius v1).
 */
export type SignupCopyVars = {
  stateName?: string;
  price?: number;
};

export const SIGNUP_COPY = {
  heading: "Set up your bid alerts",
  intro:
    "Tell us who you are, then pick your coverage and your trades.",
  stateLabel: "State",
  stateHelper: "{stateName} only at launch.",
  countyLabel: "Home county",
  countyPlaceholder: "Choose a county",
  localBorderNote: "Plus bordering counties.",
  localNeighborsLead: "Includes bordering counties:",
  multiStateBorderHint:
    "States that do not connect to your current picks are unavailable.",
  countiesLabel: "Counties",
  countiesHelper: "Pick 1 to 5 counties in this state.",
  statesLabel: "Neighboring states",
  statesHelper: "Pick 1 to 3 neighboring states.",
  statewideNote: "Your plan covers all of {stateName}, so there's no area to pick.",
  tradesLabel: "Trades",
  tradesHelper: "Pick all that apply.",
  tradesSelectAll: "Select all eight trades",
  weeklyOnlyLine: "Weekly (Mondays, around 7:30 AM ET)",
  errorState: "Choose a state to continue.",
  errorCounty: "Choose a county to continue.",
  errorCounties: "Choose 1 to 5 counties to continue.",
  errorCountiesMax: "You can pick up to 5 counties.",
  errorStates: "Choose 1 to 3 neighboring states to continue.",
  errorStatesMax: "You can pick up to 3 neighboring states.",
  errorTrades: "Pick at least one trade to continue.",
  errorCoverage: "Choose your coverage to continue.",
  checkoutError:
    "We couldn't start checkout right now. Please try again in a few minutes or contact us.",
  checkoutErrorBadRequest: "Please check your area picks and try again.",
  checkoutErrorMultiState:
    "Please check your area picks. Multi-State plans need states that border each other.",
  submit: "Continue to checkout",
  smallPrint:
    "You'll pay on a checkout page hosted by Stripe.",
  changePlan: "Change plan",
  coverageLabel: "Coverage",
  coverageHelper: "This sets your plan and monthly price.",
  coverageStatewide: "Statewide, all counties in one state, ${price}/mo",
  coverageMultiState: "Multi-State, up to 3 neighboring states, ${price}/mo",
  coverageMultiCounty: "Multi-County, up to 5 counties in one state, ${price}/mo",
  coverageLocal: "Local Area, home county plus bordering counties, ${price}/mo",
  // Preview-only notices. Remove both in the same change that sets checkoutLive to true.
  previewCheckoutShort:
    "Preview only: test checkout. No charge, and no subscription starts.",
  previewCheckoutLong:
    "This is a preview. Checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details; use Stripe's test card instead. Paid plans aren't open yet.",
  detailsHeading: "Your details",
  nameLabel: "Name",
  namePlaceholder: "First and last name",
  businessLabel: "Business name",
  businessHelper: "The company you bid as.",
  emailLabel: "Email",
  emailHelper: "Your bid alerts go to this address. We'll fill it in for you at checkout.",
  errorName: "Enter your name to continue.",
  errorBusiness: "Enter your business name to continue.",
  errorEmail: "Enter a valid email address, like name@company.com.",
  promoLabel: "Promo code",
  promoHelper: "Optional. Promo codes work on monthly plans only.",
  promoPlaceholder: "",
  continueWithoutCode: "Continue without code",
  detailsNotice:
    "We use these details to set up your subscription and send your bid emails. If you don't finish checkout, we may send you one reminder, and we delete your details after 90 days. See our Privacy Policy.",
  detailsNoticeLink: "Privacy Policy",
  areaHeading: "Area",
} as const;

export function fillCopy(template: string, vars: SignupCopyVars = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key === "stateName" && vars.stateName !== undefined) return vars.stateName;
    if (key === "price" && vars.price !== undefined) return String(vars.price);
    return match;
  });
}
