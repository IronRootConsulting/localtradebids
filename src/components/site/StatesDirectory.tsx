import { Link } from "@tanstack/react-router";
import { STATES } from "@/data/ltb";
import { getPageSample, stateHomePageKey } from "@/data/helpers";
import { countiesForStateSlug, liveListingStates } from "@/data/listingStates";
import { PageIntro } from "@/components/site/ui";

export function StatesDirectoryPage() {
  const live = liveListingStates();
  const upcoming = STATES.filter((s) => !s.live);

  return (
    <>
      <PageIntro title="Browse bids by state">
        Open a live state to see counties, trades, and current public bids.
      </PageIntro>

      <section aria-labelledby="live-states">
        <h2 id="live-states" className="text-xl font-bold text-brand">
          Live now
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {live.map((state) => {
            const openCount = getPageSample(stateHomePageKey(state.slug)).openCount;
            const countyCount = countiesForStateSlug(state.slug).length;
            const bidLabel = openCount === 1 ? "open bid" : "open bids";
            const countyLabel = countyCount === 1 ? "county" : "counties";
            return (
              <li key={state.slug}>
                <Link
                  to="/$state/"
                  params={{ state: state.slug }}
                  className="card flex min-h-16 flex-col justify-center gap-1 p-5 hover:border-primary"
                >
                  <span className="text-lg font-semibold text-brand">{state.name}</span>
                  <span className="text-sm text-slate">
                    {openCount} {bidLabel} · {countyCount} {countyLabel}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {upcoming.length > 0 ? (
        <section className="mt-12" aria-labelledby="upcoming-states">
          <h2 id="upcoming-states" className="text-xl font-bold text-brand">
            Coming soon
          </h2>
          <p className="mt-2 text-slate">
            These states are not live yet.{" "}
            <Link to="/coming-soon/" className="link">
              Join the waitlist
            </Link>{" "}
            and we will email you when yours opens.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-slate">
            {upcoming.map((state) => (
              <li key={state.slug}>{state.name}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
