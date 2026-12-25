import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { pageHead } from "@/lib/seo";
import { STATES, type State } from "@/data/ltb";
import { liveListingStates } from "@/data/listingStates";
import { submitConsentLog } from "@/config/site";
import {
  MARKETING_OPT_IN_TEXT,
  MARKETING_OPT_IN_VERSION,
  MarketingOptIn,
  PageIntro,
  SampleConditions,
} from "@/components/site/ui";

const LIVE_STATES = liveListingStates();
const OTHER_STATES = STATES.filter((s) => !s.live);

export function comingSoonLiveLine(
  liveCount: number = LIVE_STATES.length,
  upcomingCount: number = OTHER_STATES.length,
): string {
  if (upcomingCount === 0) {
    return "All 50 states are now live.";
  }
  return `LocalTradeBids is live in ${liveCount} states today and expanding to all 50.`;
}

export const Route = createFileRoute("/coming-soon")({
  head: () =>
    pageHead({
      title:
        OTHER_STATES.length === 0
          ? "All States Live | LocalTradeBids"
          : "Other States Coming Soon | LocalTradeBids",
      description:
        OTHER_STATES.length === 0
          ? "LocalTradeBids is live in all 50 states. Browse public construction bid alerts by state."
          : `${comingSoonLiveLine()} Join the list to hear when public construction bid alerts open in your state.`,
      path: "/coming-soon",
    }),
  component: Page,
});

// Andrew 6:19 PM ET Nov 17, 2026: save the chosen state with each waitlist signup.
// The consent-log form has no state field, so the state rides on the logged page URL as ?state=XX.
export function pageUrlWithState(state: string, href?: string): string {
  const base = href ?? (typeof location !== "undefined" ? location.href : "");
  if (!base) return "";
  try {
    const u = new URL(base);
    u.searchParams.set("state", state);
    return u.toString();
  } catch {
    return base;
  }
}

export function ComingSoonView({
  liveStates = LIVE_STATES,
  upcomingStates = OTHER_STATES,
}: {
  liveStates?: State[];
  upcomingStates?: State[];
}) {
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [liveHit, setLiveHit] = useState("");
  const liveCount = liveStates.length;
  const upcomingCount = upcomingStates.length;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const state = (form.elements.namedItem("state") as HTMLSelectElement).value;
    setLiveHit("");
    setOk("");
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!state) {
      setError("Please choose a state.");
      return;
    }
    const live = liveStates.find((s) => s.code === state);
    if (live) {
      setError("");
      setLiveHit(live.slug);
      return;
    }
    const name = upcomingStates.find((s) => s.code === state)?.name ?? state;
    const box = form.elements.namedItem("marketing_opt_in") as HTMLInputElement | null;
    submitConsentLog({
      email,
      marketingChecked: box?.checked === true,
      checkboxText: MARKETING_OPT_IN_TEXT,
      textVersion: MARKETING_OPT_IN_VERSION,
      formName: "coming-soon-waitlist",
      pageUrl: pageUrlWithState(state),
      state,
    });
    setError("");
    setOk(`Thanks. You're on the list for ${name}.`);
  }

  return (
    <>
      <PageIntro title={upcomingCount === 0 ? "All 50 states are live" : "More states are on the way"}>
        {comingSoonLiveLine(liveCount, upcomingCount)}
        {upcomingCount > 0
          ? " Tell us where you work and we'll email you when your state opens."
          : " Browse current bids by state."}
      </PageIntro>
      <section className="mt-2" aria-labelledby="live-now">
        <h2 id="live-now" className="text-lg font-semibold text-ink">
          Live now
        </h2>
        <p className="mt-2 text-slate">
          Live in {liveCount} {liveCount === 1 ? "state" : "states"}.{" "}
          <Link to="/states/" className="link">
            See all states
          </Link>
          .
        </p>
      </section>
      {upcomingCount === 0 ? (
        <p className="mt-8 text-slate">
          All 50 states are now live.{" "}
          <Link to="/states/" className="link">
            Browse states
          </Link>
          .
        </p>
      ) : (
        <form className="card mt-8 grid max-w-xl gap-4 p-5" onSubmit={onSubmit} noValidate>
          <label className="grid gap-1 text-sm font-medium text-ink">
            Work email
            <input
              className="field"
              type="email"
              name="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </label>
          <label className="grid gap-1 text-sm font-medium text-ink">
            Your state
            <select className="field" name="state" required defaultValue="">
              <option value="" disabled>
                Select your state
              </option>
              {upcomingStates.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary w-fit">Add me to the list</button>
          <p className="text-sm text-slate">
            We'll email you when LocalTradeBids opens in your state, plus occasional
            updates about our launch. Unsubscribe anytime with the link in any email.
            See our <Link to="/privacy/" className="link">Privacy Policy</Link>.
          </p>
          <MarketingOptIn formId="coming-soon-waitlist" />
        </form>
      )}
      {error ? <p className="mt-3 text-sm text-ink">{error}</p> : null}
      {ok ? <p className="mt-3 text-sm text-ink">{ok}</p> : null}
      {liveHit ? (
        <div className="mt-3 text-sm text-ink">
          <p>
            Good news: we already cover{" "}
            {liveStates.find((s) => s.slug === liveHit)?.name ?? "that state"}.{" "}
            <Link to="/$state/" params={{ state: liveHit }} className="link">
              Browse {liveStates.find((s) => s.slug === liveHit)?.name ?? "bids"}
            </Link>
            {", "}
            <Link to="/pricing/" className="link">see plans</Link>
            {", or "}
            <Link to="/" hash="sample-band" className="link">get the free weekly sample</Link>.
          </p>
          <SampleConditions />
        </div>
      ) : null}
    </>
  );
}

function Page() {
  return <ComingSoonView />;
}
