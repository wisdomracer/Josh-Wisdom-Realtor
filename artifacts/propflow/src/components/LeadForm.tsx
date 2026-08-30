"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { agentEmail, agentPhone, agentPhoneHref, agentTextHref, buildLeadEmailHref } from "../lib/site";
import { getLeadSource, trackEvent } from "../lib/tracking";

type LeadFormProps = {
  source: string;
  compact?: boolean;
  context?: "seller" | "buyer" | "guide" | "consultation";
};

type Status = "idle" | "sending" | "sent" | "error";

const submissionTimeoutMs = 20_000;

const contactFields = [
  {
    key: "name",
    label: "Name",
    type: "text",
    placeholder: "Your name",
    autoComplete: "name",
    required: true
  },
  {
    key: "email",
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
    required: true
  },
  {
    key: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "(832) 555-0123",
    autoComplete: "tel",
    required: false
  }
] as const;

const sellerPropertyFields = [
  {
    key: "address",
    label: "Property Address",
    type: "text",
    placeholder: "Property street address",
    autoComplete: "street-address",
    required: true
  },
  {
    key: "neighborhood",
    label: "Neighborhood / Community",
    type: "text",
    placeholder: "Carlton Woods, Creekside Park, Spring, Tomball...",
    autoComplete: "address-level2",
    required: false
  }
] as const;

const buyerAreaField = {
  key: "neighborhood",
  label: "Preferred Area / Community",
  type: "text",
  placeholder: "Carlton Woods, East Shore, Creekside Park...",
  autoComplete: "address-level2",
  required: false
} as const;

export function LeadForm({ source, compact = false, context = "seller" }: LeadFormProps) {
  const hasTrackedStart = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    propertyType: "",
    neighborhood: "",
    timeline: "",
    priceRange: "",
    contactPreference: "",
    notes: "",
    company: ""
  });
  const fields =
    context === "seller"
      ? [...contactFields, ...sellerPropertyFields]
      : context === "buyer"
        ? [...contactFields, buyerAreaField]
        : contactFields;
  const fallbackEmailHref = buildLeadEmailHref(
    context === "buyer"
      ? "Woodlands-area buyer inquiry"
      : context === "guide"
        ? "Woodlands seller guide request"
        : context === "consultation"
          ? "Private Woodlands real estate consultation"
          : "Private Woodlands home value request",
    [
      ["Name", form.name],
      ["Email", form.email],
      ["Phone", form.phone],
      [context === "buyer" ? "Preferred area" : "Property address", context === "buyer" ? form.neighborhood : form.address],
      ["Property type", context === "seller" ? form.propertyType : undefined],
      ["Neighborhood / community", context === "buyer" ? undefined : form.neighborhood],
      ["Timeline", form.timeline],
      [context === "buyer" ? "Target price" : "Estimated property value", form.priceRange],
      ["Preferred follow-up", form.contactPreference],
      ["Notes", form.notes],
      ["Website page", source]
    ]
  );

  function trackStart() {
    if (hasTrackedStart.current) return;
    hasTrackedStart.current = true;
    trackEvent("form_start", { source, context });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || (context === "seller" && (!form.address.trim() || !form.propertyType.trim()))) {
      setError(context === "seller" ? "Name, email, property address, and property type are required." : "Name and email are required.");
      return;
    }
    if ((form.contactPreference === "Phone call" || form.contactPreference === "Text message") && !form.phone.trim()) {
      setError(`Add a phone number so Josh can follow up by ${form.contactPreference === "Phone call" ? "phone" : "text"}.`);
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), submissionTimeoutMs);
    try {
      const leadSource = getLeadSource(source);
      trackEvent("lead_submit_attempt", { source, context });
      if (context === "seller") trackEvent("valuation_request_attempt", { source });

      const response = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ ...form, context, source: leadSource })
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error || "Unable to submit the request.");
      }

      trackEvent("form_submit", { source, context });
      trackEvent("lead_submit", { source, context });
      if (context === "seller") trackEvent("valuation_request", { source });

      if (context === "seller") {
        window.location.assign(`/home-value-request-received?source=${encodeURIComponent(source)}`);
        return;
      }

      setStatus("sent");
      setForm({ name: "", email: "", phone: "", address: "", propertyType: "", neighborhood: "", timeline: "", priceRange: "", contactPreference: "", notes: "", company: "" });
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
      onSubmit={submit}
      onFocusCapture={trackStart}
      aria-describedby={`lead-privacy-${source}`}
      className={`grid gap-4 border border-neutral-200 bg-white ${compact ? "p-5" : "p-6 md:p-8"} shadow-luxury`}
    >
      <div className="border-b border-neutral-200 pb-4">
        <p className="text-sm font-semibold text-ink">
          {context === "seller" ? "Name, email, property address, and property type are required." : "Only name and email are required."}
        </p>
        <p className="mt-1 text-sm leading-6 text-neutral-500">
          {context === "seller" ? "Private request with no automated estimate or obligation." : "Private request with no obligation."}
        </p>
      </div>

      {fields.map((field) => (
        <label key={field.key} className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          {field.label}
          <input
            type={field.type}
            value={form[field.key]}
            maxLength={field.key === "email" ? 254 : field.key === "address" ? 240 : field.key === "neighborhood" ? 160 : field.key === "phone" ? 40 : 120}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            required={field.required}
            aria-required={field.required}
            onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
            className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
          />
        </label>
      ))}

      {context === "seller" ? (
        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Property Type
          <select
            required
            aria-required="true"
            className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            value={form.propertyType}
            onChange={(event) => setForm((current) => ({ ...current, propertyType: event.target.value }))}
          >
            <option value="">Select property type</option>
            <option>Single-family home</option>
            <option>Townhome or condominium</option>
            <option>Luxury or estate home</option>
            <option>Acreage property</option>
            <option>Other residential property</option>
          </select>
        </label>
      ) : null}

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

      <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
        {context === "buyer"
          ? "Search Priorities / Questions"
          : context === "guide"
            ? "What Would Be Most Useful?"
            : context === "consultation"
              ? "How Can Josh Help?"
              : "Biggest Question / Notes"}
        <textarea
          value={form.notes}
          maxLength={2000}
          placeholder={
            context === "buyer"
              ? "Home style, location, timing, must-haves, or questions"
              : context === "guide"
                ? "Pricing, preparation, timing, or the resource you need"
                : context === "consultation"
                  ? "Selling, buying, relocating, timing, or the decision you are working through"
                : "Pricing, timing, preparation, repairs, privacy, or anything Josh should know"
          }
          onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
          className="min-h-28 resize-y border border-neutral-200 px-4 py-3 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          {context === "buyer" ? "Move Timeline" : "Timeline"}
          <select
            className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            value={form.timeline}
            onChange={(event) => setForm((current) => ({ ...current, timeline: event.target.value }))}
          >
            <option value="">Select</option>
            {(context === "buyer"
              ? ["As soon as possible", "1-3 months", "3-6 months", "6+ months", "Just researching"]
              : ["Immediately", "1-3 months", "3-6 months", "6+ months", "Researching value"]
            ).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        {context !== "guide" && context !== "consultation" ? (
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
            {context === "buyer" ? "Target Price" : "Estimated Property Value"}
            <select
              className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
              value={form.priceRange}
              onChange={(event) => setForm((current) => ({ ...current, priceRange: event.target.value }))}
            >
              <option value="">Select</option>
              <option>Under $500k</option>
              <option>$500k-$900k</option>
              <option>$900k-$1.5M</option>
              <option>$1.5M+</option>
            </select>
          </label>
        ) : null}

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Preferred Follow-Up
          <select
            className="h-14 border border-neutral-200 px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold"
            value={form.contactPreference}
            onChange={(event) => setForm((current) => ({ ...current, contactPreference: event.target.value }))}
          >
            <option value="">No preference</option>
            <option>Email</option>
            <option>Phone call</option>
            <option>Text message</option>
          </select>
        </label>
      </div>

      {error ? (
        <div role="alert" className="border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">{error}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            <a className="font-bold underline" href={agentPhoneHref}>Call {agentPhone}</a>
            <a className="font-bold underline" href={agentTextHref}>Text Josh</a>
            <a
              className="font-bold underline"
              href={fallbackEmailHref}
              onClick={() => trackEvent("click_email", { placement: "lead_form_fallback", source, context })}
            >
              Email this request
            </a>
          </p>
        </div>
      ) : null}
      {status === "sent" ? (
        <p role="status" className="text-sm font-semibold text-emerald-700">
          {context === "buyer"
            ? "Request received. Josh will follow up with local search guidance."
            : context === "guide"
              ? "Request received. Josh will follow up with the seller resource and next steps."
              : context === "consultation"
                ? "Request received. Josh will follow up for a private conversation."
              : "Request received. Josh will follow up with a private pricing conversation."}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending" || status === "sent"}
        className="mt-2 h-14 bg-ink text-xs font-bold uppercase tracking-[0.24em] text-white transition hover:bg-gold hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Request Received"
          : context === "buyer"
            ? "Request Search Guidance"
            : context === "guide"
              ? "Request Seller Guide"
              : context === "consultation"
                ? "Request Consultation"
              : "Request Home Value"}
      </button>

      <p id={`lead-privacy-${source}`} className="text-sm leading-6 text-neutral-500">
        {context === "buyer"
          ? "Private buyer or relocation inquiry for The Woodlands and Greater Houston. Your details are used to respond to this search request."
          : context === "guide"
            ? "Private seller resource request for Woodlands-area homeowners. Your details are used to respond to this guide request."
            : context === "consultation"
              ? "Private real estate inquiry for Woodlands-area buyers and sellers. Your details are used only to respond to this request."
            : "Private seller inquiry for The Woodlands, Tomball, and Greater Houston homeowners. Your details are used to respond to this valuation request."}
      </p>

      <div className="border-t border-neutral-200 pt-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Prefer direct contact?</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-bold uppercase tracking-[0.12em]">
          <a
            href={agentPhoneHref}
            onClick={() => trackEvent("click_call", { placement: "lead_form_direct", source, context })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Call
          </a>
          <a
            href={agentTextHref}
            onClick={() => trackEvent("click_text", { placement: "lead_form_direct", source, context })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Text
          </a>
          <a
            href={fallbackEmailHref}
            onClick={() => trackEvent("click_email", { placement: "lead_form_direct", source, context })}
            className="border border-neutral-200 px-2 py-3 transition hover:border-gold"
          >
            Email
          </a>
        </div>
      </div>
    </form>
  );
}
