"use client";

type TrackingParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
const firstTouchKey = "josh_wisdom_first_touch";
const lastTouchKey = "josh_wisdom_last_touch";

export const trackingEventNames = [
  "form_start",
  "form_submit",
  "lead_submit_attempt",
  "lead_submit",
  "form_error",
  "valuation_step_complete",
  "valuation_request_attempt",
  "valuation_request",
  "valuation_thank_you",
  "seller_net_calculator_start",
  "sticky_cta_click",
  "click_call",
  "click_text",
  "click_email",
  "click_home_value",
  "click_buyer_search",
  "click_seller_value",
  "click_listing_consultation",
  "click_contact_path",
  "click_neighborhood_page",
  "click_har_profile",
  "click_google_reviews",
  "seller_guide_download",
  "community_page_engagement",
  "market_report_engagement"
] as const;

export function captureLeadAttribution() {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const campaign = attributionKeys
    .map((key) => {
      const value = params.get(key);
      return value ? `${key}=${value}` : "";
    })
    .filter(Boolean)
    .join("&");
  let referrer = "";

  if (document.referrer) {
    try {
      referrer = new URL(document.referrer).hostname;
    } catch {
      referrer = "";
    }
  }

  const snapshot = [`landing_path=${window.location.pathname}`, campaign ? `campaign=${campaign}` : "", referrer ? `referrer=${referrer}` : ""]
    .filter(Boolean)
    .join(" | ");

  try {
    if (!window.sessionStorage.getItem(firstTouchKey)) {
      window.sessionStorage.setItem(firstTouchKey, snapshot);
    }
    window.sessionStorage.setItem(lastTouchKey, snapshot);
  } catch {
    // Attribution remains best-effort when storage is unavailable.
  }
}

export function getLeadSource(source: string) {
  if (typeof window === "undefined") {
    return source;
  }

  captureLeadAttribution();
  const details = [`source=${source}`, `path=${window.location.pathname}`];

  try {
    const firstTouch = window.sessionStorage.getItem(firstTouchKey);
    const lastTouch = window.sessionStorage.getItem(lastTouchKey);
    if (firstTouch) details.push(`first_touch=${firstTouch}`);
    if (lastTouch && lastTouch !== firstTouch) details.push(`last_touch=${lastTouch}`);
  } catch {
    // The explicit source and current path still provide useful attribution.
  }

  return details.join(" | ");
}

export function trackEvent(eventName: string, params: TrackingParams = {}) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new CustomEvent("josh-wisdom-conversion", { detail: { eventName, params } }));

  if (window.gtag) {
    window.gtag("event", eventName, params);
  }

  if (window.fbq) {
    window.fbq("trackCustom", eventName, params);
    if (eventName === "lead_submit" || eventName === "valuation_request") {
      window.fbq("track", "Lead", params);
    }
  }
}
