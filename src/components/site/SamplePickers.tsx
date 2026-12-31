import { formatCountyName } from "@/lib/countyName";
import {
  sampleCountiesForState,
  sampleTradesInPickerOrder,
} from "@/lib/samplePrefill";

export const SAMPLE_TRADE_REQUIRED_MESSAGE = "Please pick at least one trade, or All trades.";

export function SampleTradeCountyFields({
  state,
  county,
  trades,
  allTrades,
  tradeInvalid,
  countySelectId,
  disabled = false,
  onCountyChange,
  onToggleTrade,
  onToggleAllTrades,
}: {
  state: string;
  county: string;
  trades: string[];
  allTrades: boolean;
  tradeInvalid?: boolean;
  countySelectId: string;
  disabled?: boolean;
  onCountyChange: (county: string) => void;
  onToggleTrade: (slug: string) => void;
  onToggleAllTrades: () => void;
}) {
  const counties = sampleCountiesForState(state);
  return (
    <>
      <fieldset className="grid gap-2" aria-invalid={tradeInvalid ? true : undefined} disabled={disabled}>
        <legend className="text-sm font-medium text-ink">Trades</legend>
        <label className="option-row">
          <input
            type="checkbox"
            name="trades-all"
            checked={allTrades}
            disabled={disabled}
            onChange={onToggleAllTrades}
          />
          <span>All trades</span>
        </label>
        {sampleTradesInPickerOrder().map((trade) => (
          <label key={trade.slug} className="option-row">
            <input
              type="checkbox"
              name="trade"
              value={trade.slug}
              checked={!allTrades && trades.includes(trade.slug)}
              disabled={disabled}
              onChange={() => onToggleTrade(trade.slug)}
            />
            <span>{trade.name}</span>
          </label>
        ))}
      </fieldset>
      <label className="grid gap-1 text-sm font-medium text-ink" htmlFor={countySelectId}>
        County
        <select
          id={countySelectId}
          className="field"
          name="county"
          value={county}
          disabled={disabled}
          onChange={(e) => onCountyChange(e.target.value)}
        >
          <option value="">Whole state</option>
          {counties.map((c) => (
            <option key={c.slug} value={c.slug}>
              {formatCountyName(c.name)}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
