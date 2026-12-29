import { SITE, type PlanKey } from "@/config/site";
import {
  PLANS,
  PLAN_COPY,
  planCtaLabel,
  type PlanDef,
} from "@/config/planCopy";
import { PreviewCheckoutNotice } from "@/components/site/PreviewCheckoutNotice";
import { withBase } from "@/lib/base";

export { PLANS };

// More rev3.2 doc 04 A1, per-plan (hidden while SITE.checkoutLive is false).
// sha256 3f24e628f5aa4220ec45adc499f4c6d6cceddbe3734d8966e6d4469ab1fd873d
// The two links are raw HTML, not router <Link>s, so the trailing slash is in the href.
// GitHub Pages 301s /terms to /terms/.
export function autorenewHtml(price: number): string {
  return (
    "<strong>$" +
    String(price) +
    " per month, billed monthly. Renews automatically every month at this " +
    "price until you cancel. We'll email you at least 30 days before any " +
    "price change.</strong> Cancel online anytime from " +
    "<strong>Manage billing</strong> at the bottom of any page. Cancellation " +
    "takes effect at the end of the month you've paid for, and you won't be " +
    "charged again. No refunds except billing errors, or a renewal you " +
    "dispute within 7 days of the charge. By subscribing you agree to our " +
    '<a class="link" href="' + withBase("terms/") + '">Terms of Service</a> and ' +
    '<a class="link" href="' + withBase("terms/#refund-policy") + '">Refund Policy</a>.'
  );
}

// Preview wording kept for the checkoutLive=false path. Updated to the four national plans.
export const STATE_A_PLANS_OPEN_SOON =
  "Local Area $29, Multi-County $49, Statewide $69 and Multi-State $89 per month, billed monthly. Plans renew automatically every month until you cancel. This site is a preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Please don't enter real card or bank details. Paid plans aren't open yet.";

// Delivery line, Ignatius go-live copy v2-final row 9 (S1/S2, approved v1.2). Home mini-cards + Pricing table.
export const DELIVERY_LINE =
  "Your email comes every Monday around 7:30 AM ET, or Tuesday when Monday is a federal " +
  "holiday, even when there's nothing new.";

export const STATE_A_BUTTON_HELPER =
  "Preview: checkout runs in Stripe's test mode, so nothing is charged and no subscription starts. Paid plans aren't open yet.";

// Andrew 9:35 PM ET Nov 17, 2026 (via Bernard, More's spec): plan cards and the
// hero Subscribe button carry only this short line; the full renewal block
// (autorenewHtml) sits on the signup step directly above Continue.
export const CARD_RENEWAL_LINE =
  "Renews monthly until you cancel. Cancel anytime online. Full terms on the next step.";

// More rev3.2 doc 04 A1 helper under each Subscribe button (State B).
export const STATE_B_BUTTON_HELPER =
  "You'll check out on a page hosted by Stripe.";

export function preferencesHref(key: PlanKey): string {
  return withBase(`signup/?plan=${encodeURIComponent(key)}`);
}

// Plan buttons always open the on-site preferences step, live or preview. The
// preferences step posts the picks and then sends the buyer to the plan's
// Payment Link with client_reference_id (live links when checkoutLive is true),
// so every paid signup has a matching row in the picks Sheet.
export function planHref(key: PlanKey): string {
  return preferencesHref(key);
}

export function planCta(plan: PlanDef): string {
  return planCtaLabel(plan);
}

export function PlanButton({ plan }: { plan: PlanDef }) {
  const href = planHref(plan.key);
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className="btn-primary plan-btn mt-6"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {planCta(plan)}
    </a>
  );
}

export function AutorenewDisclosure({ price }: { price: number }) {
  return (
    <div className="autorenew-box">
      <p dangerouslySetInnerHTML={{ __html: autorenewHtml(price) }} />
    </div>
  );
}

/** Payment Links collect terms consent on Stripe's page (More rev2 doc 04 A2). */
export function TermsCheckbox() {
  return null;
}

export function PricingCards() {
  return (
    <>
      {SITE.annualPricingEnabled ? (
        <p className="mb-4 text-slate">{PLAN_COPY.annualLine}</p>
      ) : null}
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => (
          <li key={p.key} className="card flex flex-col p-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-brand">{p.name}</h3>
              <p className="mt-2 text-xl font-bold text-ink">
                ${p.price}
                <span className="text-base font-medium text-slate"> / month</span>
              </p>
              {SITE.annualPricingEnabled ? (
                <p className="mt-1 text-sm text-slate">${p.annualPrice} / year</p>
              ) : null}
              <p className="mt-4 text-slate">{p.coverage}</p>
              <p className="mt-2 text-sm text-slate">{p.bestFor}</p>
              <p className="mt-2 text-sm text-slate">
                Email delivery: Weekly (Mondays). All eight trades.
              </p>
            </div>
            <PlanButton plan={p} />
            <PreviewCheckoutNotice variant="short" className="mt-3" />
            {SITE.checkoutLive ? (
              <>
                <p className="mt-3 text-slate">{CARD_RENEWAL_LINE}</p>
                <p className="mt-2 text-sm text-slate">{STATE_B_BUTTON_HELPER}</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate">{STATE_A_BUTTON_HELPER}</p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-slate">{PLAN_COPY.cardsFooter}</p>
      <p className="mt-3 text-slate">
        {PLAN_COPY.safeguardShort}{" "}
        <a className="link" href={withBase("terms/#quiet-area-offer")}>
          {PLAN_COPY.safeguardDetails}
        </a>
      </p>
      {SITE.annualPricingEnabled ? (
        <p className="mt-2 text-slate">{PLAN_COPY.safeguardAnnual}</p>
      ) : null}
    </>
  );
}

export function DeliveryNote() {
  return <p className="mt-4 text-slate">{DELIVERY_LINE}</p>;
}

export function PlansOpenSoonNote() {
  if (SITE.checkoutLive) return null;
  return <p className="mt-4 text-slate">{STATE_A_PLANS_OPEN_SOON}</p>;
}
