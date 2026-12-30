import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SITE } from "@/config/site";
import { PLAN_COPY } from "@/config/planCopy";
import { takePaidSummary, type PaidSummary } from "@/lib/paidSummary";

type Search = {
  from?: string;
  list?: string;
  email?: string;
  state?: string;
  plan?: string;
  price?: string;
  session_id?: string;
};

export const Route = createFileRoute("/thank-you")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const str = (k: string) => (typeof s[k] === "string" ? s[k] : undefined);
    const out: Search = {};
    const from = str("from");
    const list = str("list");
    const email = str("email");
    const state = str("state");
    const plan = str("plan");
    const price = str("price");
    const sessionId = str("session_id");
    if (from) out.from = from;
    if (list) out.list = list;
    if (email) out.email = email;
    if (state) out.state = state;
    if (plan) out.plan = plan;
    if (price) out.price = price;
    if (sessionId) out.session_id = sessionId;
    return out;
  },
  head: () =>
    pageHead({
      title: "Thanks | LocalTradeBids",
      description: "Thanks for signing up with LocalTradeBids.",
      path: "/thank-you",
      noindex: true,
    }),
  component: Page,
});

function ManageBillingButton() {
  if (SITE.billingPortalUrl) {
    return (
      <a
        href={SITE.billingPortalUrl}
        className="btn-primary"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
      >
        {PLAN_COPY.paidThankYou.manageButton}
      </a>
    );
  }
  return (
    <Link to="/manage/" className="btn-primary">
      {PLAN_COPY.paidThankYou.manageButton}
    </Link>
  );
}

function PaidThankYou() {
  const copy = PLAN_COPY.paidThankYou;
  const [summary, setSummary] = useState<PaidSummary | null>(null);

  useEffect(() => {
    setSummary(takePaidSummary());
    document.title = copy.metaTitle;
  }, [copy.metaTitle]);

  const planText =
    summary?.planName && summary.price
      ? `${summary.planName}, $${summary.price}/mo`
      : copy.planFallback;
  const areaText = summary?.area || copy.areaFallback;
  const tradesText = summary?.trades || copy.tradesFallback;
  const emailText = summary?.email || copy.emailFallback;

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-brand">{copy.headline}</h1>
      <p className="mt-4 text-slate">{copy.intro}</p>

      <h2 className="mt-8 text-xl font-bold text-brand">{copy.boughtHeading}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
        <li>
          <strong>{copy.planLabel}</strong> {planText}
        </li>
        <li>
          <strong>{copy.areaLabel}</strong> {areaText}
        </li>
        <li>
          <strong>{copy.tradesLabel}</strong> {tradesText}
        </li>
        <li>
          <strong>{copy.billingLabel}</strong> {copy.billingBeforeEmail}
          {emailText}
          {copy.billingAfterEmail}
        </li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-brand">{copy.digestHeading}</h2>
      <p className="mt-3 text-slate">{copy.digestBody}</p>
      <p className="mt-3 text-slate">
        {copy.tipBeforeEmail}
        {SITE.digestTipEmail}
        {copy.tipAfterEmail}
      </p>

      <h2 className="mt-8 text-xl font-bold text-brand">{copy.manageHeading}</h2>
      <p className="mt-3 text-slate">{copy.manageBody}</p>
      <p className="mt-4">
        <ManageBillingButton />
      </p>

      <h2 className="mt-8 text-xl font-bold text-brand">{copy.questionsHeading}</h2>
      <p className="mt-3 text-slate">
        {copy.questionsBeforeEmail}
        <a className="link" href={`mailto:${SITE.contactEmail}`}>
          {SITE.contactEmail}
        </a>
        {copy.questionsAfterEmail}
      </p>
      <p className="mt-6">
        <Link to="/" className="link">
          {copy.backLink}
        </Link>
      </p>
    </>
  );
}

export function ThankYouView({
  search,
}: {
  search: Search;
}) {
  const paid = search.from === "paid";
  const waitlist = search.list === "state" || search.from === "state";
  const email = search.email ?? "{email}";
  const state = search.state ?? "{State}";

  return (
    <div className="mx-auto max-w-2xl">
      {paid ? (
        <PaidThankYou />
      ) : waitlist ? (
        <>
          <h1 className="text-3xl font-bold tracking-tight text-brand">You're on the list</h1>
          <p className="mt-4 text-slate">
            We'll email {email} when LocalTradeBids opens in {state}.
          </p>
          <p className="mt-6">
            <Link to="/" className="btn-primary">Back to home</Link>
          </p>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold tracking-tight text-brand">
            You're signed up for the weekly sample
          </h1>
          <p className="mt-4 text-slate">
            Your first sample arrives Monday, around 7:30 AM ET, at {email}, with up to
            10 of the newest open bids statewide. Add bids@localtradebids.com to your
            contacts so it doesn't land in spam.
          </p>
          <p className="mt-6">
            <Link to="/pricing/" className="btn-primary">See plans</Link>
          </p>
        </>
      )}
      {paid ? null : (
        <p className="mt-8 text-slate">Questions? Email support@localtradebids.com.</p>
      )}
    </div>
  );
}

function Page() {
  return <ThankYouView search={Route.useSearch()} />;
}
