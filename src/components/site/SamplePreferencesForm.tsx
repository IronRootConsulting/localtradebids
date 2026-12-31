import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { isSampleTradePickerOn, sampleFilters, submitConsentLog } from "@/config/site";
import { SAMPLE_STATES, isSampleStateCode } from "@/data/states";
import { PageIntro } from "@/components/site/ui";
import { SAMPLE_TRADE_REQUIRED_MESSAGE, SampleTradeCountyFields } from "@/components/site/SamplePickers";
import {
  encodeSampleCounty,
  encodeSampleTrades,
  isValidSampleTradesValue,
  readSamplePrefillFromLocation,
  sampleCountyExists,
} from "@/lib/samplePrefill";

export const SAMPLE_PREFS_SUCCESS =
  "Your sample preferences were sent. This page updates an existing free weekly sample. It does not start a new signup.";

export function SamplePreferencesForm() {
  const initial = readSamplePrefillFromLocation();
  const [status, setStatus] = useState<
    "idle" | "invalid" | "invalid-state" | "invalid-trade" | "ok"
  >("idle");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [selectedState, setSelectedState] = useState(initial.state);
  const [selectedCounty, setSelectedCounty] = useState(initial.county);
  const [selectedTrades, setSelectedTrades] = useState<string[]>(initial.trades);
  const [allTrades, setAllTrades] = useState(initial.allTrades);
  const [pending, setPending] = useState(false);
  const sending = useRef(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const next = readSamplePrefillFromLocation();
    setSelectedState(next.state);
    setSelectedCounty(next.county);
    setSelectedTrades(next.trades);
    setAllTrades(next.allTrades);
  }, []);

  useEffect(() => {
    if (status === "ok") confirmRef.current?.focus();
  }, [status]);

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
    if (!isSampleTradePickerOn()) return;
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
    if (!allTrades && selectedTrades.length === 0) {
      setStatus("invalid-trade");
      return;
    }
    const countyValue =
      selectedCounty && sampleCountyExists(state, selectedCounty) ? selectedCounty : "";
    const tradesValue = encodeSampleTrades(selectedTrades, allTrades);
    if (!isValidSampleTradesValue(tradesValue)) {
      setStatus("invalid-trade");
      return;
    }
    const sent = submitConsentLog({
      email,
      marketingChecked: false,
      checkboxText: "",
      textVersion: "",
      formName: "sample-prefs",
      pageUrl: typeof location !== "undefined" ? location.href : "",
      ...sampleFilters(state, tradesValue, encodeSampleCounty(countyValue)),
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

  if (!isSampleTradePickerOn()) return null;

  return (
    <>
      <PageIntro title="Update sample preferences">
        This page updates trade and county preferences for an email that already gets the
        free weekly sample. It does not start a new signup. If you have not signed up yet,
        use the free sample form on the site.
      </PageIntro>
      {status === "ok" ? (
        <div
          ref={confirmRef}
          className="sample-confirm"
          role="status"
          tabIndex={-1}
          data-sample-prefs-confirm="true"
        >
          <p className="sample-confirm-next">{SAMPLE_PREFS_SUCCESS}</p>
          <p className="sample-confirm-label">Work email</p>
          <p className="sample-confirm-email">{submittedEmail}</p>
        </div>
      ) : (
        <>
          <form className="mt-4 grid max-w-xl gap-3" onSubmit={onSubmit} noValidate aria-busy={pending}>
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
            <label className="grid gap-1 text-sm font-medium text-ink" htmlFor="sample-prefs-state">
              State
              <select
                id="sample-prefs-state"
                className="field"
                name="state"
                autoComplete="address-level1"
                required
                value={selectedState}
                aria-invalid={status === "invalid-state" ? true : undefined}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedCounty("");
                  if (status === "invalid-state") setStatus("idle");
                }}
              >
                <option value="">Select your state</option>
                {SAMPLE_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <SampleTradeCountyFields
              state={selectedState}
              county={selectedCounty}
              trades={selectedTrades}
              allTrades={allTrades}
              tradeInvalid={status === "invalid-trade"}
              countySelectId="sample-prefs-county"
              onCountyChange={setSelectedCounty}
              onToggleTrade={toggleTrade}
              onToggleAllTrades={toggleAllTrades}
            />
            <button type="submit" className="btn-primary justify-self-start" disabled={pending}>
              Update preferences
            </button>
            <p className="text-sm text-slate">
              This updates preferences for an existing sample. It is not a new signup, and it
              does not change marketing email choices. See our{" "}
              <Link to="/privacy/" className="link">Privacy Policy</Link>.
            </p>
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
    </>
  );
}
