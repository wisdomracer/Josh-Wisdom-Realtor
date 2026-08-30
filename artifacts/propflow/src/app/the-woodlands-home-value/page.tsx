import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Check, ExternalLink, ShieldCheck } from "lucide-react";
import { HomeValueFunnel } from "../../components/HomeValueFunnel";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { absoluteUrl, getRealEstateAgentSchema, siteName } from "../../lib/site";

export const metadata: Metadata = {
  title: "The Woodlands Home Value",
  description:
    "Request a custom local home value review for The Woodlands, TX based on address, property condition, seller timeline, competing homes, and local pricing strategy.",
  alternates: {
    canonical: absoluteUrl("/the-woodlands-home-value")
  },
  openGraph: {
    type: "website",
    title: "The Woodlands Home Value | Josh Wisdom Realtor",
    description:
      "Request a custom local valuation review for a Woodlands-area property. Built for sellers who want pricing context, not a generic automated estimate.",
    url: absoluteUrl("/the-woodlands-home-value"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "The Woodlands home value by Josh Wisdom Realtor"
      }
    ]
  }
};

const faqs = [
  {
    question: "Is this an automated estimate?",
    answer:
      "No. The request form starts a custom local valuation conversation that considers address, property condition, seller timing, competing homes, updates, and buyer demand."
  },
  {
    question: "What affects my Woodlands home value?",
    answer:
      "Village, lot setting, condition, updates, floor plan, active competition, recent sales, buyer demand, timing, and offer terms can all affect the final seller outcome."
  },
  {
    question: "Can I use this if I am only researching?",
    answer:
      "Yes. Homeowners can request a pricing read whether they are selling soon or only trying to understand current value before making a decision."
  },
  {
    question: "Why can active listings matter to my valuation?",
    answer:
      "Active and recently pending homes show the choices buyers may compare with yours when you launch. Price changes, condition, presentation, and time on market help explain how buyers are responding, but they do not replace verified closed-sale evidence."
  },
  {
    question: "Is the county appraisal the same as market value?",
    answer:
      "No. A county appraisal is used for property-tax administration. A seller pricing review considers the property, current competition, relevant sales, buyer behavior, timing, and the terms likely to affect the final outcome."
  }
];

const valuationFactors = [
  {
    title: "Village And Micro-Location",
    copy:
      "Village identity is only the beginning. Street setting, traffic exposure, cul-de-sac position, greenbelt relationship, nearby amenities, and access routes can change the buyer comparison set."
  },
  {
    title: "Lot And Outdoor Setting",
    copy:
      "Lot size, usable yard, privacy, trees, pool condition, outdoor living, water or golf context, and neighboring sightlines can materially shape buyer interest."
  },
  {
    title: "Condition And Improvements",
    copy:
      "Roof, systems, windows, flooring, kitchens, baths, paint, lighting, maintenance history, and documented improvements influence both perceived value and buyer confidence."
  },
  {
    title: "Floor Plan And Daily Function",
    copy:
      "Bedroom placement, home-office options, storage, natural light, ceiling height, parking, accessibility, and the relationship between indoor and outdoor spaces affect how buyers compare homes."
  },
  {
    title: "Current Buyer Alternatives",
    copy:
      "The homes available when you launch can matter as much as a broad historical average. Buyers compare price, condition, presentation, location, incentives, and the compromises required by each option."
  },
  {
    title: "Timing And Offer Quality",
    copy:
      "Market position should account for the seller's timing, showing flexibility, appraisal exposure, inspection risk, financing strength, concessions, leaseback needs, and expected net proceeds."
  }
];

const valuationConversation = [
  {
    number: "01",
    title: "Confirm The Facts",
    copy:
      "Start with the exact address, reported property details, improvements, known maintenance, restrictions, and documents that may influence buyer diligence."
  },
  {
    number: "02",
    title: "Build The Comparison Set",
    copy:
      "Separate the most relevant closed sales from active alternatives, pending activity when available, new construction, and listings that failed to earn a buyer response."
  },
  {
    number: "03",
    title: "Choose The Seller Strategy",
    copy:
      "Connect the likely price range to preparation priorities, launch timing, showing strategy, negotiation risk, and the seller's preferred next move."
  }
];

const sellerResearchChecklist = [
  {
    title: "Verify the property record",
    copy:
      "Confirm the owner record, legal description, exemptions, taxing units, and recorded property details in the applicable county. Treat the appraisal value as a tax record—not a market-value conclusion.",
    links: [
      { label: "Montgomery CAD", href: "https://mcad-tx.org/property-search/" },
      { label: "Harris CAD", href: "https://hcad.org/" }
    ]
  },
  {
    title: "Review covenants and approvals",
    copy:
      "Gather documentation for exterior changes, additions, generators, roofing, pools, fences, or other improvements that may have required review. Resolve missing information before buyer due diligence begins.",
    links: [
      {
        label: "Township covenant standards",
        href: "https://www.thewoodlandstownship-tx.gov/Departments/Covenant-Administration/Covenants-Standards"
      }
    ]
  },
  {
    title: "Start flood and insurance research",
    copy:
      "Review the address in FEMA's map service, then collect current insurance information, prior claim history, seller disclosures, and the most relevant survey or elevation documents available.",
    links: [{ label: "FEMA Flood Map Service Center", href: "https://msc.fema.gov/portal/home" }]
  },
  {
    title: "Confirm Township property data",
    copy:
      "Check available Township ownership, property, and easement resources so the pricing and marketing conversation begins with the correct address-level context.",
    links: [
      {
        label: "Township records & property data",
        href: "https://www.thewoodlandstownship-tx.gov/Departments/Township-Secretary/Records-Property-Data"
      }
    ]
  }
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "The Woodlands Home Value",
    description: metadata.description,
    url: absoluteUrl("/the-woodlands-home-value"),
    about: {
      ...getRealEstateAgentSchema(),
      knowsAbout: [
        ...getRealEstateAgentSchema().knowsAbout,
        "The Woodlands home valuation",
        "luxury listing pricing strategy"
      ]
    },
    potentialAction: {
      "@type": "ContactAction",
      target: absoluteUrl("/the-woodlands-home-value")
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/")
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "The Woodlands Home Value",
        item: absoluteUrl("/the-woodlands-home-value")
      }
    ]
  }
];

export default function TheWoodlandsHomeValuePage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.86fr_1.14fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Custom Local Valuation</p>
          <h1 className="text-5xl font-semibold leading-none tracking-tight md:text-8xl">The Woodlands Home Value</h1>
          <p className="mt-8 text-xl leading-9 text-neutral-600">
            Get a seller-first pricing read built around your address, condition, timeline, and the homes buyers will
            actually compare against yours.
          </p>
          <div className="mt-10 grid gap-4">
            {[
              "Not a generic automated estimate",
              "Built around village, condition, updates, and buyer demand",
              "Designed for homeowners deciding whether to sell, wait, or prepare"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 border border-neutral-200 p-5 font-semibold">
                <Check className="text-gold" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>

        <HomeValueFunnel source="the-woodlands-home-value-funnel" />
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {[
            {
              title: "Address Context",
              copy: "A Woodlands valuation should start with the right village, lot setting, nearby amenities, and competing alternatives."
            },
            {
              title: "Condition And Preparation",
              copy: "Updates, deferred maintenance, presentation, and timing can change pricing strategy before the home ever goes live."
            },
            {
              title: "Seller Outcome",
              copy: "The strongest plan compares price with certainty, appraisal exposure, inspection terms, timing, and net proceeds."
            }
          ].map((item) => (
            <article key={item.title} className="border border-neutral-200 bg-white p-7 shadow-luxury">
              <ShieldCheck className="mb-7 text-gold" size={26} />
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 leading-7 text-neutral-600">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Value Drivers</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Why two nearby Woodlands homes can hold different market positions.
          </h2>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            A useful valuation explains the differences buyers can see, feel, verify, and negotiate around. It should
            not flatten every home into a neighborhood average or a single price-per-square-foot calculation.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {valuationFactors.map((item, index) => (
            <article key={item.title} className="border border-neutral-200 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-7 text-neutral-600">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-ink px-5 py-20 text-white md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold-soft">Pricing Conversation</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Turn a value question into a decision framework.</h2>
          </div>
          <div className="grid gap-4">
            {valuationConversation.map((item) => (
              <article key={item.number} className="grid gap-4 border border-white/15 p-6 sm:grid-cols-[auto_1fr]">
                <span className="text-sm font-bold tracking-[0.24em] text-gold-soft">{item.number}</span>
                <div>
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-white/75">{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Before Pricing</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Build the property file buyers will test.</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">
              A valuation is stronger when the home's records, approvals, improvements, and known risks are organized
              before the list-price decision. These official sources provide a practical place to start.
            </p>
          </div>
          <div className="grid gap-4">
            {sellerResearchChecklist.map((item, index) => (
              <article key={item.title} className="border border-neutral-200 p-7">
                <div className="flex items-start gap-5">
                  <span className="flex size-10 shrink-0 items-center justify-center bg-ink text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-neutral-600">{item.copy}</p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                      {item.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] hover:text-gold"
                        >
                          {link.label} <ExternalLink size={16} className="text-gold" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-8 text-sm leading-6 text-neutral-500">
          Links reviewed July 2026. Confirm current title, survey, insurance, tax, legal, and disclosure requirements
          with the appropriate qualified professionals for the property.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.75fr_1.25fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Questions</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Pricing clarity before you list.</h2>
        </div>
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="border border-neutral-200 p-6">
              <summary className="cursor-pointer text-xl font-semibold">{faq.question}</summary>
              <p className="mt-4 leading-8 text-neutral-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-gold">Seller Strategy</p>
            <h2 className="text-4xl font-semibold tracking-tight">Need the full listing plan?</h2>
          </div>
          <Link
            href="/the-woodlands-listing-agent"
            className="inline-flex h-14 items-center justify-center gap-3 border border-gold px-6 text-xs font-bold uppercase tracking-[0.2em] text-gold"
          >
            Sell My House <BarChart3 size={18} />
          </Link>
          <Link
            href="/seller-net-proceeds-calculator-the-woodlands"
            className="inline-flex h-14 items-center justify-center gap-3 border border-white/30 px-6 text-xs font-bold uppercase tracking-[0.2em] text-white"
          >
            Estimate Seller Net
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
