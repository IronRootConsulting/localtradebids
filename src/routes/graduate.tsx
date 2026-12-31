import { type FormEvent, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageIntro } from "@/components/site/ui";
import { TRADES } from "@/data/ltb";
import { SIGNUP_STATES } from "@/data/states";
import {
  isSignupStateEnabled,
  signupCountiesForState,
} from "@/lib/listingSignup";
import { FIELD_MAX, generateRef, isValidEmail, normalizeName } from "@/lib/submitPicks";
import {
  GRADUATE_ERROR_GENERIC,
  buildGraduatePayload,
  startGraduateSignup,
  type GraduateResult,
} from "@/lib/graduate";
import { normalizePromoCode } from "@/lib/promoCode";

export const GRADUATE_COPY = {
  title: "Graduate offer: 2 free months of Local Area",
  intro:
    "Graduates of participating programs who are 18 or older can get 2 free months of Local Area with the code from their instructor. We don't ask for a card or bank account.",
  ending:
    "After 2 months, the free access ends on its own, and you won't be charged. We'll email you 7 days before the end to tell you it's ending. This offer does not turn into a paid subscription. To continue after the free months, you must sign up yourself at checkout and agree to the Terms.",
  limits:
    "Instructor codes are limited to 30 uses per term and expire 90 days after they're issued. Each graduate can use this offer once.",
  termsLink: "Read the graduate offer in the Terms",
  nameLabel: "Name",
  emailLabel: "Email",
  stateLabel: "Home state",
  countyLabel: "Home county",
  tradesLabel: "Trades",
  codeLabel: "Instructor code",
  submit: "Start 2 free months",
  success:
    "Your 2 free months of Local Area are set up. We did not ask for a card. Access ends after 2 months unless you choose a paid plan. We'll email you 7 days before the end to tell you it's ending.",
  errorName: "Enter your name to continue.",
  errorEmail: "Enter a valid email address, like name@company.com.",
  errorState: "Choose a state to continue.",
  errorCounty: "Choose a county to continue.",
  errorTrades: "Pick at least one trade to continue.",
  errorCode: "Enter the code from your instructor.",
  offerClosed: "This offer isn't open yet.",
} as const;

export const Route = createFileRoute("/graduate")({
  head: () =>
    pageHead({
      title: "Graduate offer | LocalTradeBids",
      description:
        "Graduates of participating programs can get 2 free months of Local Area. No card required. Access ends after 2 months unless you choose a paid plan.",
      path: "/graduate",
      noindex: true,
    }),
  component: Page,
});

type GraduateFormProps = {
  startGraduateFn?: (payload: ReturnType<typeof buildGraduatePayload>) => Promise<GraduateResult>;
  redirectTo?: (url: string) => void;
};

export function GraduateForm({
  startGraduateFn = startGraduateSignup,
  redirectTo,
}: GraduateFormProps = {}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  const [county, setCounty] = useState("");
  const [trades, setTrades] = useState<string[]>([]);
  const [graduateCode, setGraduateCode] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [codeError, setCodeError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState(false);

  const countyOptions = signupCountiesForState(state);
  const errors = useMemo(() => {
    const next: {
      name?: string;
      email?: string;
      state?: string;
      county?: string;
      trades?: string;
      code?: string;
    } = {};
    if (!normalizeName(fullName)) next.name = GRADUATE_COPY.errorName;
    if (!isValidEmail(email)) next.email = GRADUATE_COPY.errorEmail;
    if (!state) next.state = GRADUATE_COPY.errorState;
    if (!county) next.county = GRADUATE_COPY.errorCounty;
    if (trades.length === 0) next.trades = GRADUATE_COPY.errorTrades;
    if (!normalizePromoCode(graduateCode)) next.code = GRADUATE_COPY.errorCode;
    return next;
  }, [fullName, email, state, county, trades, graduateCode]);

  function toggleTrade(slug: string) {
    setTrades((current) =>
      current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setCodeError("");
    setEmailError("");
    setFormError("");
    if (Object.keys(errors).length > 0) {
      const first = (
        [
          ["name", "grad-name"],
          ["email", "grad-email"],
          ["state", "grad-state"],
          ["county", "grad-county"],
          ["trades", "trade-roofing"],
          ["code", "grad-code"],
        ] as const
      ).find(([key]) => Boolean(errors[key]));
      const el = first ? document.getElementById(first[1]) : null;
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    setSubmitting(true);
    try {
      const payload = buildGraduatePayload({
        name: fullName,
        email,
        state,
        county,
        trades,
        graduateCode,
        clientReferenceId: generateRef(),
      });
      const result = await startGraduateFn(payload);
      if (!result.ok) {
        const field = result.field;
        if (field === "instructor_code" || field === "promo_code") {
          setCodeError(result.message);
          const el = document.getElementById("grad-code");
          if (el instanceof HTMLElement) el.focus();
        } else if (field === "email") {
          setEmailError(result.message);
          const el = document.getElementById("grad-email");
          if (el instanceof HTMLElement) el.focus();
        } else {
          setFormError(result.message);
        }
        return;
      }
      if (result.card_required) {
        setFormError(GRADUATE_ERROR_GENERIC);
        return;
      }
      if (redirectTo) redirectTo(result.url);
      else window.location.assign(result.url);
      return;
    } catch {
      setFormError(GRADUATE_ERROR_GENERIC);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <p className="text-slate" role="status">
        {GRADUATE_COPY.success}
      </p>
    );
  }

  const show = attempted;

  return (
    <form className="prefs-form card grid gap-6 p-5 sm:p-8" onSubmit={onSubmit} noValidate>
      <div>
        <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="grad-name">
          {GRADUATE_COPY.nameLabel}
        </label>
        <input
          id="grad-name"
          className="field"
          type="text"
          name="name"
          autoComplete="name"
          maxLength={FIELD_MAX}
          value={fullName}
          aria-invalid={show && errors.name ? true : undefined}
          onChange={(e) => setFullName(e.target.value)}
        />
        {show && errors.name ? (
          <p className="field-error" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div>
        <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="grad-email">
          {GRADUATE_COPY.emailLabel}
        </label>
        <input
          id="grad-email"
          className="field"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={FIELD_MAX}
          value={email}
          aria-invalid={emailError || (show && errors.email) ? true : undefined}
          aria-describedby={emailError ? "grad-email-error" : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError("");
          }}
        />
        {show && errors.email && !emailError ? (
          <p className="field-error" role="alert">
            {errors.email}
          </p>
        ) : null}
        {emailError ? (
          <p id="grad-email-error" className="field-error" role="alert">
            {emailError}
          </p>
        ) : null}
      </div>
      <div>
        <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="grad-state">
          {GRADUATE_COPY.stateLabel}
        </label>
        <select
          id="grad-state"
          className="field"
          name="state"
          value={state}
          aria-invalid={show && errors.state ? true : undefined}
          onChange={(e) => {
            const next = e.target.value;
            if (next && !isSignupStateEnabled(next)) return;
            setState(next);
            setCounty("");
          }}
        >
          <option value="">Select a state</option>
          {SIGNUP_STATES.map((s) => (
            <option key={s.code} value={s.code} disabled={!isSignupStateEnabled(s.code)}>
              {s.name}
            </option>
          ))}
        </select>
        {show && errors.state ? (
          <p className="field-error" role="alert">
            {errors.state}
          </p>
        ) : null}
      </div>
      <div>
        <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="grad-county">
          {GRADUATE_COPY.countyLabel}
        </label>
        <select
          id="grad-county"
          className="field"
          name="county"
          value={county}
          aria-invalid={show && errors.county ? true : undefined}
          onChange={(e) => setCounty(e.target.value)}
        >
          <option value="">Choose a county</option>
          {countyOptions.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        {show && errors.county ? (
          <p className="field-error" role="alert">
            {errors.county}
          </p>
        ) : null}
      </div>
      <fieldset className="prefs-section">
        <legend className="prefs-legend">{GRADUATE_COPY.tradesLabel}</legend>
        <div className="mt-3 grid gap-2">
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
        {show && errors.trades ? (
          <p className="field-error" role="alert">
            {errors.trades}
          </p>
        ) : null}
      </fieldset>
      <div>
        <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="grad-code">
          {GRADUATE_COPY.codeLabel}
        </label>
        <input
          id="grad-code"
          className="field"
          type="text"
          name="instructor_code"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={FIELD_MAX}
          value={graduateCode}
          aria-invalid={codeError || (show && errors.code) ? true : undefined}
          aria-describedby={codeError ? "grad-code-error" : undefined}
          onChange={(e) => {
            setGraduateCode(e.target.value);
            if (codeError) setCodeError("");
          }}
        />
        {show && errors.code && !codeError ? (
          <p className="field-error" role="alert">
            {errors.code}
          </p>
        ) : null}
        {codeError ? (
          <p id="grad-code-error" className="field-error" role="alert">
            {codeError}
          </p>
        ) : null}
      </div>
      <button type="submit" className="btn-primary w-fit" disabled={submitting}>
        {GRADUATE_COPY.submit}
      </button>
      {formError ? (
        <p className="field-error" role="alert">
          {formError}
        </p>
      ) : null}
    </form>
  );
}

function Page() {
  return (
    <div className="signup-page mx-auto w-full max-w-3xl">
      <PageIntro title={GRADUATE_COPY.title}>{GRADUATE_COPY.intro}</PageIntro>
      <p className="mb-4 text-slate">{GRADUATE_COPY.ending}</p>
      <p className="mb-4 text-slate">{GRADUATE_COPY.limits}</p>
      <p className="mb-6">
        <Link to="/terms/" hash="promo-codes" className="link">
          {GRADUATE_COPY.termsLink}
        </Link>
      </p>
      <GraduateForm />
    </div>
  );
}
