import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { absoluteUrl, valuationFormHref } from "../../lib/site";

export const metadata: Metadata = {
  title: "Luxury Home Marketing in The Woodlands",
  description: "A property-specific marketing process for distinctive homes in The Woodlands, from preparation and media direction through launch, showing strategy, and negotiation.",
  alternates: { canonical: absoluteUrl("/luxury-home-marketing") },
  openGraph: { url: absoluteUrl("/luxury-home-marketing"), title: "Luxury Home Marketing | Josh Wisdom Realtor" }
};

const stages = [
  ["01", "Define the buyer and position", "Identify the property's setting, architecture, condition, improvements, privacy, daily function and real competitive alternatives before writing the story."],
  ["02", "Prepare for confidence", "Prioritize repairs, presentation, records, disclosures, access and property details that reduce uncertainty or materially improve the first impression."],
  ["03", "Direct the media", "Plan photography, image order, written narrative and any approved video around the property's strongest truthful distinctions."],
  ["04", "Coordinate the launch", "Align price, timing, distribution, showing instructions, privacy expectations and the first reporting checkpoint before public exposure."],
  ["05", "Read the response", "Evaluate showings, repeat interest, questions, competing inventory and offer quality together—then adjust only when the evidence supports it."],
  ["06", "Negotiate the complete result", "Compare probable net, financing, appraisal, inspection rights, concessions, timing, possession and certainty rather than focusing on headline price alone."]
];

export default function LuxuryHomeMarketingPage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />
      <section className="section-shell">
        <p className="eyebrow text-bronze">Luxury Home Marketing</p>
        <h1 className="editorial-heading mt-6 max-w-5xl text-5xl leading-[1.02] md:text-7xl">The property should lead the marketing plan.</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600">Distinctive homes require precise preparation, accurate media, controlled access, clear local context and an offer strategy designed around the seller's actual priorities.</p>
      </section>
      <section className="border-y border-stone-200 bg-white">
        <div className="section-shell grid gap-px bg-stone-200 md:grid-cols-2 lg:grid-cols-3">
          {stages.map(([number, title, copy]) => <article key={number} className="bg-white p-8"><p className="text-xs font-bold tracking-[.22em] text-bronze">{number}</p><h2 className="editorial-heading mt-10 text-3xl">{title}</h2><p className="mt-4 leading-7 text-neutral-600">{copy}</p></article>)}
        </div>
      </section>
      <section className="section-shell grid gap-10 md:grid-cols-2 md:items-center">
        <div><p className="eyebrow text-bronze">Marketing Proof</p><h2 className="editorial-heading mt-5 text-4xl md:text-6xl">Examples will be shown when the rights are confirmed.</h2></div>
        <p className="leading-8 text-neutral-600">Approved listing photography, campaign examples and performance context are still required from Josh. Until then, this page describes the process without presenting stock imagery as client work or promising unsupported capabilities.</p>
      </section>
      <section className="bg-ink text-white"><div className="section-shell text-center"><h2 className="editorial-heading text-5xl md:text-7xl">Begin with the home, not a template.</h2><Link href={valuationFormHref} className="button-primary mt-8">Request a Private Home Valuation <ArrowRight size={17} /></Link></div></section>
      <SiteFooter />
    </main>
  );
}
