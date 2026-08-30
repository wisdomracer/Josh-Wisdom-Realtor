import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { AuthorProfile } from "../../components/AuthorProfile";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { answerHubItems } from "../../lib/answer-hub";
import { absoluteUrl, agentEntityId, getAgentAuthorSchema, siteName, valuationFormHref } from "../../lib/site";

const pageDescription =
  "Direct answers for Woodlands buyers and sellers about Realtor selection, pricing, downsizing, luxury marketing, offers, due diligence, and home valuation.";

export const metadata: Metadata = {
  title: "The Woodlands Realtor Answers",
  description: pageDescription,
  alternates: {
    canonical: absoluteUrl("/answers")
  },
  openGraph: {
    type: "website",
    title: "The Woodlands Realtor Answers | Josh Wisdom Realtor",
    description:
      "Direct buyer and seller answers for The Woodlands, Carlton Woods, East Shore, Creekside Park, and nearby North Houston markets.",
    url: absoluteUrl("/answers"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "The Woodlands Realtor answers by Josh Wisdom Realtor"
      }
    ]
  }
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answerHubItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "The Woodlands Realtor Answers",
    description: pageDescription,
    url: absoluteUrl("/answers"),
    author: getAgentAuthorSchema(),
    about: { "@id": agentEntityId }
  }
];

export default function AnswersPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Buyer &amp; Seller Questions</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-8xl">
          The Woodlands Realtor Answers
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">
          Direct answers for buyers and homeowners comparing representation, luxury due diligence, marketing,
          valuation strategy, and local Woodlands communities before making a move.
        </p>
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {answerHubItems.map((item) => (
            <article key={item.question} className="border border-neutral-200 bg-white p-8 shadow-luxury">
              <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{item.topic}</p>
                <MessageSquareText className="text-gold" size={24} />
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">{item.question}</h2>
              <p className="mt-5 leading-8 text-neutral-600">{item.answer}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {item.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-2 border border-neutral-200 px-4 py-3 text-sm font-semibold transition hover:border-gold"
                  >
                    {link.label}
                    <ArrowRight size={16} className="text-gold" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.82fr_1.18fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Next Step</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Turn the answer into a private real estate plan.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link href={valuationFormHref} className="group border border-neutral-200 p-6 transition hover:border-gold">
            <h3 className="text-2xl font-semibold">Request Home Value</h3>
            <p className="mt-3 leading-7 text-neutral-600">
              Start a private pricing read based on address, timing, condition, and seller goals.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              Start valuation <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/buying-a-home-the-woodlands" className="group border border-neutral-200 p-6 transition hover:border-gold">
            <h3 className="text-2xl font-semibold">Plan A Woodlands Purchase</h3>
            <p className="mt-3 leading-7 text-neutral-600">
              Compare villages, properties, offer terms, inspections, and address-specific due diligence.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              Review buyer strategy <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/trust/seller-process" className="group border border-neutral-200 p-6 transition hover:border-gold">
            <h3 className="text-2xl font-semibold">Review Seller Process</h3>
            <p className="mt-3 leading-7 text-neutral-600">
              See how preparation, media, pricing, showing strategy, and offer review fit together.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              View process <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10">
        <AuthorProfile updated="2026-07-14" context="answers" />
      </section>

      <SiteFooter />
    </main>
  );
}
