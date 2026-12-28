import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialPageHeader, FinalSellerCta } from "../../components/EditorialPage";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { ListingFeeOffer } from "../../components/ListingFeeOffer";
import { absoluteUrl, getBreadcrumbSchema } from "../../lib/site";

const description = "Sell a distinctive home in The Woodlands with Josh Wisdom through property-specific pricing, preparation, presentation, launch, negotiation, and contract guidance.";
export const metadata: Metadata = { title: "Sell With Josh Wisdom", description, alternates: { canonical: absoluteUrl("/sell-with-josh") }, openGraph: { title: "Sell With Josh Wisdom | The Woodlands", description, url: absoluteUrl("/sell-with-josh") } };

const phases = [
  ["01", "Private property review", "Confirm the home, seller priorities, timing, improvements, condition, likely buyer, current alternatives and questions that could shape value or marketability."],
  ["02", "Pricing and position", "Build a relevant comparison set and explain how lot, setting, architecture, floor plan, condition, updates and active competition influence the launch range."],
  ["03", "Preparation plan", "Separate work that improves buyer confidence or presentation from projects that add cost, delay or uncertain return."],
  ["04", "Presentation and launch", "Coordinate approved media, factual property narrative, price, showing access, privacy, distribution and the first reporting checkpoint."],
  ["05", "Market response", "Read showing activity, repeated questions, buyer alternatives, new competition and offer quality together instead of reacting to one isolated comment."],
  ["06", "Negotiation and closing", "Compare probable net, financing, appraisal, inspection rights, concessions, timing and certainty, then manage the remaining contract milestones through handoff."]
];

const decisions = [
  ["Sell now or prepare first?", "Compare the cost, delay, buyer impact and risk of an as-is path with targeted preparation."],
  ["Public launch or controlled exposure?", "Define privacy, access, timing and exposure needs before selecting a marketing path."],
  ["Highest price or strongest expected outcome?", "Evaluate financing, contingencies, appraisal, inspections, concessions, possession and probability of closing."],
  ["Sell first or buy first?", "Model proceeds, timing, temporary occupancy, financing and fallback options before one closing controls the other."]
];

export default function SellWithJoshPage() {
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "Service", "@id": absoluteUrl("/sell-with-josh#service"), name: "Residential seller representation", provider: { "@id": absoluteUrl("/#agent") }, areaServed: ["The Woodlands", "North Houston", "Tomball", "Magnolia", "Spring"], description }, { "@type": "WebPage", "@id": absoluteUrl("/sell-with-josh#webpage"), url: absoluteUrl("/sell-with-josh"), name: "Sell With Josh Wisdom", description, about: { "@id": absoluteUrl("/sell-with-josh#service") } }, getBreadcrumbSchema("Sell With Josh", "/sell-with-josh")] };
  return <main className="bg-ivory text-ink"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><SiteHeader />
    <EditorialPageHeader current="Sell With Josh" eyebrow="Seller Representation" title="A deliberate sale starts before the home reaches the market." intro="Josh helps homeowners make the pricing, preparation, presentation, exposure, negotiation, and timing decisions that shape the complete result—not just the asking price." />
    <ListingFeeOffer />
    <section className="border-y border-stone-200 bg-ink text-white"><div className="section-shell"><p className="eyebrow text-[#dfc894]">The Seller Process</p><h2 className="editorial-heading mt-5 max-w-4xl text-4xl md:text-6xl">Six connected phases. One property-specific strategy.</h2><div className="mt-12 grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">{phases.map(([number,title,copy]) => <article key={number} className="min-h-80 bg-ink p-8"><p className="text-xs font-bold tracking-[.22em] text-[#dfc894]">{number}</p><h3 className="editorial-heading mt-12 text-3xl">{title}</h3><p className="mt-5 leading-7 text-white/70">{copy}</p></article>)}</div></div></section>
    <section className="section-shell"><p className="eyebrow text-bronze">Decisions Before Launch</p><h2 className="editorial-heading mt-5 max-w-4xl text-4xl md:text-6xl">Resolve the expensive questions while options are still open.</h2><div className="mt-10 grid gap-5 md:grid-cols-2">{decisions.map(([title,copy]) => <article key={title} className="border-t border-ink py-6"><h3 className="editorial-heading text-3xl">{title}</h3><p className="mt-4 leading-7 text-neutral-600">{copy}</p></article>)}</div></section>
    <section className="border-y border-stone-200 bg-white"><div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-center"><div><p className="eyebrow text-bronze">Property Marketing</p><h2 className="editorial-heading mt-5 text-4xl md:text-6xl">Marketing should clarify why the home is distinct.</h2></div><div><p className="leading-8 text-neutral-600">The media and written story should help a qualified buyer understand architecture, setting, improvements, daily function, privacy, outdoor living and local context without exaggerating what cannot be proven.</p><Link href="/luxury-home-marketing" className="text-link mt-7">Review the marketing process <ArrowRight size={17} /></Link></div></div></section>
    <FinalSellerCta title="Start with the home, your timing, and the decision you need to make." placement="sell_with_josh_final" /><SiteFooter /></main>;
}
