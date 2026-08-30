import Link from "next/link";
import {
  agentEmail,
  agentPhone,
  agentPhoneHref,
  agentTextHref,
  brokerageAddress,
  complianceConfig,
  consultationFormHref,
  valuationFormHref
} from "../lib/site";
import { TrackedLink } from "./TrackedLink";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-14 text-sm text-white/65 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.1fr_0.7fr_0.8fr]">
        <div>
          <Link href="/" className="text-sm font-semibold uppercase tracking-[0.28em] text-white">
            Josh Wisdom
          </Link>
          <p className="mt-4 max-w-xl leading-7">
            Luxury listing strategy, private seller representation, and property-specific buyer guidance for The Woodlands and North Houston.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <div className="mt-3 grid gap-2">
            <Link href="/sell-with-josh">Sell with Josh</Link>
            <Link href="/the-woodlands-realtor">The Woodlands Realtor</Link>
            <Link href="/luxury-home-marketing">Luxury home marketing</Link>
            <Link href="/buying-a-home-the-woodlands">Buying in The Woodlands</Link>
            <Link href={valuationFormHref}>Private home valuation</Link>
            <Link href="/seller-options">Selling options review</Link>
            <Link href="/seller-net-proceeds-calculator-the-woodlands">Seller net calculator</Link>
            <Link href="/communities">Communities</Link>
            <Link href="/market-insights">Market insights</Link>
            <Link href="/the-woodlands-events">Local events</Link>
            <Link href="/about-josh">About Josh</Link>
            <Link href="/contact">Contact Josh</Link>
          </div>
        </div>
        <div>
          <TrackedLink href={consultationFormHref} eventName="click_listing_consultation" eventParams={{ placement: "site_footer" }} className="font-semibold text-white">Private Consultation</TrackedLink>
          <p className="mt-3"><TrackedLink className="inline-flex min-h-7 items-center" href={agentPhoneHref} eventName="click_call" eventParams={{ placement: "site_footer" }}>{agentPhone}</TrackedLink></p>
          <p><TrackedLink className="inline-flex min-h-7 items-center" href={agentTextHref} eventName="click_text" eventParams={{ placement: "site_footer" }}>{`Text ${agentPhone}`}</TrackedLink></p>
          <p><TrackedLink className="inline-flex min-h-7 items-center" href={`mailto:${agentEmail}`} eventName="click_email" eventParams={{ placement: "site_footer" }}>{agentEmail}</TrackedLink></p>
          <p className="mt-4 leading-6">Sponsoring broker: {complianceConfig.sponsoringBrokerName}</p>
          <p className="leading-6">{brokerageAddress}</p>
          {complianceConfig.licenseInfo ? <p className="leading-6">{complianceConfig.licenseInfo}</p> : null}
          {complianceConfig.harProfileUrl || complianceConfig.googleBusinessProfileUrl ? (
            <div className="mt-3 flex flex-wrap gap-4 font-semibold text-white">
              {complianceConfig.harProfileUrl ? (
                <TrackedLink href={complianceConfig.harProfileUrl} eventName="click_har_profile" eventParams={{ placement: "site_footer" }} target="_blank" rel="noopener noreferrer">HAR profile</TrackedLink>
              ) : null}
              {complianceConfig.googleBusinessProfileUrl ? (
                <TrackedLink href={complianceConfig.googleBusinessProfileUrl} eventName="click_google_reviews" eventParams={{ placement: "site_footer" }} target="_blank" rel="noopener noreferrer">
                  Google business profile
                </TrackedLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs md:flex-row md:items-center md:justify-between">
        <p>© 2026 Josh Wisdom Realtor · Equal Housing Opportunity. Information should be independently verified.</p>
        <div className="flex flex-wrap gap-4 font-semibold text-white">
          <Link href="/trust/privacy">Privacy</Link>
          <Link href="/trust/terms">Terms</Link>
          <Link href="/trust/accessibility">Accessibility</Link>
          <Link href="/trust/analytics-disclosure">Analytics</Link>
          <Link href="/trust/media-credits">Media Credits</Link>
          <Link href="/trust/seller-process">Seller Process</Link>
          <Link href="/answers">Realtor Answers</Link>
          <a href={complianceConfig.consumerProtectionNoticeUrl} target="_blank" rel="noopener noreferrer">
            TREC Consumer Protection Notice
          </a>
          <a href={complianceConfig.informationAboutBrokerageServicesUrl} target="_blank" rel="noopener noreferrer">
            TREC Information About Brokerage Services
          </a>
        </div>
      </div>
    </footer>
  );
}
