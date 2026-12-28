"use client";

import { useEffect, useRef, useState } from "react";
import { compareListingFees } from "../lib/listing-fee";
import { trackEvent } from "../lib/tracking";

function event(name: string, source: string) {
  trackEvent(name, { source });
  try {
    const clarity = (window as Window & { clarity?: (...args: unknown[]) => void }).clarity;
    clarity?.("event", name);
  } catch { /* Analytics must not interrupt the customer. */ }
}

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export function ListingFeeCalculator({ source, minimum }: { source: string; minimum: number }) {
  const [price, setPrice] = useState("750000");
  const [comparison, setComparison] = useState("3");
  const started = useRef(false);
  const result = price.trim() && comparison.trim() ? compareListingFees(Number(price), Number(comparison), minimum) : null;
  useEffect(() => {
    event("listing_fee_page_view", source);
    function forward(e: Event) {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.params?.source !== source) return;
      const allowed = ["form_start", "lead_submit", "form_error"];
      if (!allowed.includes(detail.eventName)) return;
      try {
        (window as Window & { clarity?: (...args: unknown[]) => void }).clarity?.("event", "listing_fee_" + detail.eventName);
      } catch { /* Best effort. */ }
    }
    window.addEventListener("josh-wisdom-conversion", forward);
    return () => window.removeEventListener("josh-wisdom-conversion", forward);
  }, [source]);
  function markStart() {
    if (!started.current) { started.current = true; event("listing_fee_calculator_start", source); }
  }

  return (
    <div className="border border-stone-300 bg-white p-6 md:p-9" onFocusCapture={markStart}>
      <p className="eyebrow text-bronze">Listing fee comparison</p>
      <h2 className="editorial-heading mt-3 text-3xl md:text-4xl">How much could you keep?</h2>
      <p className="mt-3 text-sm leading-6 text-neutral-600">Enter your expected sale price and a listing-side rate you are comparing. The comparison is illustrative, not a standard or required commission.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 font-semibold text-sm">Expected sale price ($)
          <input type="number" min="1" step="1000" inputMode="decimal" value={price} onChange={e => setPrice(e.target.value)} className="h-12 w-full border border-stone-400 bg-white px-3 text-ink focus:outline focus:outline-2 focus:outline-offset-2"/>
        </label>
        <label className="grid gap-2 font-semibold text-sm">Comparison listing fee (%)
          <input type="number" min="0" max="100" step="0.1" inputMode="decimal" value={comparison} onChange={e => setComparison(e.target.value)} className="h-12 w-full border border-stone-400 bg-white px-3 text-ink focus:outline focus:outline-2 focus:outline-offset-2"/>
        </label>
      </div>
      <div className="mt-6" aria-live="polite" aria-atomic="true">
        {result ? <>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div><dt className="text-sm text-neutral-600">Comparison listing fee</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{dollars.format(result.comparison)}</dd></div>
            <div><dt className="text-sm text-neutral-600">Proposed 1% listing fee</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{dollars.format(result.proposed)}</dd></div>
          </dl>
          <div className="mt-5 bg-ink p-5 text-white"><p className="text-sm text-white/80">{result.difference < 0 ? "Additional listing-side cost in this scenario" : "Potential listing-side savings"}</p><p className="editorial-heading mt-2 text-4xl tabular-nums">{dollars.format(Math.abs(result.difference))}</p></div>
        </> : <p className="text-sm text-neutral-700">Enter a positive sale price and a comparison rate between 0 and 100%.</p>}
      </div>
      <p className="mt-4 text-xs leading-5 text-neutral-600">1% of sale price, subject to a {dollars.format(minimum)} minimum, qualifying terms and written agreement. Listing-side fees only. Buyer-agent compensation, concessions, and closing expenses are separate. All compensation is negotiable.</p>
    </div>
  );
}
