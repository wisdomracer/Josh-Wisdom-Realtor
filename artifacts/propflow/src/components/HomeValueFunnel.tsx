"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { agentEmail, agentPhone, agentPhoneHref, agentTextHref, buildLeadEmailHref } from "../lib/site";
import { getLeadSource, trackEvent } from "../lib/tracking";

type FunnelProps = {
  source: string;
};

type Status = "idle" | "sending" | "error";

const submissionTimeoutMs = 20_000;

const steps = ["Address", "Condition", "Timeline", "Contact"] as const;

export function HomeValueFunnel({ source }: FunnelProps) {
  const hasTrackedStart = useRef(false);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    address: "",
    propertyType: "",
    condition: "",
    timeline: "",
    priceRange: "",
    name: "",
    email: "",
    phone: "",
    contactPreference: "",
    notes: "",
    company: ""
  });

  const progress = useMemo(() => Math.round(((step + 1) / steps.length) * 100), [step]);

  useEffect(() => {
    if (step > 0) stepHeadingRef.current?.focus();
  }, [step]);
  const fallbackEmailHref = buildLeadEmailHref("Private Woodlands home value request", [
    ["Name", form.name],
    ["Email", form.email],
    ["Phone", form.phone],
    ["Property address", form.address],
    ["Property type", form.propertyType],
    ["Condition", form.condition],
    ["Timeline", form.timeline],
    ["Estimated property value", form.priceRange],
    ["Preferred follow-up", form.contactPreference],
    ["Notes", form.notes],
    ["Website page", source]
  ]);

  function canContinue() {
    if (step === 0) return Boolean(form.address.trim() && form.propertyType);
    if (step === 1) return Boolean(form.condition);
    if (step === 2) return Boolean(form.timeline);
    return Boolean(
      form.name.trim() &&
        form.email.trim() &&
        ((form.contactPreference !== "Phone call" && form.contactPreference !== "Text message") || form.phone.trim())
    );
  }

  function next() {
    setError("");
    if (!canContinue()) {
      setError("Please complete this step before continuing.");
      return;
    }
    trackEvent("valuation_step_complete", { source, step: steps[step] });
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function trackStart() {
    if (hasTrackedStart.current) return;
    hasTrackedStart.current = true;
    trackEvent("form_start", { source, context: "seller", form: "valuation_funnel" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!canContinue()) {
      setError(
        (form.contactPreference === "Phone call" || form.contactPreference === "Text message") && !form.phone.trim()
          ? `Add a phone number so Josh can follow up by ${form.contactPreference === "Phone call" ? "phone" : "text"}.`
          : "Name and email are required so Josh can send the valuation next steps."
      );
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), submissionTimeoutMs);
    try {
      const leadSource = getLeadSource(source);
      trackEvent("valuation_request_attempt", { source });

      const response = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ ...form, context: "seller", source: leadSource })
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error || "Unable to submit the valuation request.");
      }

      trackEvent("valuation_request", { source });
      trackEvent("form_submit", { source, context: "seller", form: "valuation_funnel" });
      trackEvent("lead_submit", { source, context: "seller", form: "valuation_funnel" });
      window.location.href = `/home-value-request-received?source=${encodeURIComponent(source)}`;
    } catch (submissionError) {
      setStatus("error");
      setError(
        submissionError instanceof DOMException && submissionError.name === "AbortError"
          ? "The secure request timed out. Please try again, or call, text, or email Josh directly."
          : submissionError instanceof Error
          ? submissionError.message
          : `The request did not go through. Please email ${agentEmail} or try again.`
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  return (
    <form
      id="valuation-form"
      onSubmit={submit}
      onFocusCapture={trackStart}
      className="border border-neutral-200 bg-white p-5 shadow-luxury md:p-8"
    >
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold" aria-live="polite">Step {step + 1} of 4</p>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">{steps[step]}</p>
        </div>
        <div className="h-1 bg-neutral-100" role="progressbar" aria-label="Valuation request progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1}>
          <div className="h-1 bg-gold transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
          />
        </label>
      </div>

      {step === 0 ? (
        <div className="grid gap-5">
          <div>
            <h2 ref={stepHeadingRef} tabIndex={-1} className="text-3xl font-semibold tracking-tight">What property should Josh review?</h2>
            <p className="mt-3 leading-7 text-neutral-600">
              Start with the address and property type so the review can use the right village, property format, competing homes, and seller context.
            </p>
          </div>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            Property Address
            <input
              value={form.address}
              maxLength={240}
              autoComplete="street-address"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "valuation-error" : undefined}
              placeholder="Street address in The Woodlands area"
              onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
              className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            Property Type
            <select
              value={form.propertyType}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "valuation-error" : undefined}
              onChange={(event) => setForm((current) => ({ ...current, propertyType: event.target.value }))}
              className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            >
              <option value="">Select property type</option>
              <option>Single-family home</option>
              <option>Estate or custom home</option>
              <option>Townhome</option>
              <option>Condominium</option>
              <option>Acreage property</option>
              <option>Other</option>
            </select>
          </label>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-5">
          <div>
            <h2 ref={stepHeadingRef} tabIndex={-1} className="text-3xl font-semibold tracking-tight">How would you describe the property?</h2>
            <p className="mt-3 leading-7 text-neutral-600">
              Condition changes pricing strategy, preparation advice, photography timing, and likely buyer objections.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Recently updated", "Well maintained", "Some updates needed", "Significant work anticipated"].map((condition) => (
              <button
                key={condition}
                type="button"
                aria-pressed={form.condition === condition}
                onClick={() => setForm((current) => ({ ...current, condition }))}
                className={`flex min-h-16 items-center justify-between border p-4 text-left font-semibold transition ${
                  form.condition === condition ? "border-gold bg-bone" : "border-neutral-200 hover:border-gold"
                }`}
              >
                {condition}
                {form.condition === condition ? <Check size={18} className="text-gold" /> : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-5">
          <div>
            <h2 ref={stepHeadingRef} tabIndex={-1} className="text-3xl font-semibold tracking-tight">When are you thinking about selling?</h2>
            <p className="mt-3 leading-7 text-neutral-600">
              Timing helps shape whether the next step should be pricing, preparation, private consultation, or a launch plan.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Timeline
              <select
                value={form.timeline}
                required
                onChange={(event) => setForm((current) => ({ ...current, timeline: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              >
                <option value="">Select</option>
                <option>Selling within 90 days</option>
                <option>Selling within 3 to 6 months</option>
                <option>Selling within 6 to 12 months</option>
                <option>Evaluating options</option>
                <option>Considering private or off-market representation</option>
              </select>
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Estimated Value
              <select
                value={form.priceRange}
                onChange={(event) => setForm((current) => ({ ...current, priceRange: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              >
                <option value="">Select</option>
                <option>Under $500k</option>
                <option>$500k-$900k</option>
                <option>$900k-$1.5M</option>
                <option>$1.5M+</option>
              </select>
            </label>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-5">
          <div>
            <h2 ref={stepHeadingRef} tabIndex={-1} className="text-3xl font-semibold tracking-tight">Where should Josh send the next steps?</h2>
            <p className="mt-3 leading-7 text-neutral-600">
              This is positioned as a local pricing conversation, not a generic automated estimate.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Name
              <input
                value={form.name}
                maxLength={120}
                required
                autoComplete="name"
                placeholder="Your name"
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Email
              <input
                type="email"
                value={form.email}
                maxLength={254}
                required
                autoComplete="email"
                placeholder="you@example.com"
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Phone
              <input
                type="tel"
                value={form.phone}
                maxLength={40}
                autoComplete="tel"
                placeholder="(832) 555-0123"
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
              Preferred Follow-Up
              <select
                value={form.contactPreference}
                onChange={(event) => setForm((current) => ({ ...current, contactPreference: event.target.value }))}
                className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              >
                <option value="">No preference</option>
                <option>Email</option>
                <option>Phone call</option>
                <option>Text message</option>
              </select>
            </label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 sm:col-span-2">
              Helpful Context
              <textarea
                value={form.notes}
                maxLength={2000}
                placeholder="Recent updates, repairs, preferred timeline, or questions"
                onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                className="min-h-28 resize-y border border-neutral-200 px-4 py-3 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              />
            </label>
          </div>
          <p className="text-sm leading-6 text-neutral-500">
            By submitting, you agree that Josh may contact you about this request. Selecting text message permits a reply by SMS; consent is not a condition of service. Message and data rates may apply. See the <a className="underline" href="/trust/privacy">privacy policy</a>.
          </p>
        </div>
      ) : null}

      {error ? (
        <div id="valuation-error" role="alert" className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">{error}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            <a className="font-bold underline" href={agentPhoneHref}>Call {agentPhone}</a>
            <a className="font-bold underline" href={agentTextHref}>Text Josh</a>
            <a
              className="font-bold underline"
              href={fallbackEmailHref}
              onClick={() => trackEvent("click_email", { placement: "valuation_funnel_fallback", source })}
            >
              Email this request
            </a>
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={step === 0 || status === "sending"}
          onClick={() => setStep((current) => Math.max(current - 1, 0))}
          className="inline-flex h-12 items-center justify-center gap-2 border border-neutral-200 px-5 text-xs font-bold uppercase tracking-[0.18em] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft size={16} /> Back
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-gold hover:text-black"
          >
            Continue <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-gold hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "sending" ? "Sending..." : "Request Custom Valuation"} <ArrowRight size={16} />
          </button>
        )}
      </div>

      <div className="mt-6 border-t border-neutral-200 pt-5">
        <p className="text-center text-sm leading-6 text-neutral-500">
          Prefer a direct conversation? Contact Josh without completing the form.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold uppercase tracking-[0.12em]">
          <a
            href={agentPhoneHref}
            onClick={() => trackEvent("click_call", { placement: "valuation_funnel_direct", source })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Call
          </a>
          <a
            href={agentTextHref}
            onClick={() => trackEvent("click_text", { placement: "valuation_funnel_direct", source })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Text
          </a>
          <a
            href={fallbackEmailHref}
            onClick={() => trackEvent("click_email", { placement: "valuation_funnel_direct", source })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Email
          </a>
        </div>
      </div>
    </form>
  );
}
