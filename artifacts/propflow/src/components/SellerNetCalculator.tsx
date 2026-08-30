"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { trackEvent } from "../lib/tracking";
import { calculateSellerNet, type SellerNetValues } from "../lib/seller-net";
import { TrackedLink } from "./TrackedLink";
import { valuationFormHref } from "../lib/site";

const initialValues: SellerNetValues = {
  salePrice: "",
  loanPayoff: "",
  compensationRate: "",
  sellerConcessions: "",
  preparationCosts: "",
  closingCosts: "",
  otherPayoffs: ""
};

const moneyFields: Array<{
  key: keyof SellerNetValues;
  label: string;
  help: string;
}> = [
  { key: "salePrice", label: "Expected Sale Price", help: "Use a price you want to test, not an automated estimate." },
  { key: "loanPayoff", label: "Estimated Mortgage Payoff", help: "Include other property-secured loans below if needed." },
  { key: "sellerConcessions", label: "Seller Concessions", help: "Buyer closing-cost contribution or negotiated credit." },
  { key: "preparationCosts", label: "Preparation / Repairs", help: "Work, staging, moving, or other seller-planned costs." },
  { key: "closingCosts", label: "Title, Tax, HOA & Other Closing Costs", help: "Enter a current estimate from the relevant professionals." },
  { key: "otherPayoffs", label: "Other Liens / Seller Obligations", help: "Only include amounts expected to be paid from closing proceeds." }
];

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function SellerNetCalculator() {
  const started = useRef(false);
  const [values, setValues] = useState(initialValues);

  const calculation = useMemo(() => calculateSellerNet(values), [values]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent("seller_net_calculator_start", { source: "seller-net-page" });
  }

  return (
    <div className="border border-neutral-200 bg-white p-5 shadow-luxury md:p-8" onFocusCapture={markStarted}>
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Planning Calculator</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">Estimate what may remain after the sale.</h2>
        </div>
        <Calculator className="shrink-0 text-gold" size={30} aria-hidden="true" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {moneyFields.slice(0, 2).map((field) => (
          <label key={field.key} className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
            {field.label}
            <span className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base font-semibold text-neutral-500">$</span>
              <input
                type="number"
                min="0"
                step="1000"
                inputMode="decimal"
                value={values[field.key]}
                aria-describedby={`${field.key}-help`}
                onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                className="h-14 w-full border border-neutral-200 pl-8 pr-4 text-base font-semibold normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </span>
            <span id={`${field.key}-help`} className="text-xs font-normal normal-case leading-5 tracking-normal text-neutral-500">{field.help}</span>
          </label>
        ))}

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500 sm:col-span-2">
          Brokerage Compensation From Seller Proceeds
          <span className="relative max-w-xs">
            <input
              type="number"
              min="0"
              max="100"
              step="0.1"
              inputMode="decimal"
              value={values.compensationRate}
              aria-describedby="compensationRate-help"
              onChange={(event) => setValues((current) => ({ ...current, compensationRate: event.target.value }))}
              className="h-14 w-full border border-neutral-200 px-4 pr-10 text-base font-semibold normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            />
            <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-base font-semibold text-neutral-500">%</span>
          </span>
          <span id="compensationRate-help" className="text-xs font-normal normal-case leading-5 tracking-normal text-neutral-500">
            No rate is assumed. Enter the seller-paid percentage in the applicable agreement or scenario you want to test.
          </span>
        </label>

        {moneyFields.slice(2).map((field) => (
          <label key={field.key} className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
            {field.label}
            <span className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base font-semibold text-neutral-500">$</span>
              <input
                type="number"
                min="0"
                step="500"
                inputMode="decimal"
                value={values[field.key]}
                aria-describedby={`${field.key}-help`}
                onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                className="h-14 w-full border border-neutral-200 pl-8 pr-4 text-base font-semibold normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </span>
            <span id={`${field.key}-help`} className="text-xs font-normal normal-case leading-5 tracking-normal text-neutral-500">{field.help}</span>
          </label>
        ))}
      </div>

      <div className="mt-8 bg-ink p-6 text-white" aria-live="polite">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-soft">Estimated Seller Net</p>
            <p className={`mt-3 text-4xl font-semibold tracking-tight md:text-5xl ${calculation.estimatedNet < 0 ? "text-red-300" : "text-white"}`}>
              {currency(calculation.estimatedNet)}
            </p>
          </div>
          <div className="text-sm leading-7 text-white/70">
            <p>Sale price: {currency(calculation.salePrice)}</p>
            <p>Compensation: -{currency(calculation.compensation)}</p>
            <p>Total entered deductions: -{currency(calculation.deductions)}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-3 border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <Info className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
        <p>
          Planning estimate only. Blank fields are treated as zero, not as proof that no cost applies. Your loan
          servicer, title or settlement provider, tax professional, attorney, and transaction documents determine the
          actual figures.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <TrackedLink
          href={valuationFormHref}
          eventName="click_home_value"
          eventParams={{ placement: "seller_net_calculator" }}
          className="inline-flex min-h-14 items-center justify-center gap-2 bg-gold px-6 text-xs font-bold uppercase tracking-[0.18em] text-black"
        >
          Request Property-Specific Value <ArrowRight size={17} aria-hidden="true" />
        </TrackedLink>
        <button
          type="button"
          onClick={() => setValues(initialValues)}
          className="min-h-14 border border-neutral-300 px-6 text-xs font-bold uppercase tracking-[0.18em]"
        >
          Clear Calculator
        </button>
      </div>
    </div>
  );
}
