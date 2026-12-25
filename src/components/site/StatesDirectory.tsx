import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { STATE_SUMMARIES, STATES } from "@/data/ltb";
import { countiesForStateSlug, liveListingStates } from "@/data/listingStates";
import { jurisdictionUnitLabel } from "@/lib/countyName";
import { PageIntro } from "@/components/site/ui";

export function StatesDirectoryPage() {
  const live = liveListingStates();
  const upcoming = STATES.filter((s) => !s.live);
  const [query, setQuery] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);

  const filteredLive = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return live.filter((state) => {
      const openCount = STATE_SUMMARIES[state.slug]?.openBids ?? 0;
      if (activeOnly && openCount <= 0) return false;
      if (!needle) return true;
      if (needle.length <= 2) {
        return state.code.toLowerCase() === needle || state.name.toLowerCase().startsWith(needle);
      }
      return (
        state.name.toLowerCase().includes(needle) ||
        state.slug.includes(needle) ||
        state.slug.replace(/-/g, " ").includes(needle)
      );
    });
  }, [activeOnly, live, query]);

  return (
    <>
      <PageIntro title="Browse bids by state">
        Open a live state to see counties, trades, and current public bids.
      </PageIntro>

      <section aria-labelledby="live-states">
        <h2 id="live-states" className="text-xl font-bold text-brand">
          Live now
        </h2>
        <div className="mt-4 grid gap-3">
          <label className="grid gap-1 text-sm font-medium text-ink">
            Find a state
            <input
              className="field"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="State name or abbreviation"
              autoComplete="off"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={activeOnly}
              onChange={(e) => setActiveOnly(e.target.checked)}
            />
            Only states with open bids
          </label>
        </div>
        {filteredLive.length === 0 ? (
          <p className="mt-4 text-slate">No live states match that filter.</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {filteredLive.map((state) => {
              const openCount = STATE_SUMMARIES[state.slug]?.openBids ?? 0;
              const countyCount = countiesForStateSlug(state.slug).length;
              const bidLabel = openCount === 1 ? "open bid" : "open bids";
              const unitLabel = jurisdictionUnitLabel(state.slug, countyCount);
              return (
                <li key={state.slug}>
                  <Link
                    to="/$state/"
                    params={{ state: state.slug }}
                    className="card flex min-h-16 flex-col justify-center gap-1 p-5 hover:border-primary"
                  >
                    <span className="text-lg font-semibold text-brand">{state.name}</span>
                    <span className="text-sm text-slate">
                      {openCount} {bidLabel} · {countyCount} {unitLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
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
