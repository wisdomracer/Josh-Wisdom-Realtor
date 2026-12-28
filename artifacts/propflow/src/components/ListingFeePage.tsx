import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ListingFeeCalculator } from "./ListingFeeCalculator";
import { LeadForm } from "./LeadForm";
import { TrackedLink } from "./TrackedLink";
import { absoluteUrl, isPreviewDeployment, agentPhone, agentPhoneHref } from "../lib/site";
import { listingFeeEnabled, listingFeeMinimum, listingFeePath, listingFeeTomballPath } from "../lib/listing-fee";

const markets = {
  woodlands: { area: "The Woodlands", path: listingFeePath, otherPath: listingFeeTomballPath, otherArea: "Tomball", valuePath: "/the-woodlands-home-value", localTitle: "A Woodlands home needs a village-specific launch.", localCopy: "Carlton Woods estates, East Shore properties and Creekside Park homes face different buyer alternatives. Josh reviews the relevant comparable sales, architecture, condition, lot setting and current competition before recommending price and presentation. The listing fee is one part of the decision; the marketing plan should still fit the individual property.", insights: ["Review the comparable set at the village and property level.", "Plan photography, privacy and showing access before launch.", "Compare offers on financing, appraisal exposure, timing and net proceeds."], listingPath: "/the-woodlands-listing-agent" },
  tomball: { area: "Tomball", path: listingFeeTomballPath, otherPath: listingFeePath, otherArea: "The Woodlands", valuePath: "/tomball-home-value", localTitle: "A Tomball resale needs to compete with the right alternatives.", localCopy: "Tomball-area homes range from established neighborhoods and acreage to new construction near the Grand Parkway. Josh compares similar resale properties and considers relevant builder competition, incentives, lot characteristics and improvements before recommending a launch price. Custom acreage and distinctive properties require an individual marketing review.", insights: ["Compare resale pricing with relevant new-construction competition.", "Document property features, improvements, acreage and access.", "Evaluate concessions, financing and closing timing against the seller’s goals."], listingPath: "/tomball-listing-agent" }
} as const;

type Market = keyof typeof markets;

export function listingFeeMetadata(market: Market): Metadata {
  const m = markets[market];
  const title = `1% Listing Agent in ${m.area}, TX`;
  const description = `Compare a proposed 1% listing-side fee with Josh Wisdom at VIP Realty in ${m.area}. Explore potential savings, seller representation and a private property consultation.`;
  return { title, description, alternates: { canonical: absoluteUrl(m.path) },
    robots: { index: listingFeeEnabled && !isPreviewDeployment, follow: listingFeeEnabled && !isPreviewDeployment },
    openGraph: { title, description, url: absoluteUrl(m.path), type: "website" } };
}

const services = ["Property-specific pricing and preparation plan", "Photography and marketing plan agreed before launch", "MLS exposure and available listing distribution", "Showing coordination and market feedback", "Offer comparison and negotiation", "Contract-to-closing representation"];

export function ListingFeePage({ market }: { market: Market }) {
  if (!listingFeeEnabled) notFound();
  const m = markets[market];
  const source = "listing_fee_" + market;
  return <main className="bg-ivory text-ink">
    <SiteHeader />
    <section className="border-b border-stone-200 bg-ink text-white">
      <div className="section-shell grid gap-9 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <div>
          <p className="eyebrow text-[#dfc894]">Josh Wisdom · VIP Realty · {m.area}, Texas</p>
          <h1 className="editorial-heading mt-5 text-5xl leading-tight md:text-7xl">Sell your {m.area} home with a 1% listing fee.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">Personal seller representation, a property-specific marketing strategy and clear pricing. Keep more of your sale proceeds when the fee comparison favors you.</p>
          <TrackedLink href="#listing-consultation" eventName="click_listing_consultation" eventParams={{ source, placement: "hero" }} className="button-primary mt-7">Request a private listing consultation <ArrowRight size={17} aria-hidden="true"/></TrackedLink>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/70">1% listing-side fee for qualifying homes, $3,000 minimum, paid at closing under an agreed listing contract. Buyer-agent compensation and other closing costs are separate; all compensation is negotiable.</p>
        </div>
        <div className="text-ink"><ListingFeeCalculator source={source} minimum={listingFeeMinimum}/></div>
      </div>
    </section>
    <section className="section-shell grid gap-8 md:grid-cols-2">
      <div><p className="eyebrow text-bronze">What representation means</p><h2 className="editorial-heading mt-4 text-4xl">A considered plan from preparation to closing.</h2><p className="mt-4 leading-7 text-neutral-600">Agree on the scope, marketing expenses, and compensation before signing.</p><Link className="text-link mt-5" href="/sell-with-josh">Review the seller process <ArrowRight size={17} aria-hidden="true"/></Link></div>
      <ul className="grid gap-3">{services.map(service => <li key={service} className="flex gap-3 border-b border-stone-300 pb-3"><Check size={19} className="shrink-0 text-bronze" aria-hidden="true"/>{service}</li>)}</ul>
    </section>
    <section className="border-y border-stone-200 bg-white"><div className="section-shell grid gap-8 md:grid-cols-2">
      <div><p className="eyebrow text-bronze">Local strategy</p><h2 className="editorial-heading mt-4 text-4xl">{m.localTitle}</h2><p className="mt-5 leading-7 text-neutral-600">{m.localCopy}</p></div>
      <div><ul className="grid gap-4">{m.insights.map(insight => <li key={insight} className="border-b border-stone-200 pb-4">{insight}</li>)}</ul><Link className="text-link mt-5" href={m.listingPath}>Explore local listing strategy <ArrowRight size={17} aria-hidden="true"/></Link></div>
    </div></section>
    <section className="section-shell max-w-5xl">
      <h2 className="editorial-heading text-4xl">Listing fee questions</h2>
      <div className="mt-6 divide-y divide-stone-300">
        {[["Is 1% the total cost of selling?", "No. This is the listing-side fee only. Buyer-agent compensation, if offered, is separately negotiated, as are concessions and other closing costs."], ["Is there a minimum?", "The proposed minimum is $3,000. Eligibility, services and final fees must be confirmed in the written listing agreement."], ["Does a lower listing fee guarantee higher net proceeds?", "No. Sale price, repairs, credits, financing, timing and other costs all affect net proceeds. Compare the complete transaction, not just the fee."], ["What about photography and premium marketing?", "Josh will explain the proposed media, marketing scope and any additional costs during your consultation, before any agreement is signed."]].map(([q,a]) => <details key={q} className="py-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 leading-7 text-neutral-600">{a}</p></details>)}
      </div>
      <Link href="/seller-net-proceeds-calculator-the-woodlands" className="text-link mt-5">Estimate overall seller net proceeds <ArrowRight size={17} aria-hidden="true"/></Link>
    </section>
    <section id="listing-consultation" className="scroll-mt-24 border-t border-stone-300 bg-white"><div className="section-shell grid gap-8 lg:grid-cols-2">
      <div><h2 className="editorial-heading text-4xl md:text-5xl">Start with a private property review.</h2><p className="mt-4 leading-7 text-neutral-600">Discuss your desired timing, likely value, marketing plan, eligibility and potential net proceeds with Josh. No obligation to list.</p><TrackedLink href={agentPhoneHref} eventName="click_call" eventParams={{ source }} className="text-link mt-5">Call Josh: {agentPhone}</TrackedLink><p className="mt-6"><Link href={m.valuePath} className="text-link">Request a home valuation instead</Link></p><p className="mt-4"><Link href={m.otherPath} className="text-link">Selling in {m.otherArea}?</Link></p></div>
      <LeadForm source={source} context="seller" compact/>
    </div></section>
    <SiteFooter />
  </main>;
}
