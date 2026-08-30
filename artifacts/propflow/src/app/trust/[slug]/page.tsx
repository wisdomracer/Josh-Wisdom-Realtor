import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, ClipboardCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../../components/SiteFooter";
import { SiteHeader } from "../../../components/SiteHeader";
import { absoluteUrl, agentName, getAgentAuthorSchema, siteName, valuationFormHref } from "../../../lib/site";
import { getTrustPage, trustPages } from "../../../lib/trust-pages";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return trustPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getTrustPage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: absoluteUrl(`/trust/${page.slug}`)
    },
    openGraph: {
      type: "website",
      title: `${page.title} | Josh Wisdom Realtor`,
      description: page.description,
      url: absoluteUrl(`/trust/${page.slug}`),
      siteName
    }
  };
}

export default async function TrustPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getTrustPage(slug);

  if (!page) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": page.faqs?.length ? ["WebPage", "FAQPage"] : "WebPage",
    name: page.title,
    description: page.description,
    url: absoluteUrl(`/trust/${page.slug}`),
    author: getAgentAuthorSchema(),
    publisher: {
      "@type": "Person",
      name: agentName,
      url: absoluteUrl("/about-josh")
    },
    ...(page.faqs?.length
      ? {
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer
            }
          }))
        }
      : {})
  };

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.72fr_1.28fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">{page.eyebrow}</p>
          <h1 className="text-5xl font-semibold leading-none tracking-tight md:text-7xl">{page.h1}</h1>
          <p className="mt-8 text-xl leading-9 text-neutral-600">{page.intro}</p>
        </div>

        <div className="grid gap-5">
          {page.sections.map((section) => (
            <article key={section.heading} className="border border-neutral-200 p-7">
              <CheckCircle2 className="mb-6 text-gold" size={24} />
              <h2 className="text-3xl font-semibold tracking-tight">{section.heading}</h2>
              <p className="mt-4 leading-8 text-neutral-600">{section.body}</p>
              {section.checklist?.length ? (
                <ul className="mt-6 grid gap-3 border-t border-neutral-200 pt-6">
                  {section.checklist.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {page.faqs?.length ? (
        <section className="border-y border-neutral-200 bg-neutral-50 px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Seller Questions</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                The decisions homeowners ask about before listing.
              </h2>
            </div>
            <div className="mt-10 grid gap-px bg-neutral-200 md:grid-cols-2">
              {page.faqs.map((faq) => (
                <article key={faq.question} className="bg-white p-7 md:p-9">
                  <h3 className="text-2xl font-semibold leading-tight">{faq.question}</h3>
                  <p className="mt-4 leading-8 text-neutral-600">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {page.slug === "seller-process" ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Planning Tools</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">Turn the roadmap into property-specific decisions.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Link href="/guides/pre-listing-checklist" className="group border border-neutral-200 p-7 transition hover:border-gold md:p-9">
              <ClipboardCheck className="text-gold" size={26} aria-hidden="true" />
              <h3 className="mt-8 text-2xl font-semibold">Work through the pre-listing checklist</h3>
              <p className="mt-4 leading-7 text-neutral-600">
                Organize property records, preparation, presentation, disclosures, launch decisions, and offer rules before the market creates urgency.
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
                Open Checklist <ArrowRight size={16} className="text-gold transition group-hover:translate-x-1" />
              </span>
            </Link>
            <Link href="/seller-net-proceeds-calculator-the-woodlands" className="group border border-neutral-200 p-7 transition hover:border-gold md:p-9">
              <Calculator className="text-gold" size={26} aria-hidden="true" />
              <h3 className="mt-8 text-2xl font-semibold">Build a seller net scenario</h3>
              <p className="mt-4 leading-7 text-neutral-600">
                Estimate how price, payoff, compensation, concessions, preparation, and closing costs may affect the amount available for the next move.
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
                Use Calculator <ArrowRight size={16} className="text-gold transition group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      {page.slug === "seller-process" ? (
        <section className="bg-ink px-5 py-16 text-white md:px-10 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Apply The Process</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
                Start with the decisions that matter for your property.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
                Request a private value and preparation review before committing to a price, renovation list, or public launch date.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link href={valuationFormHref} className="inline-flex h-14 items-center justify-center bg-gold px-7 text-xs font-bold uppercase tracking-[0.2em] text-black">
                Request Private Review
              </Link>
              <Link href="/contact" className="inline-flex h-14 items-center justify-center border border-white px-7 text-xs font-bold uppercase tracking-[0.2em]">
                Contact Josh
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </main>
  );
}
