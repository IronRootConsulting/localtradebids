import { type FormEvent, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PreviewCheckoutNotice } from "@/components/site/PreviewCheckoutNotice";
import type { PlanKey } from "@/config/site";
import { AutorenewDisclosure, PLANS } from "@/components/site/PricingCards";
import { SITE } from "@/config/site";
import {
  MAX_MULTI_COUNTIES,
  MAX_MULTI_STATES,
  PLAN_KEYS,
  planByKey,
} from "@/config/planCopy";
import { TRADES } from "@/data/ltb";
import { SIGNUP_COPY, fillCopy } from "@/data/signupCopy";
import { USPS_STATES, stateName } from "@/data/states";
import { liveListingStates } from "@/data/listingStates";
import {
  formatNameList,
  isSignupStateEnabled,
  signupCountiesForState,
} from "@/lib/listingSignup";
import {
  loadStateCountyAdjacency,
  neighborLabels,
  neighborsForCounty,
  stateCanJoinSelection,
  type StateCountyAdjacency,
} from "@/lib/adjacency";
import { parseSignupPrefill } from "@/lib/signupPrefill";
import {
  encodePlanArea,
  multiCountyAreaIsValid,
  multiStateAreaIsValid,
  toggleCapped,
} from "@/lib/planArea";
import {
  FIELD_MAX,
  PICKS_SCHEMA,
  type Picks,
  generateRef,
  isValidEmail,
  isValidPaidTradesValue,
  joinTrades,
  normalizeEmail,
  normalizeName,
  submitPicks,
} from "@/lib/submitPicks";
import {
  buildCheckoutPayload,
  startCheckout,
  type CheckoutResult,
} from "@/lib/checkout";
import { buildPaidSummary, savePaidSummary } from "@/lib/paidSummary";

function planPrice(key: PlanKey): number {
  return PLANS.find((p) => p.key === key)?.price ?? 0;
}

function coverageParts(key: PlanKey, stateLabel: string, price: number) {
  const coverageState = stateLabel || "your state";
  const full = fillCopy(
    key === "statewide"
      ? SIGNUP_COPY.coverageStatewide
      : key === "multi-state"
        ? SIGNUP_COPY.coverageMultiState
        : key === "multi-county"
          ? SIGNUP_COPY.coverageMultiCounty
          : SIGNUP_COPY.coverageLocal,
    { stateName: coverageState, price },
  );
  const plan = planByKey(key);
  return {
    name: plan.name,
    priceLabel: `$${price}/mo`,
    line: plan.coverage,
    full,
  };
}

export type PreferencesFormProps = {
  initialSearch?: Record<string, string | null | undefined>;
  submitPicksFn?: typeof submitPicks;
  startCheckoutFn?: (payload: ReturnType<typeof buildCheckoutPayload>) => Promise<CheckoutResult>;
  generateRefFn?: typeof generateRef;
  redirectTo?: (url: string) => void;
  now?: () => string;
};

type FormErrors = {
  name?: string;
  business?: string;
  email?: string;
  coverage?: string;
  state?: string;
  county?: string;
  counties?: string;
  states?: string;
  trades?: string;
};

const ERROR_FOCUS_IDS: { key: keyof FormErrors; id: string }[] = [
  { key: "name", id: "prefs-name" },
  { key: "business", id: "prefs-business" },
  { key: "email", id: "prefs-email" },
  { key: "coverage", id: "coverage-statewide" },
  { key: "state", id: "prefs-state" },
  { key: "county", id: "prefs-county" },
  { key: "counties", id: "prefs-counties" },
  { key: "states", id: "prefs-states" },
  { key: "trades", id: "trade-roofing" },
];

export function PreferencesForm({
  initialSearch,
  submitPicksFn = submitPicks,
  startCheckoutFn = startCheckout,
  generateRefFn = generateRef,
  redirectTo,
  now,
}: PreferencesFormProps = {}) {
  const [plan, setPlan] = useState<PlanKey>("statewide");
  const [state, setState] = useState("");
  const [county, setCounty] = useState("");
  const [counties, setCounties] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [trades, setTrades] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [promoError, setPromoError] = useState("");
  const [canContinueWithoutCode, setCanContinueWithoutCode] = useState(false);
  const [countyAdjacency, setCountyAdjacency] = useState<StateCountyAdjacency | null>(null);

  useLayoutEffect(() => {
    const prefill = parseSignupPrefill(
      initialSearch ?? (typeof window === "undefined" ? {} : new URLSearchParams(window.location.search)),
    );
    if (prefill.plan) setPlan(prefill.plan);
    if (prefill.state) setState(prefill.state);
    if (prefill.county) setCounty(prefill.county);
    if (prefill.counties.length > 0) setCounties(prefill.counties);
    if (prefill.states.length > 0) setStates(prefill.states);
    if (prefill.trades.length > 0) setTrades(prefill.trades);
  }, [initialSearch]);

  useEffect(() => {
    let cancelled = false;
    setCountyAdjacency(null);
    if (plan !== "local" || !state) return;
    void loadStateCountyAdjacency(state).then((data) => {
      if (!cancelled) setCountyAdjacency(data);
    });
    return () => {
      cancelled = true;
    };
  }, [plan, state]);

  const placeName = stateName(state);
  const countyOptions = signupCountiesForState(state);
  const neighborText = (() => {
    if (plan !== "local" || !county) return "";
    const neighbors = neighborsForCounty(countyAdjacency, county);
    if (!neighbors) return "";
    return formatNameList(neighborLabels(neighbors, state));
  })();
  const liveStateCount = liveListingStates().length;
  const allTradeSlugs = TRADES.map((t) => t.slug);
  const allTradesSelected =
    allTradeSlugs.length > 0 && allTradeSlugs.every((slug) => trades.includes(slug));

  const errors = useMemo((): FormErrors => {
    const next: FormErrors = {};
    if (!normalizeName(fullName)) next.name = SIGNUP_COPY.errorName;
    if (!normalizeName(business)) next.business = SIGNUP_COPY.errorBusiness;
    if (!isValidEmail(email)) next.email = SIGNUP_COPY.errorEmail;
    if (!plan) next.coverage = SIGNUP_COPY.errorCoverage;
    if (plan === "multi-state") {
      if (!multiStateAreaIsValid(states)) next.states = SIGNUP_COPY.errorStates;
    } else if (!state) {
      next.state = SIGNUP_COPY.errorState;
    }
    if (plan === "local" && !county) next.county = SIGNUP_COPY.errorCounty;
    if (plan === "multi-county" && !multiCountyAreaIsValid(state, counties)) {
      next.counties = SIGNUP_COPY.errorCounties;
    }
    if (trades.length === 0) next.trades = SIGNUP_COPY.errorTrades;
    return next;
  }, [fullName, business, email, plan, state, county, counties, states, trades]);

  const show = attempted;

  function toggleTrade(slug: string) {
    setTrades((current) =>
      current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug],
    );
  }

  function toggleAllTrades() {
    setTrades(allTradesSelected ? [] : [...allTradeSlugs]);
  }

  function focusFirstError(next: FormErrors) {
    const target = ERROR_FOCUS_IDS.find((item) => next[item.key]);
    if (!target) return;
    const el = document.getElementById(target.id);
    if (el instanceof HTMLElement) el.focus();
  }

  async function submitCheckout(code: string) {
    if (Object.keys(errors).length > 0 || !plan) {
      focusFirstError(errors);
      return;
    }
    if (plan !== "multi-state" && !state) {
      focusFirstError(errors);
      return;
    }

    const encoded = encodePlanArea({
      plan,
      state,
      county: countyOptions.find((c) => c.slug === county)?.slug ?? county,
      counties: counties.filter((slug) => countyOptions.some((c) => c.slug === slug)),
      states,
    });

    const tradeSlugs = trades.filter((slug) => TRADES.some((trade) => trade.slug === slug));
    const tradesValue = joinTrades(tradeSlugs);
    if (!isValidPaidTradesValue(tradesValue)) {
      setAttempted(true);
      return;
    }

    const picks: Picks = {
      ref: generateRefFn(),
      schema: PICKS_SCHEMA,
      plan,
      state: encoded.state,
      area: encoded.area,
      trades: tradesValue,
      page_url: typeof window !== "undefined" ? window.location.href : "",
      ts: (now ?? (() => new Date().toISOString()))(),
      name: normalizeName(fullName),
      business: normalizeName(business),
      email: normalizeEmail(email),
    };

    const search =
      initialSearch ??
      (typeof window === "undefined"
        ? {}
        : Object.fromEntries(new URLSearchParams(window.location.search)));
    const referrerId = typeof search["ref"] === "string" ? search["ref"] : "";

    setCheckoutError("");
    setPromoError("");
    setCanContinueWithoutCode(false);
    setSubmitting(true);
    try {
      await submitPicksFn(picks);
      const payload = buildCheckoutPayload({
        plan,
        state: encoded.state,
        county: encoded.area && plan === "local" ? encoded.area : county,
        counties: plan === "multi-county" ? encoded.area.split(",").filter(Boolean) : [],
        states: plan === "multi-state" ? states : [encoded.state],
        trades,
        email: picks.email,
        name: picks.name,
        business: picks.business,
        clientReferenceId: picks.ref,
        referrerId,
        promoCode: code,
      });
      const result = await startCheckoutFn(payload);
      if (!result.ok) {
        if (result.workerError) {
          setPromoError(result.message);
          setCanContinueWithoutCode(result.canContinueWithoutCode === true);
          const promoField = document.getElementById("prefs-promo");
          if (promoField instanceof HTMLElement) promoField.focus();
        } else {
          setCheckoutError(result.message);
        }
        return;
      }
      savePaidSummary(
        buildPaidSummary({
          plan,
          state: encoded.state,
          county: plan === "local" ? county : "",
          counties: plan === "multi-county" ? counties : [],
          states: plan === "multi-state" ? states : [encoded.state],
          trades,
          email: picks.email,
        }),
      );
      if (redirectTo) redirectTo(result.url);
      else window.location.assign(result.url);
    } catch {
      setCheckoutError(SIGNUP_COPY.checkoutError);
    } finally {
      setSubmitting(false);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    await submitCheckout(promoCode);
  }

  async function continueWithoutCode() {
    setPromoCode("");
    setPromoError("");
    setCanContinueWithoutCode(false);
    setAttempted(true);
    await submitCheckout("");
  }

  const detailsNotice = SIGNUP_COPY.detailsNotice;
  const linkText = SIGNUP_COPY.detailsNoticeLink;
  const linkAt = detailsNotice.lastIndexOf(linkText);

  return (
    <form className="prefs-form card grid gap-8 p-5 sm:p-8" onSubmit={onSubmit} noValidate>
      <fieldset className="prefs-section" aria-describedby="details-notice">
        <legend className="prefs-legend">{SIGNUP_COPY.detailsHeading}</legend>
        <div className="grid gap-4">
          <div>
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-name">
              {SIGNUP_COPY.nameLabel}
            </label>
            <input
              id="prefs-name"
              className="field"
              type="text"
              name="name"
              autoComplete="name"
              maxLength={FIELD_MAX}
              placeholder={SIGNUP_COPY.namePlaceholder}
              value={fullName}
              aria-invalid={show && errors.name ? true : undefined}
              aria-describedby={show && errors.name ? "name-error" : undefined}
              onChange={(e) => setFullName(e.target.value)}
            />
            {show && errors.name ? (
              <p id="name-error" className="field-error" role="alert">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div>
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-business">
              {SIGNUP_COPY.businessLabel}
            </label>
            <input
              id="prefs-business"
              className="field"
              type="text"
              name="business"
              autoComplete="organization"
              maxLength={FIELD_MAX}
              value={business}
              aria-invalid={show && errors.business ? true : undefined}
              aria-describedby={
                show && errors.business ? "business-error" : "business-helper"
              }
              onChange={(e) => setBusiness(e.target.value)}
            />
            <p id="business-helper" className="field-help">
              {SIGNUP_COPY.businessHelper}
            </p>
            {show && errors.business ? (
              <p id="business-error" className="field-error" role="alert">
                {errors.business}
              </p>
            ) : null}
          </div>
          <div>
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-email">
              {SIGNUP_COPY.emailLabel}
            </label>
            <input
              id="prefs-email"
              className="field"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={FIELD_MAX}
              value={email}
              aria-invalid={show && errors.email ? true : undefined}
              aria-describedby={show && errors.email ? "email-error" : "email-helper"}
              onChange={(e) => setEmail(e.target.value)}
            />
            <p id="email-helper" className="field-help">
              {SIGNUP_COPY.emailHelper}
            </p>
            {show && errors.email ? (
              <p id="email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>
          <div>
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-promo">
              {SIGNUP_COPY.promoLabel}
            </label>
            <input
              id="prefs-promo"
              className="field"
              type="text"
              name="promo_code"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={FIELD_MAX}
              value={promoCode}
              aria-invalid={promoError ? true : undefined}
              aria-describedby={promoError ? "promo-error" : "promo-helper"}
              onChange={(e) => {
                setPromoCode(e.target.value);
                if (promoError) setPromoError("");
              }}
            />
            <p id="promo-helper" className="field-help">
              {SIGNUP_COPY.promoHelper}
            </p>
            {promoError ? (
              <p id="promo-error" className="field-error" role="alert">
                {promoError}
              </p>
            ) : null}
            {canContinueWithoutCode ? (
              <button
                type="button"
                className="btn-outline mt-2 w-fit"
                disabled={submitting}
                onClick={() => {
                  void continueWithoutCode();
                }}
              >
                {SIGNUP_COPY.continueWithoutCode}
              </button>
            ) : null}
          </div>
          <p id="details-notice" className="field-help">
            {linkAt === -1 ? (
              detailsNotice
            ) : (
              <>
                {detailsNotice.slice(0, linkAt)}
                <Link to="/privacy/" className="link">
                  {linkText}
                </Link>
                {detailsNotice.slice(linkAt + linkText.length)}
              </>
            )}
          </p>
        </div>
      </fieldset>

      <fieldset className="prefs-section" aria-describedby="coverage-helper coverage-error">
        <legend className="prefs-legend">{SIGNUP_COPY.coverageLabel}</legend>
        <p id="coverage-helper" className="field-help">
          {SIGNUP_COPY.coverageHelper}
        </p>
        <div className="coverage-tiles mt-3" role="radiogroup" aria-label={SIGNUP_COPY.coverageLabel}>
          {PLAN_KEYS.map((key) => {
            const parts = coverageParts(key, placeName, planPrice(key));
            const selected = plan === key;
            return (
              <label
                key={key}
                className="coverage-tile"
                data-selected={selected ? "true" : "false"}
                aria-label={parts.full}
              >
                <input
                  id={`coverage-${key}`}
                  type="radio"
                  name="coverage"
                  value={key}
                  checked={selected}
                  onChange={() => setPlan(key)}
                />
                <span className="coverage-tile-name">{parts.name}</span>
                <span className="coverage-tile-price">{parts.priceLabel}</span>
                <span className="coverage-tile-line">{parts.line}</span>
              </label>
            );
          })}
        </div>
        {show && errors.coverage ? (
          <p id="coverage-error" className="field-error" role="alert">
            {errors.coverage}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="prefs-section">
        <legend className="prefs-legend">{SIGNUP_COPY.areaHeading}</legend>
        <div className="grid gap-4">
          {plan !== "multi-state" ? (
            <div>
              <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-state">
                {SIGNUP_COPY.stateLabel}
              </label>
              <select
                id="prefs-state"
                className="field"
                name="state"
                value={state}
                aria-invalid={show && errors.state ? true : undefined}
                aria-describedby={show && errors.state ? "state-error" : "state-helper"}
                onChange={(e) => {
                  const next = e.target.value;
                  if (next && !isSignupStateEnabled(next)) return;
                  setState(next);
                  setCounty("");
                  setCounties([]);
                }}
              >
                <option value="">Select a state</option>
                {USPS_STATES.map((s) => (
                  <option key={s.code} value={s.code} disabled={!isSignupStateEnabled(s.code)}>
                    {s.name}
                  </option>
                ))}
              </select>
              <p id="state-helper" className="field-help">
                {liveStateCount <= 1
                  ? fillCopy(SIGNUP_COPY.stateHelper, { stateName: placeName })
                  : (
                    <>
                      Available in {liveStateCount} live states.{" "}
                      <Link to="/states/" className="link">See all states</Link>
                    </>
                  )}
              </p>
              {show && errors.state ? (
                <p id="state-error" className="field-error" role="alert">
                  {errors.state}
                </p>
              ) : null}
            </div>
          ) : null}

          {plan === "local" ? (
            <div>
              <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="prefs-county">
                {SIGNUP_COPY.countyLabel}
              </label>
              <select
                id="prefs-county"
                className="field"
                name="county"
                value={county}
                aria-invalid={show && errors.county ? true : undefined}
                aria-describedby={show && errors.county ? "county-error" : "county-helper"}
                onChange={(e) => setCounty(e.target.value)}
              >
                <option value="">{SIGNUP_COPY.countyPlaceholder}</option>
                {countyOptions.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <p id="county-helper" className="field-help">
                {neighborText
                  ? `${SIGNUP_COPY.localNeighborsLead} ${neighborText}`
                  : SIGNUP_COPY.localBorderNote}
              </p>
              {show && errors.county ? (
                <p id="county-error" className="field-error" role="alert">
                  {errors.county}
                </p>
              ) : null}
            </div>
          ) : null}

          {plan === "multi-county" ? (
            <div>
              <p id="prefs-counties" tabIndex={-1} className="text-sm font-medium text-ink">
                {SIGNUP_COPY.countiesLabel}
              </p>
              <p className="field-help">{SIGNUP_COPY.countiesHelper}</p>
              <div className="mt-2 grid max-h-64 gap-1 overflow-y-auto">
                {countyOptions.map((c) => {
                  const checked = counties.includes(c.slug);
                  const blocked = !checked && counties.length >= MAX_MULTI_COUNTIES;
                  return (
                    <label key={c.slug} className="option-row">
                      <input
                        type="checkbox"
                        name="counties"
                        value={c.slug}
                        checked={checked}
                        disabled={blocked}
                        onChange={() =>
                          setCounties((current) =>
                            toggleCapped(current, c.slug, MAX_MULTI_COUNTIES),
                          )
                        }
                      />
                      <span>{c.name}</span>
                    </label>
                  );
                })}
              </div>
              {counties.length >= MAX_MULTI_COUNTIES ? (
                <p className="field-help">{SIGNUP_COPY.errorCountiesMax}</p>
              ) : null}
              {show && errors.counties ? (
                <p id="counties-error" className="field-error" role="alert">
                  {errors.counties}
                </p>
              ) : null}
            </div>
          ) : null}

          {plan === "statewide" ? (
            <p className="text-slate">
              {state
                ? fillCopy(SIGNUP_COPY.statewideNote, { stateName: placeName })
                : "Pick a state to continue."}
            </p>
          ) : null}

          {plan === "multi-state" ? (
            <div>
              <p id="prefs-states" tabIndex={-1} className="text-sm font-medium text-ink">
                {SIGNUP_COPY.statesLabel}
              </p>
              <p className="field-help">{SIGNUP_COPY.statesHelper}</p>
              {states.length > 0 ? (
                <p id="states-border-hint" className="field-help">
                  {SIGNUP_COPY.multiStateBorderHint}
                </p>
              ) : null}
              <div className="mt-2 grid max-h-64 gap-1 overflow-y-auto sm:grid-cols-2">
                {USPS_STATES.map((s) => {
                  const checked = states.includes(s.code);
                  const atMax = !checked && states.length >= MAX_MULTI_STATES;
                  const notConnected = !checked && !stateCanJoinSelection(states, s.code);
                  const blocked = atMax || notConnected || !isSignupStateEnabled(s.code);
                  return (
                    <label
                      key={s.code}
                      className="option-row"
                      data-unavailable={blocked && !checked ? "true" : "false"}
                    >
                      <input
                        type="checkbox"
                        name="states"
                        value={s.code}
                        checked={checked}
                        disabled={blocked}
                        aria-describedby={
                          notConnected ? "states-border-hint" : undefined
                        }
                        onChange={() =>
                          setStates((current) =>
                            toggleCapped(current, s.code, MAX_MULTI_STATES),
                          )
                        }
                      />
                      <span>{s.name}</span>
                    </label>
                  );
                })}
              </div>
              {states.length >= MAX_MULTI_STATES ? (
                <p className="field-help">{SIGNUP_COPY.errorStatesMax}</p>
              ) : null}
              {show && errors.states ? (
                <p id="states-error" className="field-error" role="alert">
                  {errors.states}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </fieldset>

      <fieldset className="prefs-section" aria-describedby="trades-helper trades-error">
        <legend className="prefs-legend">{SIGNUP_COPY.tradesLabel}</legend>
        <p id="trades-helper" className="field-help">
          {SIGNUP_COPY.tradesHelper}
        </p>
        <div className="mt-3 grid gap-2">
          <label className="option-row">
            <input
              type="checkbox"
              name="trades-all"
              checked={allTradesSelected}
              onChange={toggleAllTrades}
            />
            <span>{SIGNUP_COPY.tradesSelectAll}</span>
          </label>
          <div className="trade-grid">
            {TRADES.map((trade) => (
              <label key={trade.slug} className="option-row">
                <input
                  id={`trade-${trade.slug}`}
                  type="checkbox"
                  name="trades"
                  value={trade.slug}
                  checked={trades.includes(trade.slug)}
                  onChange={() => toggleTrade(trade.slug)}
                />
                <span>{trade.name}</span>
              </label>
            ))}
          </div>
        </div>
        {show && errors.trades ? (
          <p id="trades-error" className="field-error" role="alert">
            {errors.trades}
          </p>
        ) : null}
      </fieldset>

      <p className="text-slate">{SIGNUP_COPY.weeklyOnlyLine}</p>

      <div className="grid gap-3">
        <PreviewCheckoutNotice variant="short" className="preview-notice-compact" />
        {SITE.checkoutLive ? (
          <AutorenewDisclosure price={planPrice(plan) || planByKey("statewide").price} />
        ) : null}
        <button type="submit" className="btn-primary w-fit" disabled={submitting}>
          {SIGNUP_COPY.submit}
        </button>
        {checkoutError ? (
          <p id="checkout-error" className="field-error" role="alert">
            {checkoutError}
          </p>
        ) : null}
        <p className="text-sm text-slate">{SIGNUP_COPY.smallPrint}</p>
        <Link to="/pricing/" className="link w-fit">
          {SIGNUP_COPY.changePlan}
        </Link>
      </div>
    </form>
  );
}
