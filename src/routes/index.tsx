import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PUBLIC_PAGES_AS_OF, STATES, TRADES } from "@/data/ltb";
import {
  countyPageKey,
  countyTradePageKey,
  formatUpdated,
  getPageSample,
  hasPublicPage,
  HOME_PAGE_KEY,
} from "@/data/helpers";
import { countiesForStateSlug, liveListingStates } from "@/data/listingStates";
import { indefiniteArticle, jurisdictionSearchNoun } from "@/lib/countyName";
import { pageHead } from "@/lib/seo";
import {
  DeliveryNote,
  PricingCards,
  PlansOpenSoonNote,
} from "@/components/site/PricingCards";
import { HomeHeroCta } from "@/components/site/HomeHeroCta";
import {
  BidTable,
  HomeEmailPanel,
  MoreForSubscribers,
  noOpenBidsText,
  SampleBand,
  SampleConditions,
} from "@/components/site/ui";
import { HowSteps } from "@/components/site/HowSteps";

// S1 (Ignatius weekly-only copy, Dec 8, 2026). Old: "One email, daily or weekly, your choice."
// Pending Thomas More's review of this line; to swap it, change only this one string.
export const HERO_EMAIL_LINE = "One email every week.";

export const Route = createFileRoute("/")({
  loader: () => ({ sample: getPageSample(HOME_PAGE_KEY) }),
  head: () =>
    pageHead({
      title: "LocalTradeBids | Government Bids for Your Trade, by Email",
      description:
        "Public construction and property-services bids from U.S. government agencies, matched to your trade and county and emailed to you weekly.",
      path: "/",
    }),
  component: Home,
});

function exampleCountyName(stateSlug: string): string {
  const counties = countiesForStateSlug(stateSlug);
  const preferred: Record<string, string> = {
    florida: "collier",
    georgia: "fulton",
    "south-carolina": "charleston",
    "north-carolina": "wake",
  };
  const hit = counties.find((c) => c.slug === preferred[stateSlug]) ?? counties[0];
  return hit?.name ?? "your county";
}

function matchStateQuery(query: string) {
  const lower = query.trim().toLowerCase().replace(/,/g, " ").replace(/\s+/g, " ");
  return STATES.find(
    (s) =>
      s.name.toLowerCase() === lower ||
      s.slug === lower.replace(/\s+/g, "-") ||
      s.code.toLowerCase() === lower,
  );
}

export function SearchCard() {
  const navigate = useNavigate();
  const liveStates = liveListingStates();
  const upcomingCount = STATES.filter((s) => !s.live).length;
  const [stateSlug, setStateSlug] = useState("");
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState("");
  const [message, setMessage] = useState("");
  const selectedState = liveStates.find((s) => s.slug === stateSlug);
  const counties = selectedState ? countiesForStateSlug(selectedState.slug) : [];

  function onStateChange(next: string) {
    setStateSlug(next);
    setQuery("");
    setMessage("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!selectedState) {
      const namedState = q ? matchStateQuery(q) : undefined;
      if (namedState?.live && liveStates.some((s) => s.slug === namedState.slug)) {
        setMessage("pick-live-state:" + namedState.slug);
        return;
      }
      setMessage("Pick a state first.");
      return;
    }
    if (!q) {
      setMessage("Type a county name to search.");
      return;
    }
    const lower = q.toLowerCase().replace(/\s+county$/, "");
    const county = counties.find(
      (c) => c.name.toLowerCase() === lower || c.slug === lower.replace(/\s+/g, "-"),
    );
    if (!county) {
      const namedState = matchStateQuery(q);
      if (namedState?.live && liveStates.some((s) => s.slug === namedState.slug)) {
        setMessage("pick-live-state:" + namedState.slug);
        return;
      }
      if (namedState || /,/.test(q) || /\b(county,\s*[a-z]{2}|in\s+[a-z]{2})\b/i.test(q)) {
        setMessage("out-of-state");
        return;
      }
      setMessage(`We couldn't find "${q}". Check the spelling or pick a county from the list.`);
      return;
    }
    setMessage("");
    const activeSlug = selectedState.slug;
    const key = trade
      ? countyTradePageKey(county.slug, trade, activeSlug)
      : countyPageKey(county.slug, activeSlug);
    if (!hasPublicPage(key, activeSlug)) {
      const tradeName = TRADES.find((t) => t.slug === trade)?.name;
      setMessage("no-bids:" + noOpenBidsText(county.name, tradeName));
      return;
    }
    if (trade) {
      return navigate({
        to: "/$state/$county/$trade/",
        params: { state: activeSlug, county: county.slug, trade },
      });
    }
    return navigate({ to: "/$state/$county/", params: { state: activeSlug, county: county.slug } });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card mt-8 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end"
      aria-label="Find bids near you"
    >
      <label className="grid gap-1 text-sm font-medium text-ink">
        State
        <select
          className="field"
          value={stateSlug}
          onChange={(e) => onStateChange(e.target.value)}
        >
          <option value="">Select a state</option>
          {liveStates.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium text-ink">
        Find bids near you
        <input
          className="field"
          list="county-list"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            selectedState
              ? `Type ${indefiniteArticle(selectedState.name)} ${selectedState.name} ${jurisdictionSearchNoun(selectedState.slug)}, e.g. ${exampleCountyName(selectedState.slug)}`
              : "Pick a state, then type a county"
          }
        />
        <datalist id="county-list">
          {counties.map((c) => (
            <option key={c.slug} value={c.name} />
          ))}
        </datalist>
      </label>
      <label className="grid gap-1 text-sm font-medium text-ink">
        Trade (optional)
        <select className="field" value={trade} onChange={(e) => setTrade(e.target.value)}>
          <option value="">All eight trades</option>
          {TRADES.map((t) => (
            <option key={t.slug} value={t.slug}>{t.name}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn-primary h-12">Search</button>
      <p className="sm:col-span-2 lg:col-span-4 text-sm text-slate">
        Live in {liveStates.length} {liveStates.length === 1 ? "state" : "states"} —{" "}
        <Link to="/states/" className="link">see all states</Link>
        {upcomingCount > 0 ? (
          <>
            .{" "}
            <Link to="/coming-soon/" className="link">Join the waitlist</Link>
            {" "}for states that are not live yet.
          </>
        ) : (
          "."
        )}
      </p>
      {message.startsWith("pick-live-state:") ? (
        <p className="sm:col-span-2 lg:col-span-4 text-sm text-ink">
          {liveStates.find((s) => s.slug === message.slice("pick-live-state:".length))?.name} is live.
          Choose it in the State menu, then search for a county.
        </p>
      ) : message === "out-of-state" ? (
        <p className="sm:col-span-2 lg:col-span-4 text-sm text-ink">
          We currently list bids in {liveStates.length} {liveStates.length === 1 ? "state" : "states"}.{" "}
          <Link to="/states/" className="link">See all states</Link>
          {upcomingCount > 0 ? (
            <>
              {", or "}
              <Link to="/coming-soon/" className="link">join the waitlist</Link>
              {" "}and we'll tell you when your state opens.
            </>
          ) : (
            "."
          )}
        </p>
      ) : message.startsWith("no-bids:") ? (
        <div className="sm:col-span-2 lg:col-span-4 text-sm text-ink">
          <p>{message.slice("no-bids:".length)}</p>
          <p className="mt-1">
            <a href="#sample-band" className="link">Get the free weekly sample</a>
          </p>
          <SampleConditions />
        </div>
      ) : message ? (
        <p className="sm:col-span-2 lg:col-span-4 text-sm text-ink">{message}</p>
      ) : null}
    </form>
  );
}

function Home() {
  const { sample } = Route.useLoaderData();
  const updated = formatUpdated(PUBLIC_PAGES_AS_OF);
  return (
    <>
      <section className="py-6 sm:py-10">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-brand sm:text-5xl">
          Government bids for your trade, in your county.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          LocalTradeBids checks public bid postings from U.S. government agencies
          across our live states and sends you the ones that match your trade and coverage area.{" "}
          {HERO_EMAIL_LINE}
        </p>
        <div className="mt-6 flex flex-wrap items-start gap-4">
          <HomeHeroCta />
          <div>
            <a href="#sample-band" className="link">Get the free weekly sample</a>
            <SampleConditions />
          </div>
        </div>
        <div id="search">
          <SearchCard />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="how">
        <h2 id="how" className="text-2xl font-bold text-brand">How it works</h2>
        <HowSteps />
        <p className="mt-4">
          <Link to="/how-it-works/" className="link">More about how it works &rarr;</Link>
        </p>
      </section>

      <section className="mt-14" aria-labelledby="pricing">
        <h2 id="pricing" className="mb-4 text-2xl font-bold text-brand">Simple monthly plans</h2>
        <p className="mb-6 text-slate">
          Pay for the coverage you need: one county, a region (Florida only), or a full state.
        </p>
        <PricingCards />
        <PlansOpenSoonNote />
        <DeliveryNote />
        <p className="mt-6">
          <Link to="/pricing/" className="btn-primary">Compare plans</Link>
        </p>
      </section>

      <section className="mt-14" aria-labelledby="sample">
        <h2 id="sample" className="mb-4 text-2xl font-bold text-brand">A look at three recent bids</h2>
        <p className="mb-4 text-slate">
          Real public postings, shown as facts and a link. Open the agency's page
          for full documents and to bid.
        </p>
        {sample.shownCount > 0 ? (
          <BidTable
            bids={sample.rows}
            cols="home"
            caption={
              <>
                Sample bids as of {updated}. Listings summarize public agency
                notices and link to the source. LocalTradeBids is not affiliated
                with any agency. Bids may close or change, so always check the
                agency's official notice.
              </>
            }
          />
        ) : null}
        <MoreForSubscribers more={sample.moreCount} />
        <HomeEmailPanel />
      </section>

      <SampleBand />
    </>
  );
}
