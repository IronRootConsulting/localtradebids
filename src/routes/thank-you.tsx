import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { SITE } from "@/config/site";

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

// COPY-PLACEHOLDER
export const PAID_THANK_YOU =
  "You're subscribed. Your first digest arrives Monday morning. A receipt from Stripe is on its way to your email.";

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
        <>
          <h1 className="text-3xl font-bold tracking-tight text-brand">You're in</h1>
          <p className="mt-4 text-slate">{PAID_THANK_YOU}</p>
          <p className="mt-3">
            {SITE.billingPortalUrl ? (
              <a href={SITE.billingPortalUrl} className="link" rel="noopener noreferrer" referrerPolicy="no-referrer">
                Manage billing
              </a>
            ) : (
              <Link to="/manage/" className="link">Manage billing</Link>
            )}
          </p>
        </>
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
      <p className="mt-8 text-slate">Questions? Email support@localtradebids.com.</p>
    </div>
  );
}

function Page() {
  return <ThankYouView search={Route.useSearch()} />;
}
