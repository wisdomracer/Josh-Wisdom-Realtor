"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { agentEmail, agentPhone, agentPhoneHref, agentTextHref, buildLeadEmailHref } from "../lib/site";
import { getLeadSource, trackEvent } from "../lib/tracking";

type SellerOptionsFormProps = {
  source: string;
};

type Status = "idle" | "sending" | "sent" | "error";

const submissionTimeoutMs = 20_000;

const conditionOptions = ["Move-in ready", "Some updates needed", "Major repairs needed", "Unsure"] as const;
const timelineOptions = ["As soon as possible", "Within 30 days", "One to three months", "More than three months", "Just researching"] as const;
const interestOptions = ["Compare all options", "Traditional listing", "As-is listing", "Cash offer", "Unsure"] as const;

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  propertyAddress: "",
  propertyCondition: "",
  preferredTimeline: "",
  primaryInterest: "",
  deadline: "",
  message: "",
  company: ""
};

function fieldClassName(hasError: boolean) {
  return `h-14 border px-4 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold ${
    hasError ? "border-red-300 bg-red-50/60" : "border-neutral-200"
  }`;
}

export function SellerOptionsForm({ source }: SellerOptionsFormProps) {
  const started = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState(initialForm);

  const fallbackEmailHref = buildLeadEmailHref("Selling options review request", [
    ["Name", form.fullName],
    ["Phone", form.phone],
    ["Email", form.email],
    ["Property address", form.propertyAddress],
    ["Property condition", form.propertyCondition],
    ["Preferred timeline", form.preferredTimeline],
    ["Primary interest", form.primaryInterest],
    ["Important date or deadline", form.deadline],
    ["Message / details", form.message],
    ["Website page", source]
  ]);

  function trackStart() {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { source, context: "seller_options", form: "seller_options_review" });
  }

  function updateField<K extends keyof typeof initialForm>(key: K, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Enter your full name.";
    if (!form.phone.trim()) nextErrors.phone = "Enter a phone number so Josh can follow up.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!form.propertyAddress.trim()) nextErrors.propertyAddress = "Enter the property address.";
    if (!form.propertyCondition) nextErrors.propertyCondition = "Choose the current condition.";
    if (!form.preferredTimeline) nextErrors.preferredTimeline = "Choose your preferred timeline.";
    if (!form.primaryInterest) nextErrors.primaryInterest = "Choose your main interest.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      trackEvent("form_error", { source, context: "seller_options", field_count: Object.keys(nextErrors).length });
      return false;
    }

    return true;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    if (!validate()) return;

    setStatus("sending");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), submissionTimeoutMs);

    try {
      const leadSource = getLeadSource(source);
      trackEvent("lead_submit_attempt", { source, context: "seller_options" });

      const response = await fetch("/api/valuation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          fullName: form.fullName,
          name: form.fullName,
          phone: form.phone,
          email: form.email,
          address: form.propertyAddress,
          propertyCondition: form.propertyCondition,
          timeline: form.preferredTimeline,
          primaryInterest: form.primaryInterest,
          deadline: form.deadline,
          notes: form.message,
          source: leadSource,
          context: "seller_options",
          company: form.company
        })
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error || "Unable to submit the request.");
      }

      trackEvent("form_submit", { source, context: "seller_options", form: "seller_options_review" });
      trackEvent("lead_submit", { source, context: "seller_options", form: "seller_options_review" });
      setStatus("sent");
      setForm(initialForm);
    } catch (submissionError) {
      setStatus("error");
      setErrors({
        form:
          submissionError instanceof DOMException && submissionError.name === "AbortError"
            ? "The secure request timed out. Please try again, or call, text, or email Josh directly."
            : submissionError instanceof Error
              ? submissionError.message
              : `The request did not go through. Please email ${agentEmail} or try again.`
      });
      trackEvent("form_error", { source, context: "seller_options", reason: "submission_failed" });
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  return (
    <form
      id="seller-options-form"
      onSubmit={submit}
      onFocusCapture={trackStart}
      noValidate
      className="border border-neutral-200 bg-white p-5 shadow-luxury md:p-8"
    >
      <div className="flex items-start justify-between gap-6 border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Private Selling-Options Review</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Request Your Selling-Options Review</h2>
          <p className="mt-3 max-w-2xl leading-7 text-neutral-600">
            Josh reviews the address, condition, equity, timing, and practical tradeoffs so you can compare a traditional listing, an as-is MLS listing, and a direct cash offer without pressure.
          </p>
        </div>
        <Check className="hidden shrink-0 text-gold md:block" size={28} aria-hidden="true" />
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
          />
        </label>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Full Name *
          <input
            value={form.fullName}
            maxLength={120}
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "seller-options-fullName-error" : undefined}
            placeholder="Your full name"
            onChange={(event) => updateField("fullName", event.target.value)}
            className={fieldClassName(Boolean(errors.fullName))}
          />
          {errors.fullName ? (
            <span id="seller-options-fullName-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.fullName}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Phone Number *
          <input
            type="tel"
            value={form.phone}
            maxLength={40}
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "seller-options-phone-error" : undefined}
            placeholder="(832) 555-0123"
            onChange={(event) => updateField("phone", event.target.value)}
            className={fieldClassName(Boolean(errors.phone))}
          />
          {errors.phone ? (
            <span id="seller-options-phone-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.phone}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Email Address
          <input
            type="email"
            value={form.email}
            maxLength={254}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "seller-options-email-error" : undefined}
            placeholder="you@example.com"
            onChange={(event) => updateField("email", event.target.value)}
            className={fieldClassName(Boolean(errors.email))}
          />
          {errors.email ? (
            <span id="seller-options-email-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.email}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Property Address *
          <input
            value={form.propertyAddress}
            maxLength={240}
            autoComplete="street-address"
            required
            aria-invalid={Boolean(errors.propertyAddress)}
            aria-describedby={errors.propertyAddress ? "seller-options-address-error" : undefined}
            placeholder="Street address"
            onChange={(event) => updateField("propertyAddress", event.target.value)}
            className={fieldClassName(Boolean(errors.propertyAddress))}
          />
          {errors.propertyAddress ? (
            <span id="seller-options-address-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.propertyAddress}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Property Condition *
          <select
            value={form.propertyCondition}
            required
            aria-invalid={Boolean(errors.propertyCondition)}
            aria-describedby={errors.propertyCondition ? "seller-options-condition-error" : undefined}
            onChange={(event) => updateField("propertyCondition", event.target.value)}
            className={fieldClassName(Boolean(errors.propertyCondition))}
          >
            <option value="">Select condition</option>
            {conditionOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.propertyCondition ? (
            <span id="seller-options-condition-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.propertyCondition}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Preferred Timeline *
          <select
            value={form.preferredTimeline}
            required
            aria-invalid={Boolean(errors.preferredTimeline)}
            aria-describedby={errors.preferredTimeline ? "seller-options-timeline-error" : undefined}
            onChange={(event) => updateField("preferredTimeline", event.target.value)}
            className={fieldClassName(Boolean(errors.preferredTimeline))}
          >
            <option value="">Select timeline</option>
            {timelineOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.preferredTimeline ? (
            <span id="seller-options-timeline-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.preferredTimeline}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
          Primary Interest *
          <select
            value={form.primaryInterest}
            required
            aria-invalid={Boolean(errors.primaryInterest)}
            aria-describedby={errors.primaryInterest ? "seller-options-interest-error" : undefined}
            onChange={(event) => updateField("primaryInterest", event.target.value)}
            className={fieldClassName(Boolean(errors.primaryInterest))}
          >
            <option value="">Select interest</option>
            {interestOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.primaryInterest ? (
            <span id="seller-options-interest-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.primaryInterest}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 md:col-span-2">
          Important Date or Deadline
          <input
            value={form.deadline}
            maxLength={120}
            placeholder="Auction date, move date, probate deadline, loan deadline, or other date"
            onChange={(event) => updateField("deadline", event.target.value)}
            className={fieldClassName(Boolean(errors.deadline))}
          />
        </label>

        <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 md:col-span-2">
          Message / Details
          <textarea
            value={form.message}
            maxLength={2000}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "seller-options-message-error" : undefined}
            placeholder="Share repairs, equity questions, property concerns, or the route you are leaning toward."
            onChange={(event) => updateField("message", event.target.value)}
            className={`min-h-32 resize-y border px-4 py-3 text-base font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold ${
              errors.message ? "border-red-300 bg-red-50/60" : "border-neutral-200"
            }`}
          />
          {errors.message ? (
            <span id="seller-options-message-error" className="text-sm font-normal normal-case tracking-normal text-red-700">
              {errors.message}
            </span>
          ) : null}
        </label>
      </div>

      {errors.form ? (
        <div role="alert" className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">{errors.form}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            <a className="font-bold underline" href={agentPhoneHref}>
              Call {agentPhone}
            </a>
            <a className="font-bold underline" href={agentTextHref}>
              Text Josh
            </a>
            <a
              className="font-bold underline"
              href={fallbackEmailHref}
              onClick={() => trackEvent("click_email", { placement: "seller_options_fallback", source })}
            >
              Email this request
            </a>
          </p>
        </div>
      ) : null}

      {status === "sent" ? (
        <div role="status" className="mt-6 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <p className="font-semibold">Request received. Josh will review the options and follow up personally.</p>
          <p className="mt-2">
            No obligation to list or sell. Josh is reviewing the property so you can compare the routes with real numbers.
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending" || status === "sent"}
          className="inline-flex min-h-14 items-center justify-center gap-2 bg-ink px-6 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-gold hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Sending..." : status === "sent" ? "Request Received" : "Request My Property Review"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        <p className="text-sm leading-6 text-neutral-500">
          By submitting, you authorize Josh Wisdom to contact you regarding this request by phone, email or text.
          Submitting this form does not create a brokerage relationship or require you to list or sell your property.
        </p>
      </div>

      <div className="mt-6 border-t border-neutral-200 pt-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Notices</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          <a href="/trust/privacy" className="underline-offset-4 hover:underline">
            Privacy Policy
          </a>
          <a href="/trust/terms" className="underline-offset-4 hover:underline">
            Terms
          </a>
          <a href="https://www.trec.texas.gov/forms/consumer-protection-notice" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            Consumer Protection Notice
          </a>
          <a href="https://www.trec.texas.gov/forms/information-about-brokerage-services" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            Information About Brokerage Services
          </a>
        </div>
      </div>
    </form>
  );
}
