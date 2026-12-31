import { Link, notFound } from "@tanstack/react-router";
import { FLORIDA_COUNTIES, PUBLIC_PAGES_AS_OF, TRADES, type County, type State, type Trade } from "@/data/ltb";
import {
  countyPageKey,
  countyTradePageKey,
  formatUpdated,
  getCounty,
  getPageSample,
  getTrade,
  nearbyCounties,
  tradePageKey,
  tradesWithBidsIn,
  type PageSample,
} from "@/data/helpers";
import {
  FEATURED_COUNTY_BORDERS,
  FEATURED_TRADE_LINK_ORDER,
  featuredCountyMeta,
  featuredCountyTitle,
  featuredGcHeading,
  featuredIntro,
  featuredSampleHeading,
  featuredSampleLine,
  featuredSiteworkHeading,
  isFeaturedFloridaCounty,
} from "@/data/floridaCountySeo";
import {
  countiesForStateSlug,
  countyPath,
  countyTradePath,
  getListingState,
  isLiveListingState,
  liveListingStates,
  statePath,
  stateTradePath,
} from "@/data/listingStates";
import { isSampleTradePickerOn } from "@/config/site";
import { formatCountyName, jurisdictionSearchNoun, jurisdictionSectionHeading } from "@/lib/countyName";
import { listingSignupSearch } from "@/lib/listingSignup";
import {
  breadcrumbLd,
  countyMeta,
  countyTitle,
  countyTradeMeta,
  countyTradeTitle,
  pageHead,
  statewideTradeMeta,
  statewideTradeTitle,
} from "@/lib/seo";
import {
  BidTable,
  Breadcrumbs,
  CountLine,
  EmailPanel,
  LISTINGS_CAPTION,
  MoreForSubscribers,
  NoOpenBids,
  PageIntro,
  SampleBand,
  SectionedBidTables,
  StatewideEmailPanel,
} from "@/components/site/ui";

export function requireLiveListingState(stateSlug: string): State {
  const state = getListingState(stateSlug);
  if (!state || !isLiveListingState(stateSlug)) throw notFound();
  return state;
}

function StateCrumb({ state }: { state: State }) {
  return (
    <Link to="/$state/" params={{ state: state.slug }} className="link">
      {state.name}
    </Link>
  );
}

export function OtherLiveStatesBar({ currentSlug }: { currentSlug: string }) {
  const others = liveListingStates().filter((s) => s.slug !== currentSlug);
  return (
    <nav
      aria-label="Browse other live states"
      className="mb-2 rounded-xl border border-border bg-card p-4 text-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <details className="min-w-0 flex-1">
          <summary className="cursor-pointer font-medium text-ink">
            Browse other live states ({others.length})
          </summary>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to="/$state/" params={{ state: s.slug }} className="link">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <Link to="/states/" className="link shrink-0">
          All states →
        </Link>
      </div>
    </nav>
  );
}

export function stateIndexHead(stateSlug: string) {
  const state = getListingState(stateSlug);
  if (!state || !isLiveListingState(stateSlug)) {
    return pageHead({ title: "Not found", description: "", path: "/", noindex: true });
  }
  const path = statePath(state.slug);
  return pageHead({
    title: `${state.name} Government Bids | LocalTradeBids`,
    description:
      `Public construction and property-services bids from government agencies in ${state.name}, listed by ${jurisdictionSearchNoun(state.slug)} and trade, with links to the official notice.`,
    path,
    jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: state.name, path }])],
  });
}

export function StateIndexPage({ stateSlug }: { stateSlug: string }) {
  const state = requireLiveListingState(stateSlug);
  const counties = countiesForStateSlug(state.slug);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", to: <Link to="/" className="link">Home</Link> },
          { name: state.name },
        ]}
      />
      <PageIntro title={`Government bids in ${state.name}`}>
        Browse by {state.slug === "louisiana" ? "parish" : state.slug === "alaska" ? "borough or census area" : "county"} or trade. Each listing links to the official notice.
      </PageIntro>
      <OtherLiveStatesBar currentSlug={state.slug} />
      <section className="mt-8" aria-labelledby="trades">
        <h2 id="trades" className="text-xl font-bold text-brand">By trade</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {TRADES.map((t) => (
            <li key={t.slug}>
              <Link
                to="/$state/trade/$trade/"
                params={{ state: state.slug, trade: t.slug }}
                className="link"
              >
                {t.name} bids across {state.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10" aria-labelledby="counties">
        <h2 id="counties" className="text-xl font-bold text-brand">{jurisdictionSectionHeading(state.slug)}</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {counties.map((c) => (
            <li key={c.slug}>
              <Link
                to="/$state/$county/"
                params={{ state: state.slug, county: c.slug }}
                className="link"
              >
                {formatCountyName(c.name)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-8">
        <Link
          to="/signup/"
          search={listingSignupSearch({ state: state.slug })}
          reloadDocument
          className="btn-primary"
        >
          Get bid alerts
        </Link>
      </p>
      <SampleBand defaultState={state.code} />
    </>
  );
}

export function loadCountyPage(stateSlug: string, countySlug: string) {
  const state = requireLiveListingState(stateSlug);
  const county = getCounty(countySlug, state.slug);
  if (!county) throw notFound();
  const sample = getPageSample(countyPageKey(county.slug, state.slug), state.slug);
  return { state, county, sample };
}

export function countyPageHead(
  loaderData: ReturnType<typeof loadCountyPage> | undefined,
  stateSlug: string,
) {
  if (!loaderData) {
    return pageHead({ title: "Not found", description: "", path: statePath(stateSlug), noindex: true });
  }
  const { state, county, sample } = loaderData;
  const path = countyPath(state.slug, county.slug);
  const featured = isFeaturedFloridaCounty(state.slug, county.slug);
  return pageHead({
    title: featured
      ? featuredCountyTitle(county.name, county.slug, state.code)
      : countyTitle(county.name, state.code),
    description: featured
      ? featuredCountyMeta(county.name, county.slug, sample.statewideCount > 0, state.code)
      : countyMeta(county.name, sample.statewideCount > 0, state.code),
    path,
    noindex: sample.openCount === 0,
    jsonLd: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: state.name, path: statePath(state.slug) },
        { name: formatCountyName(county.name), path },
      ]),
    ],
  });
}

export function CountyIndexPage({
  state,
  county,
  sample,
}: {
  state: State;
  county: County;
  sample: PageSample;
}) {
  const updated = formatUpdated(PUBLIC_PAGES_AS_OF);
  const featured = isFeaturedFloridaCounty(state.slug, county.slug);
  const intro = featured ? featuredIntro(county.slug) : undefined;
  const tradeLinks = featured
    ? featuredCountyTradeLinks(county.slug, state.slug)
    : tradesWithBidsIn(county.slug, state.slug);
  const pickerOn = isSampleTradePickerOn();
  const sampleHeading = featured && pickerOn ? featuredSampleHeading(county.slug) : undefined;
  const sampleLead = featured && pickerOn ? featuredSampleLine(county.slug) : undefined;
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", to: <Link to="/" className="link">Home</Link> },
          { name: state.name, to: <StateCrumb state={state} /> },
          { name: formatCountyName(county.name) },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-brand">
        Government bids {sample.statewideCount > 0 ? "for" : "in"} {formatCountyName(county.name)}, {state.name}
      </h1>
      {intro ? (
        <p className="mt-3 max-w-3xl text-slate">{intro}</p>
      ) : (
        <p className="mt-3 max-w-3xl text-slate">
          {sample.statewideCount > 0
            ? `Public bid postings from agencies in ${formatCountyName(county.name)}, plus statewide bids, sorted by trade. Statewide bids are labeled.`
            : `Public bid postings from agencies in ${formatCountyName(county.name)}, sorted by trade.`}{" "}
          Each one links to the official notice.
        </p>
      )}
      <CountLine count={sample.openCount} updated={updated} statewide={sample.statewideCount} />
      <p className="mt-4 text-sm font-medium text-ink">Show bids for:</p>
      <ul className="mt-2 flex flex-wrap gap-3">
        <li><span className="font-semibold">All trades</span></li>
        {tradeLinks.map((t) => (
          <li key={t.slug}>
            <Link
              to="/$state/$county/$trade/"
              params={{ state: state.slug, county: county.slug, trade: t.slug }}
              className="link"
            >
              {(t.slug === "commercial-general-contracting" ? t.shortName : t.name) +
                " bids in " +
                formatCountyName(county.name)}
            </Link>
          </li>
        ))}
      </ul>
      {sample.openCount === 0 ? (
        <NoOpenBids countyName={county.name} />
      ) : (
        <div className="mt-6">
          <SectionedBidTables localRows={sample.localRows} statewideRows={sample.statewideRows} cols="county" />
          <MoreForSubscribers more={sample.moreCount} />
        </div>
      )}
      {featured ? (
        <FeaturedCountyTradeBlocks state={state} county={county} updated={updated} />
      ) : null}
      {featured ? (
        <>
          <SampleBand
            defaultState={state.code}
            defaultCounty={county.slug}
            {...(sampleHeading ? { heading: sampleHeading } : {})}
            {...(sampleLead ? { lead: sampleLead } : {})}
          />
          <EmailPanel
            countyName={county.name}
            signupSearch={listingSignupSearch({ state: state.slug, county: county.slug })}
          />
          <FeaturedCountyLinks state={state} county={county} />
        </>
      ) : (
        <>
          <EmailPanel
            countyName={county.name}
            signupSearch={listingSignupSearch({ state: state.slug, county: county.slug })}
          />
          <SampleBand defaultState={state.code} defaultCounty={county.slug} />
        </>
      )}
    </>
  );
}

function featuredCountyTradeLinks(countySlug: string, stateSlug: string): Trade[] {
  const trades = tradesWithBidsIn(countySlug, stateSlug);
  const priority = FEATURED_TRADE_LINK_ORDER.map((slug) => trades.find((t) => t.slug === slug)).filter(
    (t): t is Trade => Boolean(t),
  );
  const rest = trades.filter((t) => !FEATURED_TRADE_LINK_ORDER.includes(t.slug as (typeof FEATURED_TRADE_LINK_ORDER)[number]));
  return [...priority, ...rest];
}

function FeaturedCountyTradeBlocks({
  state,
  county,
  updated,
}: {
  state: State;
  county: County;
  updated: string;
}) {
  const blocks = [
    {
      slug: "sitework-heavy-civil",
      heading: featuredSiteworkHeading(county.slug),
    },
    {
      slug: "commercial-general-contracting",
      heading: featuredGcHeading(county.slug),
    },
  ] as const;
  return (
    <>
      {blocks.map((block) => {
        const trade = getTrade(block.slug);
        if (!trade) return null;
        const tradeSample = getPageSample(countyTradePageKey(county.slug, trade.slug, state.slug), state.slug);
        if (tradeSample.openCount === 0) return null;
        return (
          <section key={block.slug} className="mt-10" aria-labelledby={`featured-${block.slug}`}>
            <h2 id={`featured-${block.slug}`} className="text-xl font-bold text-brand">
              {block.heading}
            </h2>
            <CountLine
              count={tradeSample.openCount}
              updated={updated}
              qualifier={trade.lc}
              statewide={tradeSample.statewideCount}
            />
            <p className="mt-2">
              <Link
                to="/$state/$county/$trade/"
                params={{ state: state.slug, county: county.slug, trade: trade.slug }}
                className="link"
              >
                {(trade.slug === "commercial-general-contracting" ? trade.shortName : trade.name) +
                  " bids in " +
                  formatCountyName(county.name)}
              </Link>
            </p>
            {tradeSample.rows.length > 0 ? (
              <div className="mt-4">
                <SectionedBidTables
                  localRows={tradeSample.localRows}
                  statewideRows={tradeSample.statewideRows}
                  cols="trade"
                />
              </div>
            ) : null}
          </section>
        );
      })}
    </>
  );
}

function FeaturedCountyLinks({ state, county }: { state: State; county: County }) {
  const nearby = nearbyCountyPages(county.slug, state.slug);
  return (
    <section className="mt-10" aria-labelledby="featured-county-links">
      <h2 id="featured-county-links" className="text-xl font-bold text-brand">
        More bid pages
      </h2>
      <ul className="mt-3 grid gap-2">
        <li>
          <Link
            to="/$state/trade/$trade/"
            params={{ state: state.slug, trade: "sitework-heavy-civil" }}
            className="link"
          >
            Sitework & Heavy Civil bids across {state.name}
          </Link>
        </li>
        <li>
          <Link
            to="/$state/trade/$trade/"
            params={{ state: state.slug, trade: "commercial-general-contracting" }}
            className="link"
          >
            Commercial General Contracting bids across {state.name}
          </Link>
        </li>
        {nearby.map((c) => (
          <li key={c.slug}>
            <Link
              to="/$state/$county/"
              params={{ state: state.slug, county: c.slug }}
              className="link"
            >
              Government bids in {formatCountyName(c.name)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function nearbyCountyPages(countySlug: string, stateSlug: string): County[] {
  const seen = new Set<string>();
  const out: County[] = [];
  const add = (slug: string) => {
    if (!slug || slug === countySlug || seen.has(slug)) return;
    const found =
      getCounty(slug, stateSlug) ?? FLORIDA_COUNTIES.find((c) => c.slug === slug);
    if (!found) return;
    seen.add(slug);
    out.push(found);
  };
  for (const slug of FEATURED_COUNTY_BORDERS[countySlug] ?? []) add(slug);
  for (const c of nearbyCounties(countySlug, undefined, 4, stateSlug)) add(c.slug);
  return out;
}

export function loadStatewideTradePage(stateSlug: string, tradeSlug: string) {
  const state = requireLiveListingState(stateSlug);
  const trade = getTrade(tradeSlug);
  if (!trade) throw notFound();
  return { state, trade, sample: getPageSample(tradePageKey(trade.slug, state.slug), state.slug) };
}

export function statewideTradeHead(
  loaderData: ReturnType<typeof loadStatewideTradePage> | undefined,
  stateSlug: string,
) {
  if (!loaderData) {
    return pageHead({
      title: "Not found",
      description: "",
      path: statePath(stateSlug),
      noindex: true,
    });
  }
  const { state, trade, sample } = loaderData;
  const path = stateTradePath(state.slug, trade.slug);
  return pageHead({
    title: statewideTradeTitle(trade, state.name),
    description: statewideTradeMeta(trade, state.name),
    path,
    noindex: sample.openCount === 0,
    jsonLd: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: state.name, path: statePath(state.slug) },
        { name: trade.name, path },
      ]),
    ],
  });
}

export function StatewideTradeView({
  state,
  trade,
  sample,
}: {
  state: State;
  trade: Trade;
  sample: PageSample;
}) {
  const updated = formatUpdated(PUBLIC_PAGES_AS_OF);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", to: <Link to="/" className="link">Home</Link> },
          { name: state.name, to: <StateCrumb state={state} /> },
          { name: trade.name },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-brand">
        {trade.name} bids across {state.name}
      </h1>
      <p className="mt-3 max-w-3xl text-slate">
        Public {trade.lc} bids from government agencies in {state.name}, listed by county.
      </p>
      <p className="mt-2 text-slate">{trade.scope}</p>
      <CountLine count={sample.openCount} updated={updated} qualifier={trade.lc} />
      {sample.openCount > 0 ? (
        <div className="mt-6">
          <BidTable bids={sample.rows} cols="home" caption={LISTINGS_CAPTION} />
          <MoreForSubscribers more={sample.moreCount} />
        </div>
      ) : null}
      <StatewideEmailPanel
        tradeLc={trade.lc}
        stateName={state.name}
        signupSearch={listingSignupSearch({ state: state.slug, trade: trade.slug })}
      />
      <SampleBand defaultState={state.code} defaultTrade={trade.slug} />
    </>
  );
}

export function loadCountyTradePage(stateSlug: string, countySlug: string, tradeSlug: string) {
  const state = requireLiveListingState(stateSlug);
  const trade = getTrade(tradeSlug);
  if (!trade) throw notFound();
  const county = getCounty(countySlug, state.slug);
  if (!county) throw notFound();
  return {
    state,
    county,
    trade,
    sample: getPageSample(countyTradePageKey(county.slug, trade.slug, state.slug), state.slug),
  };
}

export function countyTradeHead(
  loaderData: ReturnType<typeof loadCountyTradePage> | undefined,
  stateSlug: string,
) {
  if (!loaderData) {
    return pageHead({ title: "Not found", description: "", path: statePath(stateSlug), noindex: true });
  }
  const { state, county, trade, sample } = loaderData;
  const path = countyTradePath(state.slug, county.slug, trade.slug);
  return pageHead({
    title: countyTradeTitle(trade, county.name, state.code),
    description: countyTradeMeta(trade, county.name, sample.statewideCount > 0, state.code),
    path,
    noindex: sample.openCount === 0,
    jsonLd: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: state.name, path: statePath(state.slug) },
        { name: formatCountyName(county.name), path: countyPath(state.slug, county.slug) },
        { name: trade.name, path },
      ]),
    ],
  });
}

export function CountyTradeView({
  state,
  county,
  trade,
  sample,
}: {
  state: State;
  county: County;
  trade: Trade;
  sample: PageSample;
}) {
  const updated = formatUpdated(PUBLIC_PAGES_AS_OF);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", to: <Link to="/" className="link">Home</Link> },
          { name: state.name, to: <StateCrumb state={state} /> },
          {
            name: formatCountyName(county.name),
            to: (
              <Link
                to="/$state/$county/"
                params={{ state: state.slug, county: county.slug }}
                className="link"
              >
                {formatCountyName(county.name)}
              </Link>
            ),
          },
          { name: trade.name },
        ]}
      />
      <h1 className="text-3xl font-bold tracking-tight text-brand">
        {trade.name} bids {sample.statewideCount > 0 ? "for" : "in"} {formatCountyName(county.name)}, {state.name}
      </h1>
      <p className="mt-3 max-w-3xl text-slate">
        {sample.statewideCount > 0
          ? `Public ${trade.lc} bids from government agencies in ${formatCountyName(county.name)}, plus statewide ${trade.lc} bids, labeled Statewide.`
          : `Public ${trade.lc} bids from government agencies in ${formatCountyName(county.name)}.`}{" "}
        We list the facts and link to the agency's notice.
      </p>
      <p className="mt-2 text-slate">{trade.scope}</p>
      <CountLine count={sample.openCount} updated={updated} qualifier={trade.lc} statewide={sample.statewideCount} />
      {sample.openCount === 0 ? (
        <NoOpenBids countyName={county.name} tradeName={trade.lc} />
      ) : (
        <div className="mt-6">
          <SectionedBidTables localRows={sample.localRows} statewideRows={sample.statewideRows} cols="trade" />
          <MoreForSubscribers more={sample.moreCount} />
        </div>
      )}
      <EmailPanel
        countyName={county.name}
        tradeLc={trade.lc}
        signupSearch={listingSignupSearch({
          state: state.slug,
          county: county.slug,
          trade: trade.slug,
        })}
      />
      <NearbyTradeLinks stateSlug={state.slug} countySlug={county.slug} trade={trade} />
      <SampleBand defaultState={state.code} defaultCounty={county.slug} defaultTrade={trade.slug} />
    </>
  );
}

function NearbyTradeLinks({
  stateSlug,
  countySlug,
  trade,
}: {
  stateSlug: string;
  countySlug: string;
  trade: Trade;
}) {
  const nearby = nearbyCounties(countySlug, trade.slug, 4, stateSlug);
  if (nearby.length === 0) return null;
  return (
    <p className="mt-6 text-slate">
      {trade.name} bids in{" "}
      {nearby.map((c, i) => (
        <span key={c.slug}>
          {i > 0 ? ", " : ""}
          <Link
            to="/$state/$county/$trade/"
            params={{ state: stateSlug, county: c.slug, trade: trade.slug }}
            className="link"
          >
            {formatCountyName(c.name)}
          </Link>
        </span>
      ))}
    </p>
  );
}
