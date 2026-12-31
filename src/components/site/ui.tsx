import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { SITE, isSampleTradePickerOn, sampleFilters, submitConsentLog } from "@/config/site";
import { formatDue } from "@/data/helpers";
import { FLORIDA_COUNTIES, TRADES, type Bid } from "@/data/ltb";
import { isUnlistedLabel, locationBadge } from "@/data/locationLabels";
import { SAMPLE_STATES, isSampleStateCode } from "@/data/states";
import { formatCountyName } from "@/lib/countyName";
import { PLAN_COPY } from "@/config/planCopy";
import {
  encodeSampleCounty,
  encodeSampleTrades,
  isValidSampleTradesValue,
  readSamplePrefillFromLocation,
  resolveSamplePrefill,
  sampleCountyExists,
} from "@/lib/samplePrefill";
import { SAMPLE_TRADE_REQUIRED_MESSAGE, SampleTradeCountyFields } from "@/components/site/SamplePickers";

export const SAMPLE_CONDITIONS =
  "No card needed, and it never turns into a paid plan. " +
  "Sample emails also include information about our paid plans.";

export const LISTINGS_CAPTION =
  "Listings summarize public agency notices and link to the source. " +
  "LocalTradeBids is not affiliated with any agency. Always confirm details " +
  "on the agency's official notice.";

export const SAMPLE_CONSENT_OPT_IN =
  "By signing up, you agree to get the free weekly sample by email. " +
  "Unsubscribe anytime with the link in any email. See our Privacy Policy.";

export const SAMPLE_DETAILS =
  "Every Monday, around 7:30 AM ET: up to 10 of the newest open bids statewide, " +
  "across all eight trades. Only bids from sources we've cleared, and never " +
  "past-due bids. Free, with no purchase needed. Every sample email has an " +
  "unsubscribe link and our mailing address.";

/** Shown only when SITE.sampleTradePicker is on. Replaces the first SAMPLE_DETAILS sentence. */
export const SAMPLE_DETAILS_TRADE_PICKER =
  "Your free weekly sample lets you pick your trade, and you can choose a county if you'd like your sample to match that area. " +
  "Only bids from sources we've cleared, and never " +
  "past-due bids. Free, with no purchase needed. Every sample email has an " +
  "unsubscribe link and our mailing address.";

export function sampleDetailsText(): string {
  return isSampleTradePickerOn() ? SAMPLE_DETAILS_TRADE_PICKER : SAMPLE_DETAILS;
}

export const SAMPLE_SUCCESS =
  "You're signed up. Your first sample arrives Monday, around 7:30 AM ET.";

/** More rev2 marketing opt-in (claims review / v3). Unchecked, not required. */
export const MARKETING_OPT_IN_TEXT =
  "Also email me occasional news and plan updates from LocalTradeBids. " +
  "Optional. Unsubscribe anytime.";

export const MARKETING_OPT_IN_VERSION = "more-rev2-marketing-optin-v1";
export const MARKETING_OPT_IN_DEFAULT_CHECKED = false;

export function MarketingOptIn({ formId }: { formId: string }) {
  return (
    <label
      className="flex items-start gap-2 text-sm text-slate"
      data-marketing-opt-in="true"
      data-consent-text-version={MARKETING_OPT_IN_VERSION}
      data-form-id={formId}
    >
      <input
        type="checkbox"
        name="marketing_opt_in"
        className="mt-1 h-4 w-4"
        defaultChecked={MARKETING_OPT_IN_DEFAULT_CHECKED}
      />
      <span>{MARKETING_OPT_IN_TEXT}</span>
      <input type="hidden" name="marketing_text_version" value={MARKETING_OPT_IN_VERSION} />
      <input type="hidden" name="form_id" value={formId} />
    </label>
  );
}

export function TradeScopeList() {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-slate">
      {TRADES.map((tr) => (
        <li key={tr.slug}>
          <strong>{tr.name}:</strong> {tr.scope}
        </li>
      ))}
    </ul>
  );
}

export function Placeholder() {
  return <span className="tag-placeholder">[PLACEHOLDER]</span>;
}

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#0f2742" />
      <path d="M8 23V9h3v11h6v3zM15 9h10v3h-3.5v11h-3V12H15z" fill="#fff" />
    </svg>
  );
}

export function PlaceholderBox({ children }: { children: ReactNode }) {
  return <div className="placeholder-box">{children}</div>;
}

export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-lg text-slate">{children}</div>}
    </header>
  );
}

export function ExternalWaitlist({ className = "btn-outline" }: { className?: string }) {
  return (
    <a href={SITE.waitlistUrl} target="_blank" rel="noopener" className={className}>
      Join the waitlist
    </a>
  );
}

export function SampleConditions() {
  return <p className="mt-1 text-sm text-slate">{SAMPLE_CONDITIONS}</p>;
}

const LEGAL_DOC_CLASS = [
  "legal-doc max-w-3xl text-slate leading-7",
  "[&_h1]:mb-4 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-brand",
  "[&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-brand",
  "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink",
  "[&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:text-ink",
  "[&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6",
  "[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1",
  "[&_blockquote]:mt-4 [&_blockquote]:rounded-md [&_blockquote]:border-l-4",
  "[&_blockquote]:border-amber-400 [&_blockquote]:bg-amber-50 [&_blockquote]:p-4",
  "[&_blockquote]:text-ink [&_table]:mt-4 [&_table]:w-full [&_table]:border-collapse",
  "[&_table]:text-sm [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left",
  "[&_td]:border [&_td]:border-border [&_td]:p-2 [&_td]:align-top",
  "[&_hr]:my-8 [&_strong]:text-ink",
].join(" ");

function wrapLegalTables(html: string): string {
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (table) => `<div class="legal-table-wrap">${table}</div>`);
}

export function LegalDoc({ html, id }: { html: string; id?: string }) {
  return (
    <article
      id={id}
      className={LEGAL_DOC_CLASS}
      dangerouslySetInnerHTML={{ __html: wrapLegalTables(html) }}
    />
  );
}

export function DraftNotice() {
  return (
    <p className="mb-6 inline-block rounded-md border border-amber-300 bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-900">
      DRAFT &mdash; not final. Under review.
    </p>
  );
}

export type BidTableCols = "home" | "county" | "trade";

/**
 * County and county+trade pages: "In your area" first, then "Open statewide" (same order as the digests).
 * A section with no shown rows is left out. Statewide rows keep their Statewide label.
 */
export function SectionedBidTables({
  localRows,
  statewideRows,
  cols,
}: {
  localRows: Bid[];
  statewideRows: Bid[];
  cols: BidTableCols;
}) {
  return (
    <>
      {localRows.length > 0 ? (
        <section aria-labelledby="bids-local">
          <h2 id="bids-local" className="bid-section-heading">In your area</h2>
          <BidTable bids={localRows} cols={cols} caption={LISTINGS_CAPTION} />
        </section>
      ) : null}
      {statewideRows.length > 0 ? (
        <section aria-labelledby="bids-statewide" className={localRows.length > 0 ? "mt-6" : undefined}>
          <h2 id="bids-statewide" className="bid-section-heading">Open statewide</h2>
          <BidTable
            bids={statewideRows}
            cols={cols}
            caption={localRows.length > 0 ? undefined : LISTINGS_CAPTION}
          />
        </section>
      ) : null}
    </>
  );
}

export function BidTable({
  bids,
  cols,
  caption,
}: {
  bids: Array<Bid & { stateCode?: string }>;
  cols: BidTableCols;
  caption?: ReactNode;
}) {
  return (
    <div className="bid-table-wrap">
      <table className="bid-table">
        {caption ? <caption className="bid-caption">{caption}</caption> : null}
        <thead>
          <tr>
            <th scope="col">Agency</th>
            <th scope="col">Title</th>
            {cols === "home" ? (
              <th scope="col">{bids.some((b) => b.stateCode) ? "Location" : "County"}</th>
            ) : null}
            {cols === "county" ? <th scope="col">Trade</th> : null}
            <th scope="col">Due date</th>
            <th scope="col">Official notice</th>
          </tr>
        </thead>
        <tbody>
          {bids.map((b) => {
            const trade = TRADES.find((t) => t.slug === b.trade);
            return (
              <tr key={b.id}>
                <td className="bid-agency">{b.agency}</td>
                <td className="bid-title">
                  {b.title}
                  {cols !== "home" && locationBadge(b.county) ? (
                    <span className={isUnlistedLabel(b.county) ? "bid-statewide bid-unlisted" : "bid-statewide"}>
                      {locationBadge(b.county)}
                    </span>
                  ) : null}
                </td>
                {cols === "home" ? (
                  b.stateCode ? (
                    <td className="bid-field" data-label="Location">
                      {`${b.county}, ${b.stateCode}`}
                    </td>
                  ) : (
                    <td
                      className={isUnlistedLabel(b.county) ? "bid-field bid-unlisted-cell" : "bid-field"}
                      data-label="County"
                    >
                      {b.county}
                    </td>
                  )
                ) : null}
                {cols === "county" ? <td className="bid-field" data-label="Trade">{trade?.name ?? b.trade}</td> : null}
                <td className="bid-field" data-label="Due date">{b.dueDateISO ? formatDue(b.dueDateISO) : b.dueDate || "Not listed"}</td>
                <td className="bid-notice">
                  <a
                    href={b.sourceUrl}
                    target="_blank"
                    rel="noopener nofollow"
                    className="link bid-notice-link"
                  >
                    View official notice
                    <span className="sr-only">: {b.title}</span>
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function CountLine({
  count,
  updated,
  qualifier,
  statewide,
}: {
  count: number;
  updated: string;
  qualifier?: string;
  /** County and county+trade pages: Statewide bids included in count (Andrew 2:01 AM ET Nov 18). */
  statewide?: number;
}) {
  if (count <= 0 || !updated) return null;
  const sw = statewideIncludedText(statewide);
  return (
    <p className="mt-2 text-slate">
      {countLineText(count, updated, qualifier)}
      {sw ? ` ${sw}` : null}
    </p>
  );
}

/** Honest-count note: the open count above includes N Statewide bids. */
export function statewideIncludedText(statewide?: number): string {
  if (typeof statewide !== "number" || !(statewide > 0)) return "";
  return statewide === 1
    ? "This includes 1 statewide bid, labeled Statewide."
    : `This includes ${statewide} statewide bids, labeled Statewide.`;
}

/** Count line text; "bid" is singular when count is 1. */
export function countLineText(count: number, updated: string, qualifier?: string): string {
  const noun = count === 1 ? "bid" : "bids";
  return qualifier
    ? `${count} open ${qualifier} ${noun} as of ${updated}.`
    : `${count} open ${noun} listed as of ${updated}.`;
}

/** LTB copy v5.4: one more line on every page type, hidden when N is 0 or unknown. */
export const moreForSubscribersText = (more: number) => `+${more} more open bids for subscribers.`;

export function MoreForSubscribers({ more }: { more?: number | undefined }) {
  if (typeof more !== "number" || !(more > 0)) return null;
  return (
    <p className="mt-3 font-medium text-ink">
      {moreForSubscribersText(more)}{" "}
      <Link to="/pricing/" className="link">See plans</Link>
    </p>
  );
}

function sampleDefaultState(code?: string): string {
  return code && isSampleStateCode(code) ? code : "";
}

export function SampleBand({
  defaultState,
  defaultCounty,
  defaultTrade,
  heading,
  lead,
}: {
  defaultState?: string;
  defaultCounty?: string;
  defaultTrade?: string;
  heading?: string;
  lead?: string;
} = {}) {
  const pickerOn = isSampleTradePickerOn();
  const pageInput = {
    ...(defaultState ? { defaultState } : {}),
    ...(pickerOn && defaultCounty ? { defaultCounty } : {}),
    ...(pickerOn && defaultTrade ? { defaultTrade } : {}),
  };
  const pagePrefill =
    pickerOn && typeof window !== "undefined"
      ? readSamplePrefillFromLocation(pageInput)
      : resolveSamplePrefill(pageInput);
  const [status, setStatus] = useState<"idle" | "invalid" | "invalid-state" | "invalid-trade" | "ok">(
    "idle",
  );
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [selectedState, setSelectedState] = useState(() =>
    pickerOn ? pagePrefill.state : sampleDefaultState(defaultState),
  );
  const [selectedCounty, setSelectedCounty] = useState(() => (pickerOn ? pagePrefill.county : ""));
  const [selectedTrades, setSelectedTrades] = useState<string[]>(() =>
    pickerOn ? pagePrefill.trades : [],
  );
  const [allTrades, setAllTrades] = useState(() => (pickerOn ? pagePrefill.allTrades : false));
  const [pending, setPending] = useState(false);
  const sending = useRef(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pickerOn) {
      setSelectedState(sampleDefaultState(defaultState));
      return;
    }
    const next = readSamplePrefillFromLocation({
      ...(defaultState ? { defaultState } : {}),
      ...(defaultCounty ? { defaultCounty } : {}),
      ...(defaultTrade ? { defaultTrade } : {}),
    });
    setSelectedState(next.state || sampleDefaultState(defaultState));
    setSelectedCounty(next.county);
    setSelectedTrades(next.trades);
    setAllTrades(next.allTrades);
  }, [defaultState, defaultCounty, defaultTrade, pickerOn]);

  useEffect(() => {
    if (status === "ok") confirmRef.current?.focus();
  }, [status]);

  function changeState(nextState: string) {
    setSelectedState(nextState);
    if (pickerOn) setSelectedCounty("");
    if (status === "invalid-state") setStatus("idle");
  }

  function toggleTrade(slug: string) {
    setAllTrades(false);
    setSelectedTrades((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    if (status === "invalid-trade") setStatus("idle");
  }

  function toggleAllTrades() {
    setAllTrades((current) => {
      const next = !current;
      if (next) setSelectedTrades([]);
      return next;
    });
    if (status === "invalid-trade") setStatus("idle");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement | null)?.value ?? "";
    const state = (form.elements.namedItem("state") as HTMLSelectElement | null)?.value ?? "";
    if (!email.includes("@")) {
      setStatus("invalid");
      return;
    }
    if (!isSampleStateCode(state)) {
      setStatus("invalid-state");
      return;
    }
    if (pickerOn && !allTrades && selectedTrades.length === 0) {
      setStatus("invalid-trade");
      return;
    }
    const countyValue =
      pickerOn && selectedCounty && sampleCountyExists(state, selectedCounty) ? selectedCounty : "";
    const tradesValue = pickerOn ? encodeSampleTrades(selectedTrades, allTrades) : "";
    if (pickerOn && !isValidSampleTradesValue(tradesValue)) {
      setStatus("invalid-trade");
      return;
    }
    const box = form.elements.namedItem("marketing_opt_in") as HTMLInputElement | null;
    // Same no-cors POST as before. A resolved promise means the browser
    // finished the request and received an opaque response. It does not mean
    // the consent sheet stored the row. A rejection means the browser did not
    // finish the request. No approved sentence exists for that, so the form
    // stays and no new message is shown.
    const sent = submitConsentLog({
      email,
      marketingChecked: box?.checked === true,
      checkboxText: MARKETING_OPT_IN_TEXT,
      textVersion: MARKETING_OPT_IN_VERSION,
      formName: "sample-band",
      pageUrl: typeof location !== "undefined" ? location.href : "",
      // Flag off (Andrew Nov 18): county any, trades all. Flag on: chosen county
      // slug or any, and chosen trade slugs or all. Schema stays v2.
      ...sampleFilters(state, tradesValue, pickerOn ? encodeSampleCounty(countyValue) : ""),
    });
    if (!sent) return;
    sending.current = true;
    setStatus("idle");
    setPending(true);
    try {
      await sent;
      setSubmittedEmail(email);
      setStatus("ok");
    } catch {
      sending.current = false;
    } finally {
      setPending(false);
    }
  }

  const bandHeading = heading?.trim() || "See it before you pay";
  const bandLead =
    lead?.trim() ||
    "Get a free weekly sample of up to 10 of the newest bids in your state, by email. It's a sample, not the full digest. No card needed, and it never turns into a paid plan.";

  return (
    <section className="sample-band mt-14" aria-labelledby="sample-band">
      <h2 id="sample-band" className="text-2xl font-bold text-brand">{bandHeading}</h2>
      <p className="mt-2 text-slate">{bandLead}</p>
      <p className="mt-2 text-slate">{sampleDetailsText()}</p>
      <SampleConditions />
      {status === "ok" ? (
        <div
          ref={confirmRef}
          className="sample-confirm"
          role="status"
          tabIndex={-1}
          data-sample-confirm="true"
        >
          <p className="sample-confirm-next">{SAMPLE_SUCCESS}</p>
          <p className="sample-confirm-label">Work email</p>
          <p className="sample-confirm-email">{submittedEmail}</p>
        </div>
      ) : (
        <>
          <form className="mt-4 grid gap-3" onSubmit={onSubmit} noValidate aria-busy={pending}>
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
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="sample-state">
              State
              <select
                id="sample-state"
                className="field"
                name="state"
                autoComplete="address-level1"
                required
                value={selectedState}
                aria-invalid={status === "invalid-state" ? true : undefined}
                onChange={(e) => changeState(e.target.value)}
              >
                <option value="">Select your state</option>
                {SAMPLE_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            {pickerOn ? (
              <SampleTradeCountyFields
                state={selectedState}
                county={selectedCounty}
                trades={selectedTrades}
                allTrades={allTrades}
                tradeInvalid={status === "invalid-trade"}
                countySelectId="sample-county"
                onCountyChange={setSelectedCounty}
                onToggleTrade={toggleTrade}
                onToggleAllTrades={toggleAllTrades}
              />
            ) : null}
            <button type="submit" className="btn-primary justify-self-start" disabled={pending}>
              Send me the sample
            </button>
            <p className="text-sm text-slate">
              By signing up, you agree to get the free weekly sample by email.
              Unsubscribe anytime with the link in any email. See our{" "}
              <Link to="/privacy/" className="link">Privacy Policy</Link>.
            </p>
            <MarketingOptIn formId="sample-band" />
          </form>
          {status === "invalid" ? (
            <p className="mt-2 text-sm text-ink" role="alert">Please enter a valid email address.</p>
          ) : null}
          {status === "invalid-state" ? (
            <p className="mt-2 text-sm text-ink" role="alert">Please select your state.</p>
          ) : null}
          {status === "invalid-trade" ? (
            <p className="mt-2 text-sm text-ink" role="alert">{SAMPLE_TRADE_REQUIRED_MESSAGE}</p>
          ) : null}
        </>
      )}
    </section>
  );
}


export function EmailPanel({
  tradeLc,
  countyName,
  signupSearch,
}: {
  tradeLc?: string;
  countyName: string;
  signupSearch?: { state: string; county?: string; trade?: string };
}) {
  return (
    <section className="card mt-8 p-6" aria-labelledby="email-panel">
      <h2 id="email-panel" className="text-xl font-bold text-brand">Get these by email</h2>
      <p className="mt-2 text-slate">
        {tradeLc
          ? `Get ${formatCountyName(countyName)} ${tradeLc} bids in your weekly email.`
          : `Get ${formatCountyName(countyName)} bids in your weekly email. ${PLAN_COPY.countyEmailPlan}`}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {signupSearch ? (
          <Link to="/signup/" search={signupSearch} reloadDocument className="btn-primary">
            Get bid alerts
          </Link>
        ) : null}
        <Link to="/pricing/" className={signupSearch ? "btn-outline" : "btn-primary"}>See plans</Link>
        {tradeLc ? (
          <span>
            <Link to="/" hash="sample-band" className="link">Get the free weekly sample</Link>
            <SampleConditions />
          </span>
        ) : null}
      </div>
    </section>
  );
}

/** LTB copy v5.2/v5.3 no-bids line (4A/4B pages pass trade_lc; Home search passes the Trade name). */
export function noOpenBidsText(countyName: string, trade?: string): string {
  return trade
    ? `No open ${trade} bids are listed for ${formatCountyName(countyName)} right now. ` +
        "Get the free weekly sample, or check a nearby county."
    : `No open bids are listed for ${formatCountyName(countyName)} right now. ` +
        "Get the free weekly sample, or check a nearby county.";
}

/** LTB copy v5.2/v5.3 4C: statewide trade page "Get these by email" panel. */
export function StatewideEmailPanel({
  tradeLc,
  stateName = "Florida",
  signupSearch,
}: {
  tradeLc: string;
  stateName?: string;
  signupSearch?: { state: string; county?: string; trade?: string };
}) {
  return (
    <section className="card mt-8 p-6" aria-labelledby="email-panel">
      <h2 id="email-panel" className="text-xl font-bold text-brand">
        Get {tradeLc} bids by email
      </h2>
      <p className="mt-2 text-slate">
        Get {stateName} {tradeLc} bids in your weekly email. {PLAN_COPY.statewideEmailPlan}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {signupSearch ? (
          <Link to="/signup/" search={signupSearch} reloadDocument className="btn-primary">
            Get bid alerts
          </Link>
        ) : null}
        <Link to="/pricing/" className={signupSearch ? "btn-outline" : "btn-primary"}>See plans</Link>
        <span>
          <Link to="/" hash="sample-band" className="link">Get the free weekly sample</Link>
          <SampleConditions />
        </span>
      </div>
    </section>
  );
}

/** LTB copy v5.4 Home "Get these by email" panel. */
export const HOME_PANEL_LINE = PLAN_COPY.homePanelLine;

export function HomeEmailPanel() {
  return (
    <section className="card mt-8 p-6" aria-labelledby="email-panel">
      <h2 id="email-panel" className="text-xl font-bold text-brand">Get these by email</h2>
      <p className="mt-2 text-slate">{HOME_PANEL_LINE}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to="/pricing/" className="btn-primary">See plans</Link>
      </div>
    </section>
  );
}

export function NoOpenBids({
  countyName,
  tradeName,
}: {
  countyName: string;
  tradeName?: string;
}) {
  return (
    <div className="mt-6 text-slate">
      <p>{noOpenBidsText(countyName, tradeName)}</p>
      <p className="mt-2">
        <Link to="/" hash="sample-band" className="link">Get the free weekly sample</Link>
      </p>
      <SampleConditions />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; to?: ReactNode }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">&rsaquo;</span>}
            {it.to ?? <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
