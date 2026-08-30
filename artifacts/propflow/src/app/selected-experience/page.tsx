import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { absoluteUrl, valuationFormHref } from "../../lib/site";

export const metadata: Metadata = {
  title: "Selected Real Estate Experience",
  description: "Josh Wisdom's selected client experience, published only after transaction details, imagery, and client permissions are verified.",
  alternates: { canonical: absoluteUrl("/selected-experience") },
  openGraph: { url: absoluteUrl("/selected-experience"), title: "Selected Experience | Josh Wisdom Realtor" },
  robots: { index: false, follow: true }
};

const experience: Array<{ property: string; context: string; outcome: string }> = [];

export default function SelectedExperiencePage() {
  return (
    <main className="bg-ivory text-ink">
      <SiteHeader />
      <section className="section-shell">
        <p className="eyebrow text-bronze">Selected Experience</p>
        <h1 className="editorial-heading mt-6 max-w-5xl text-5xl leading-[1.02] md:text-7xl">Real work, shown only with evidence and permission.</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600">This page is structured for verified transaction context, the problem a client needed to solve, Josh's role, approved property media, and the source or permission record behind every claim.</p>
      </section>
      <section className="border-y border-stone-200 bg-white">
        <div className="section-shell">
          {experience.length ? experience.map((item) => <article key={item.property}><h2>{item.property}</h2><p>{item.context}</p><p>{item.outcome}</p></article>) : (
            <div className="max-w-3xl border border-stone-300 bg-ivory p-8 md:p-10">
              <h2 className="editorial-heading text-3xl">Experience details are awaiting approval.</h2>
              <p className="mt-5 leading-7 text-neutral-600">Selected client experience will be published after transaction details, results, photography rights, brokerage review, and client privacy permissions are confirmed. No sample transactions or implied results are displayed.</p>
            </div>
          )}
        </div>
      </section>
      <section className="section-shell text-center">
        <h2 className="editorial-heading text-4xl md:text-6xl">Discuss the strategy for your property.</h2>
        <Link href={valuationFormHref} className="button-primary mt-8">Request a Private Home Valuation <ArrowRight size={17} /></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
