import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialPageHeader, FinalSellerCta } from "../../components/EditorialPage";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { communitySummaries } from "../../lib/community-content";
import { absoluteUrl, getBreadcrumbSchema } from "../../lib/site";

const description = "Compare The Woodlands villages and nearby North Houston luxury markets through property type, setting, architecture, lot, access, and seller-positioning considerations.";
export const metadata: Metadata = { title: "The Woodlands & North Houston Communities", description, alternates: { canonical: absoluteUrl("/communities") }, openGraph: { title: "Communities | Josh Wisdom Realtor", description, url: absoluteUrl("/communities") } };

export default function CommunitiesPage() {
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": absoluteUrl("/communities#collection"), url: absoluteUrl("/communities"), name: "The Woodlands and North Houston Communities", description, mainEntity: { "@type": "ItemList", itemListElement: communitySummaries.map((community,index) => ({ "@type": "ListItem", position: index + 1, name: community.name, url: absoluteUrl(community.href) })) } }, getBreadcrumbSchema("Communities", "/communities")] };
  return <main className="bg-ivory text-ink"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><SiteHeader />
    <EditorialPageHeader current="Communities" eyebrow="Local Market Guides" title="One region. Distinct property markets." intro="Use these guides to compare housing form, lot and setting, construction, access, ownership questions, and the details that shape a seller's market position. Current listings appear only when an approved data source is available." />
    <section className="border-y border-stone-200 bg-white"><div className="section-shell grid gap-px bg-stone-200 md:grid-cols-2 lg:grid-cols-3">{communitySummaries.map((community,index) => <Link key={community.name} href={community.href} className="group bg-white p-7 transition hover:bg-ink hover:text-white"><div className="flex items-center justify-between gap-4"><p className="text-xs font-bold uppercase tracking-[.18em] text-bronze">{community.category}</p><span className="text-xs text-neutral-500">{String(index+1).padStart(2,"0")}</span></div><h2 className="editorial-heading mt-10 text-4xl">{community.name}</h2><p className="mt-4 leading-7 text-neutral-600 group-hover:text-white/70">{community.propertyContext}</p><p className="mt-5 border-t border-stone-200 pt-5 text-sm leading-6 text-neutral-500 group-hover:border-white/20 group-hover:text-white/60">Seller question: {community.sellerQuestion}</p><span className="text-link mt-7">Open guide <ArrowRight size={17} /></span></Link>)}</div></section>
    <section className="section-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow text-bronze">How To Compare</p><h2 className="editorial-heading mt-5 text-4xl md:text-6xl">Verify the exact property, not the area label alone.</h2></div><div className="grid gap-5 sm:grid-cols-2">{["Property type, construction and floor plan","Lot, view, water, golf or acreage setting","Condition, improvements and documentation","Restrictions, associations, insurance and financing","Access, commute and daily amenities","Current alternatives in the same buyer price band"].map(item => <p key={item} className="border-t border-ink py-4 leading-7">{item}</p>)}</div></section>
    <FinalSellerCta placement="communities_final" /><SiteFooter /></main>;
}
