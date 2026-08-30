"use client";

import { Calendar, Home, MessageSquare, Phone } from "lucide-react";
import { agentPhone, agentPhoneHref, agentTextHref, calendarUrl, valuationFormHref } from "../lib/site";
import { trackEvent } from "../lib/tracking";

export function StickyConversionBar() {
  return (
    <aside
      aria-label="Primary contact actions"
      className="fixed inset-x-3 z-40 border border-neutral-200 bg-white/95 p-2 shadow-2xl backdrop-blur md:hidden"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className={`grid gap-2 md:flex ${calendarUrl === "/#contact" ? "grid-cols-3" : "grid-cols-4"}`}>
        <a
          href={agentPhoneHref}
          onClick={() => trackEvent("click_call", { placement: "sticky_bar" })}
          className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-gold hover:text-black md:px-5"
          aria-label={`Call Josh Wisdom Realtor at ${agentPhone}`}
        >
          <Phone size={16} />
          <span>Call</span>
        </a>
        <a
          href={agentTextHref}
          onClick={() => trackEvent("click_text", { placement: "sticky_bar" })}
          className="inline-flex h-12 items-center justify-center gap-2 border border-ink px-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.12em] transition hover:border-gold hover:text-gold md:px-5"
          aria-label={`Text Josh Wisdom Realtor at ${agentPhone}`}
        >
          <MessageSquare size={16} />
          <span>Text</span>
        </a>
        <a
          href={valuationFormHref}
          onClick={() => {
            trackEvent("click_home_value", { placement: "sticky_bar" });
            trackEvent("sticky_cta_click", { cta: "home_value" });
          }}
          className="inline-flex h-12 items-center justify-center gap-2 border border-neutral-200 px-3 text-center text-[0.68rem] font-bold uppercase tracking-[0.12em] transition hover:border-gold hover:text-gold md:px-5"
        >
          <Home size={16} />
          <span>Form</span>
        </a>
        {calendarUrl !== "/#contact" ? (
          <a
            href={calendarUrl}
            onClick={() => trackEvent("click_listing_consultation", { placement: "sticky_bar", configured: true })}
            className="inline-flex h-12 items-center justify-center gap-2 border border-neutral-200 px-2 text-center text-[0.64rem] font-bold uppercase tracking-[0.1em] transition hover:border-gold hover:text-gold"
            aria-label="Book a private listing consultation with Josh Wisdom Realtor"
          >
            <Calendar size={16} />
            <span>Book</span>
          </a>
        ) : null}
      </div>
    </aside>
  );
}
