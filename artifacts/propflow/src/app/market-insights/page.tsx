import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialPageHeader, FinalSellerCta } from "../../components/EditorialPage";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { getBlogPostsNewestFirst, getBlogReadingTime } from "../../lib/blog-posts";
import { getMarketReport, getReportMetrics } from "../../lib/market-reports";
import { absoluteUrl, getBreadcrumbSchema } from "../../lib/site";

const description = "The Woodlands market insights with a source-ready report framework and practical seller guidance on pricing, preparation, timing, and negotiation.";
export const metadata: Metadata = { title: "The Woodlands Market Insights", description, alternates: { canonical: absoluteUrl("/market-insights") }, openGraph: { title: "Market Insights | Josh Wisdom Realtor", description, url: absoluteUrl("/market-insights") } };

export default function MarketInsightsPage() {
  const report = getMarketReport("the-woodlands-market-report")!;
  const posts = getBlogPostsNewestFirst(6);
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": absoluteUrl("/market-insights#collection"), url: absoluteUrl("/market-insights"), name: "The Woodlands Market Insights", description, mainEntity: { "@type": "ItemList", itemListElement: posts.map((post,index) => ({ "@type": "ListItem", position: index + 1, name: post.title, url: absoluteUrl(`/blog/${post.slug}`) })) } }, getBreadcrumbSchema("Market Insights", "/market-insights")] };
  return <main className="bg-ivory text-ink"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /><SiteHeader />
    <EditorialPageHeader current="Market Insights" eyebrow="The Woodlands Market Intelligence" title="Use current evidence without flattening every home into an average." intro="A useful market view separates reporting period, price segment, status, geography, sample, and methodology—then applies that context to the condition and alternatives for one property." />
    <section className="border-y border-stone-200 bg-ink text-white"><div className="section-shell"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow text-[#dfc894]">Monthly Brief Framework</p><h2 className="editorial-heading mt-5 max-w-4xl text-4xl md:text-6xl">Figures remain unpublished until the source is approved.</h2></div><span className="self-start border border-[#dfc894] px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#dfc894]">Awaiting verified data</span></div><dl className="mt-12 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">{getReportMetrics(report).map(metric => <div key={metric.label} className="border-b border-r border-white/15 p-5"><dt className="font-semibold">{metric.label}</dt><dd className="mt-3 font-display text-2xl text-white/55">Not published</dd><dd className="mt-3 text-xs leading-5 text-white/50">{metric.definition}</dd></div>)}</dl><Link href="/the-woodlands-market-report" className="text-link mt-8 text-white">Review methodology and report structure <ArrowRight size={17} /></Link></div></section>
    <section className="section-shell"><p className="eyebrow text-bronze">Latest Decision Guides</p><h2 className="editorial-heading mt-5 max-w-4xl text-4xl md:text-6xl">Research the question before it controls the sale.</h2><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.map(post => <Link key={post.slug} href={`/blog/${post.slug}`} className="group border-t border-ink py-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-bronze">{getBlogReadingTime(post)}</p><h3 className="editorial-heading mt-5 text-3xl group-hover:underline">{post.title}</h3><p className="mt-4 line-clamp-3 leading-7 text-neutral-600">{post.description}</p></Link>)}</div><Link href="/blog" className="text-link mt-8">Browse all market and decision guides <ArrowRight size={17} /></Link></section>
    <FinalSellerCta placement="market_insights_final" /><SiteFooter /></main>;
}
