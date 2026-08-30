import type { Metadata } from "next";
import { Check } from "lucide-react";
import { EditorialPageHeader, FinalSellerCta } from "../../components/EditorialPage";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { businessProfileStatus } from "../../lib/business-profile";
import { absoluteUrl, brokerageAddress, brokerageName, getAgentAuthorSchema, getBreadcrumbSchema, getBrokerageSchema } from "../../lib/site";

const description = "Meet Josh Wisdom and understand his direct, property-specific approach to pricing, preparation, marketing, negotiation, and real estate decisions in The Woodlands.";

export const metadata: Metadata = { title: "About Josh Wisdom", description, alternates: { canonical: absoluteUrl("/about-josh") }, openGraph: { title: "About Josh Wisdom | The Woodlands Realtor", description, url: absoluteUrl("/about-josh") } };

const approach = [
  ["Start with the decision", "Clarify timing, next-move constraints, property condition, privacy and the outcome the homeowner needs—not just a target list date."],
  ["Study the complete property", "Connect records, improvements, setting, floor plan, condition and current alternatives to a supportable market position."],
  ["Make risk visible", "Compare preparation cost, financing, appraisal exposure, inspections, timing and certainty before they become closing problems."],
  ["Represent directly", "Keep the advice and communication connected to Josh rather than presenting the site as a large team or anonymous lead portal."]
];

export default function AboutJoshPage() {
  const schema = { "@context": "https://schema.org", "@graph": [getAgentAuthorSchema(), getBrokerageSchema(), { "@type": "AboutPage", "@id": absoluteUrl("/about-josh#webpage"), url: absoluteUrl("/about-josh"), name: "About Josh Wisdom", description, mainEntity: { "@id": absoluteUrl("/about-josh#profile") } }, getBreadcrumbSchema("About Josh", "/about-josh")] };
  return <main className="bg-ivory text-ink"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><SiteHeader />
    <EditorialPageHeader current="About Josh" eyebrow="Direct Personal Representation" title="Clear advice for the property and the decision in front of you." intro="Josh Wisdom works directly with Woodlands-area homeowners who want thoughtful pricing, preparation, marketing, negotiation, and a clear explanation of the tradeoffs before they move." />
    <section className="border-y border-stone-200 bg-white"><div className="section-shell grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
      <aside className="border border-stone-300 bg-ivory p-8"><p className="eyebrow text-bronze">Professional Profile</p><p className="editorial-heading mt-8 text-6xl">JW</p><dl className="mt-9 grid gap-5 text-sm"><div><dt className="font-semibold">Real estate agent</dt><dd className="mt-1 text-neutral-600">{businessProfileStatus.publicName.value}</dd></div><div><dt className="font-semibold">Sponsoring broker</dt><dd className="mt-1 text-neutral-600">{brokerageName}<br />{brokerageAddress}</dd></div><div><dt className="font-semibold">Primary market</dt><dd className="mt-1 text-neutral-600">The Woodlands and North Houston</dd></div><div><dt className="font-semibold">Client focus</dt><dd className="mt-1 text-neutral-600">Home sellers, buyers, luxury properties, and relocation decisions</dd></div></dl></aside>
      <div><p className="eyebrow text-bronze">How Josh Approaches The Work</p><h2 className="editorial-heading mt-5 text-4xl leading-tight md:text-6xl">Personal representation should produce decisions you can evaluate.</h2><div className="mt-10 grid gap-7 sm:grid-cols-2">{approach.map(([title, copy]) => <article key={title} className="border-t border-ink pt-5"><h3 className="editorial-heading text-3xl">{title}</h3><p className="mt-4 leading-7 text-neutral-600">{copy}</p></article>)}</div>
      </div>
    </div></section>
    <section className="section-shell"><p className="eyebrow text-bronze">What Clients Can Expect</p><div className="mt-8 grid gap-4 md:grid-cols-3">{["Direct communication with Josh", "Property-specific analysis before public claims", "Clear comparison of price, terms, risk and timing"].map(item => <div key={item} className="flex gap-3 border border-stone-300 bg-white p-6"><Check className="mt-1 shrink-0 text-bronze" size={18} /><p className="leading-7">{item}</p></div>)}</div></section>
    <FinalSellerCta placement="about_josh_final" /><SiteFooter /></main>;
}
