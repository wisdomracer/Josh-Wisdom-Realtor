import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { SellerNetCalculator } from "../../components/SellerNetCalculator";
import { AuthorProfile } from "../../components/AuthorProfile";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { absoluteUrl, getAgentAuthorSchema, siteName, valuationFormHref } from "../../lib/site";

const pageDescription =
  "Estimate seller net proceeds for a Woodlands-area home using your own sale price, payoff, compensation, concessions, preparation, and closing-cost assumptions.";

export const metadata: Metadata = {
  title: "Seller Net Calculator | The Woodlands TX",
  description: pageDescription,
  alternates: { canonical: absoluteUrl("/seller-net-proceeds-calculator-the-woodlands") },
  openGraph: {
    type: "website",
    title: "Seller Net Proceeds Calculator | The Woodlands TX",
    description: pageDescription,
    url: absoluteUrl("/seller-net-proceeds-calculator-the-woodlands"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Seller net proceeds planning calculator for The Woodlands, Texas"
      }
    ]
  }
};

const netFactors = [
  {
    title: "Mortgage And Lien Payoffs",
    copy:
      "A current payoff can differ from the balance shown on a monthly statement because of interest, fees, timing, escrow handling, or other secured obligations. Request the appropriate figures from the relevant holder."
  },
  {
    title: "Brokerage Compensation",
    copy:
      "Do not rely on a generic internet percentage. Enter the seller-paid amount in the applicable agreement or the exact scenario you are evaluating, then compare the services and obligations connected to it."
  },
  {
    title: "Concessions And Repairs",
    copy:
      "A buyer may request closing-cost assistance, a repair credit, price adjustment, or completed work. The strongest offer is not always the one with the highest headline price after those terms are considered."
  },
  {
    title: "Title, Tax, HOA And Closing Items",
    copy:
      "Title charges, taxes and prorations, association items, recording or transfer-related costs, survey needs, warranties, and other seller-paid obligations vary by property and transaction."
  },
  {
    title: "Preparation Before Listing",
    copy:
      "Repairs, cleaning, landscaping, staging, storage, moving, property documents, and specialist evaluations may happen before closing and still affect the seller's complete financial outcome."
  },
  {
    title: "Timing And Certainty",
    copy:
      "Closing date, leaseback, financing, appraisal exposure, option period, inspection terms, and backup position can change both the expected net and the probability of reaching closing."
  }
];

const offerReview = [
  "Recalculate the net for each offer rather than comparing price alone.",
  "Use the buyer's actual requested concessions and seller-paid items.",
  "Confirm financing strength, appraisal exposure, option period, and inspection rights.",
  "Account for the closing date, carrying costs, move timing, and any leaseback.",
  "Ask the title or settlement provider for updated figures before relying on the estimate."
];

const faqs = [
  {
    question: "Is this a final seller net sheet?",
    answer:
      "No. It is a planning tool based entirely on the amounts you enter. The final transaction documents and figures from the loan servicer, title or settlement provider, and other relevant professionals control."
  },
  {
    question: "Does the calculator assume a commission rate?",
    answer:
      "No. The field starts blank. Enter the seller-paid brokerage compensation in the applicable agreement or the specific offer scenario you want to compare."
  },
  {
    question: "Should preparation costs be included?",
    answer:
      "Include them when you want to understand the complete financial result of selling, even if cleaning, repairs, staging, storage, or moving costs are paid before the closing statement is prepared."
  },
  {
    question: "Why calculate more than one offer?",
    answer:
      "Offers can differ in concessions, financing, appraisal exposure, inspection rights, closing timing, leaseback, and seller-paid obligations. Those differences can change the expected net and closing certainty."
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Seller Net Proceeds Calculator for The Woodlands",
      description: pageDescription,
      url: absoluteUrl("/seller-net-proceeds-calculator-the-woodlands"),
      author: getAgentAuthorSchema(),
      mainEntity: {
        "@type": "WebApplication",
        name: "The Woodlands Seller Net Proceeds Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web browser",
        description: "A planning calculator using seller-entered transaction assumptions."
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: "Seller Net Proceeds Calculator",
          item: absoluteUrl("/seller-net-proceeds-calculator-the-woodlands")
        }
      ]
    }
  ]
};

export default function SellerNetProceedsPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.76fr_1.24fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Woodlands Seller Planning Tool</p>
          <h1 className="text-5xl font-semibold leading-none tracking-tight md:text-7xl">Seller Net Proceeds Calculator</h1>
          <p className="mt-8 text-xl leading-9 text-neutral-600">
            Estimate what may remain after a Woodlands-area sale using your own price, payoff, compensation,
            concessions, preparation, and closing-cost assumptions.
          </p>
          <div className="mt-8 grid gap-3">
            {[
              "No commission or closing-cost percentage is assumed",
              "Every deduction is controlled by the seller",
              "Built to compare complete offers, not just headline price"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 border border-neutral-200 p-4 font-semibold">
                <Check className="text-gold" size={18} aria-hidden="true" /> {item}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-neutral-500">
            This is an educational planning tool, not financial, tax, legal, title, lending, or settlement advice.
            Blank fields calculate as zero even when an actual transaction may include that cost.
          </p>
        </div>
        <SellerNetCalculator />
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">What Changes The Net</p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">The sale price is only the first line.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {netFactors.map((item, index) => (
              <article key={item.title} className="border border-neutral-200 bg-white p-7">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.78fr_1.22fr] md:px-10 md:py-28">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Offer Comparison</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Compare the money and the probability of closing.</h2>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            A lower-risk offer can sometimes create a stronger expected result than a higher price with large credits,
            weak financing, appraisal exposure, or difficult timing. Review every term together.
          </p>
        </div>
        <div className="grid gap-4">
          {offerReview.map((item, index) => (
            <div key={item} className="flex gap-5 border border-neutral-200 p-6">
              <span className="font-bold text-gold">{String(index + 1).padStart(2, "0")}</span>
              <p className="font-semibold leading-7">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-white md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold-soft">Use Current Figures</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Replace assumptions as the transaction becomes real.</h2>
          </div>
          <div>
            <p className="text-lg leading-9 text-white/75">
              Start with a planning scenario, then replace it with a property-specific valuation, current payoff,
              signed compensation terms, exact offer concessions, preparation invoices, and title or settlement
              estimates. The final seller disclosure can itemize mortgage payoffs, seller credits, closing costs, and
              other obligations paid from proceeds.
            </p>
            <a
              href="https://www.consumerfinance.gov/rules-policy/regulations/1026/38/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-gold-soft"
            >
              Review CFPB Closing Disclosure requirements <ExternalLink size={17} aria-hidden="true" />
            </a>
            <Link
              href="/blog/seller-closing-costs-the-woodlands-tx"
              className="mt-5 flex w-fit items-center gap-2 font-semibold text-gold-soft"
            >
              Read the Woodlands seller closing-cost guide <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Calculator Questions</p>
        <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">Know what the estimate can and cannot answer.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {faqs.map((item) => (
            <details key={item.question} className="border border-neutral-200 p-6">
              <summary className="cursor-pointer text-xl font-semibold">{item.question}</summary>
              <p className="mt-4 leading-8 text-neutral-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10">
        <AuthorProfile updated="2026-07-14" context="tool" />
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-gold">Property-Specific Next Step</p>
            <h2 className="text-4xl font-semibold tracking-tight">Build the estimate on a defensible value range.</h2>
          </div>
          <Link
            href={valuationFormHref}
            className="inline-flex min-h-14 items-center justify-center gap-2 bg-ink px-6 text-xs font-bold uppercase tracking-[0.18em] text-white"
          >
            Request Private Home Value <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
