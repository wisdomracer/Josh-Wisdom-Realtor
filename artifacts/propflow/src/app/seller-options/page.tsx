import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { SellerOptionsForm } from "../../components/SellerOptionsForm";
import { TrackedLink } from "../../components/TrackedLink";
import { absoluteUrl, agentPhone, agentPhoneHref, getAgentAuthorSchema, siteName } from "../../lib/site";

const pageDescription =
  "Compare a traditional listing, an as-is MLS sale, and a direct cash offer for your Houston-area property. Request a personal selling-options review from Josh Wisdom.";

export const metadata: Metadata = {
  title: "Compare Home-Selling Options in Houston | Josh Wisdom Realtor",
  description: pageDescription,
  alternates: {
    canonical: absoluteUrl("/seller-options")
  },
  openGraph: {
    type: "website",
    title: "Compare Home-Selling Options in Houston | Josh Wisdom Realtor",
    description: pageDescription,
    url: absoluteUrl("/seller-options"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Compare home-selling options in Houston with Josh Wisdom Realtor"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Compare Home-Selling Options in Houston | Josh Wisdom Realtor",
    description: pageDescription
  }
};

const options = [
  {
    title: "Traditional Market Listing",
    eyebrow: "Broad Exposure",
    summary:
      "Maximum market exposure with professional positioning, marketing and negotiation. This can produce a stronger selling price, but it usually asks more of the homeowner and the property.",
    bullets: [
      "Professional preparation and marketing matter.",
      "Showings, inspections and appraisal may be involved.",
      "Timing and results are not guaranteed."
    ],
    cta: "Explore a Market Listing",
    anchor: "#seller-options-form",
    tone: "bg-white"
  },
  {
    title: "As-Is MLS Listing",
    eyebrow: "Current Condition",
    summary:
      "The property can be marketed as it stands, which can reduce repair and preparation burden while still reaching the MLS audience where appropriate.",
    bullets: [
      "Repairs and prep can be lighter.",
      "Showings and inspections may still occur.",
      "As-is does not prevent buyer due diligence."
    ],
    cta: "Review an As-Is Listing",
    anchor: "#seller-options-form",
    tone: "bg-[#f2ecdf]"
  },
  {
    title: "Direct Cash Offer",
    eyebrow: "Speed And Certainty",
    summary:
      "A direct offer can reduce financing and appraisal friction and may offer flexible closing timing, but the added convenience can come with a lower price than full market exposure.",
    bullets: [
      "No obligation to complete repairs.",
      "Fewer financing and appraisal contingencies.",
      "Every offer is subject to written terms and property review."
    ],
    cta: "Request a Cash-Offer Comparison",
    anchor: "#seller-options-form",
    tone: "bg-ink text-white"
  }
] as const;

const comparisonRows = [
  {
    label: "Primary objective",
    traditional: "Reach the broadest market and test the property against full buyer demand.",
    asIs: "Market the home honestly while reducing the prep burden.",
    cash: "Trade some price flexibility for convenience, speed and certainty."
  },
  {
    label: "Market exposure",
    traditional: "Highest",
    asIs: "High, with condition reflected in the presentation.",
    cash: "Usually limited to the reviewing buyer or purchasing entity."
  },
  {
    label: "Repairs and preparation",
    traditional: "Often more preparation, presentation and repair decisions.",
    asIs: "Less prep is typical, but the home still needs to be marketable.",
    cash: "Repairs may be unnecessary, depending on the offer terms."
  },
  {
    label: "Showings",
    traditional: "Usually part of the process.",
    asIs: "Usually part of the process.",
    cash: "Often fewer, though a property review may still be required."
  },
  {
    label: "Financing",
    traditional: "Buyer financing is common.",
    asIs: "Buyer financing may still be involved.",
    cash: "Typically reduced financing risk, but terms still matter."
  },
  {
    label: "Appraisal risk",
    traditional: "Possible.",
    asIs: "Possible.",
    cash: "Often lower, though not absent if financing appears in the structure."
  },
  {
    label: "Relative speed",
    traditional: "Moderate and market-dependent.",
    asIs: "Can be moderate, with less prep time.",
    cash: "Often the fastest route when the offer and title are ready."
  },
  {
    label: "Relative convenience",
    traditional: "Lower than the other paths.",
    asIs: "Middle ground.",
    cash: "Usually highest convenience."
  },
  {
    label: "Potential selling price",
    traditional: "Often the strongest market price, but not guaranteed.",
    asIs: "Can be lower than a fully prepared listing.",
    cash: "May be below full market exposure because of the convenience premium."
  },
  {
    label: "Certainty",
    traditional: "Depends on the buyer, inspection and appraisal process.",
    asIs: "Depends on buyer financing, condition and contract terms.",
    cash: "Can be higher if the purchaser and title work are aligned."
  },
  {
    label: "Generally suits",
    traditional: "Homeowners who want the broadest exposure and are willing to prepare.",
    asIs: "Homeowners who want to reduce repairs and still test the market.",
    cash: "Homeowners who value speed, convenience or a simpler path."
  }
] as const;

const howItWorks = [
  {
    number: "01",
    title: "Share the property",
    copy: "Provide the address, condition and timeline so Josh can review the property in the right context."
  },
  {
    number: "02",
    title: "Review the numbers",
    copy: "Josh compares likely market positioning, selling expenses and the practical differences among the available routes."
  },
  {
    number: "03",
    title: "Choose your direction",
    copy: "Decide whether to list, sell as-is, consider an offer or simply gather information for now."
  }
] as const;

const faqItems = [
  {
    question: "Will I receive all three options?",
    answer:
      "Josh will review the property's facts and the current market context, then explain the routes that make sense for the situation. Some properties may fit all three paths, while others may not."
  },
  {
    question: "Does requesting a review obligate me to sell?",
    answer:
      "No. The review is informational. You can compare the routes, ask follow-up questions, and decide whether to move forward later."
  },
  {
    question: "Can I list without making repairs?",
    answer:
      "Yes, in some cases. The answer depends on the property's condition, the buyer pool, the price band and how the home compares with current alternatives."
  },
  {
    question: "Is a cash offer always lower than listing?",
    answer:
      "Not always, but convenience usually has a price. Josh compares the likely net and the practical tradeoffs instead of assuming one route is automatically better."
  },
  {
    question: "How quickly can I sell?",
    answer:
      "That depends on the home, the chosen route, the market and the title timeline. A cash offer can be faster, but a prepared listing can still sell quickly when the price and presentation align."
  },
  {
    question: "Can Josh help when a foreclosure date is approaching?",
    answer:
      "Josh can review the timing and available selling paths, but he does not provide legal, tax, bankruptcy or loan-modification advice. If a deadline is near, share the date early and contact your mortgage servicer and qualified professionals about that matter."
  },
  {
    question: "Is Josh acting as my Realtor or the buyer?",
    answer:
      "That depends on the service you choose and the written agreement in place. The page includes a clear role disclosure so you can understand the difference before deciding."
  },
  {
    question: "What areas does Josh serve?",
    answer:
      "Josh serves The Woodlands, Tomball, Spring, Magnolia, Conroe and Greater Houston, with a focus on homeowner decisions that depend on property-specific context."
  }
] as const;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": absoluteUrl("/seller-options#webpage"),
      url: absoluteUrl("/seller-options"),
      name: "Compare Home-Selling Options in Houston",
      description: pageDescription,
      inLanguage: "en-US",
      author: getAgentAuthorSchema(),
      about: { "@id": absoluteUrl("/#agent") },
      potentialAction: {
        "@type": "ContactAction",
        target: absoluteUrl("/seller-options#seller-options-form")
      }
    },
    {
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Seller Options", item: absoluteUrl("/seller-options") }
      ]
    }
  ]
};

export default function SellerOptionsPage() {
  return (
    <main className="bg-ivory text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="section-shell grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div>
          <p className="eyebrow text-bronze">Houston Home-Selling Options</p>
          <h1 className="editorial-heading mt-6 max-w-4xl text-5xl leading-[0.98] md:text-7xl">
            Know your options before you sell.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-600 md:text-xl md:leading-9">
            Compare a traditional listing, an as-is sale and a direct cash offer based on your property, condition,
            equity and timeline. Josh will review the numbers with you personally without pressure to choose a
            particular route.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="#seller-options-form"
              eventName="click_seller_value"
              eventParams={{ placement: "seller_options_hero" }}
              className="button-primary"
            >
              Compare My Selling Options
            </TrackedLink>
            <TrackedLink
              href={agentPhoneHref}
              eventName="click_call"
              eventParams={{ placement: "seller_options_hero" }}
              className="inline-flex min-h-14 items-center justify-center gap-3 border border-ink px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.15em] transition hover:border-gold hover:text-gold"
            >
              <Phone size={18} aria-hidden="true" /> Call Josh
            </TrackedLink>
          </div>

          <p className="mt-7 max-w-2xl text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Serving The Woodlands, Tomball, Spring, Magnolia, Conroe and Greater Houston.
          </p>
        </div>

        <div className="grid gap-4 rounded-[1.75rem] border border-stone-300 bg-white p-4 shadow-luxury md:p-5">
          {options.map((option, index) => (
            <article
              key={option.title}
              className={`relative overflow-hidden rounded-[1.25rem] border border-stone-200 p-5 md:p-6 ${option.tone}`}
            >
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,rgba(184,146,70,.9),rgba(184,146,70,.25))]"
              />
              <div className="pl-3">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">0{index + 1}</p>
                <p className={`mt-3 text-[11px] font-bold uppercase tracking-[0.28em] ${option.tone.includes("text-white") ? "text-[#dfc894]" : "text-neutral-500"}`}>
                  {option.eyebrow}
                </p>
                <h2 className={`editorial-heading mt-4 text-2xl md:text-3xl ${option.tone.includes("text-white") ? "text-white" : "text-ink"}`}>
                  {option.title}
                </h2>
                <p className={`mt-4 leading-7 ${option.tone.includes("text-white") ? "text-white/75" : "text-neutral-600"}`}>
                  {option.summary}
                </p>
                <div className="mt-5 grid gap-2">
                  {option.bullets.map((bullet) => (
                    <p
                      key={bullet}
                      className={`flex gap-2 text-sm leading-6 ${option.tone.includes("text-white") ? "text-white/80" : "text-neutral-700"}`}
                    >
                      <Check size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                      {bullet}
                    </p>
                  ))}
                </div>
                <TrackedLink
                  href={option.anchor}
                  eventName="click_seller_value"
                  eventParams={{ placement: "seller_options_card", option: option.title }}
                  className={`mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
                    option.tone.includes("text-white") ? "text-white" : "text-ink"
                  }`}
                >
                  {option.cta} <ArrowRight size={16} className="text-gold" aria-hidden="true" />
                </TrackedLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="eyebrow text-bronze">What Homeowners Should Compare</p>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">
              The right choice depends on more than headline price.
            </h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">
              The useful comparison starts with expected net proceeds and then accounts for condition, repairs,
              showings, timeline, financing and appraisal risk, convenience, and certainty of closing.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Expected net proceeds",
              "Property condition",
              "Repairs and preparation",
              "Showings and access",
              "Timeline and convenience",
              "Financing and appraisal risk",
              "Certainty of closing",
              "Overall fit for the homeowner"
            ].map((item) => (
              <div key={item} className="border border-stone-300 bg-[#f8f4ec] px-4 py-4 text-sm font-semibold leading-6">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow text-bronze">Comparison</p>
          <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">A side-by-side look at the tradeoffs.</h2>
        </div>

        <div className="mt-10 grid gap-4">
          {comparisonRows.map((row) => (
            <article key={row.label} className="border border-stone-300 bg-white p-5 md:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{row.label}</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  ["Traditional listing", row.traditional],
                  ["As-is MLS listing", row.asIs],
                  ["Direct cash offer", row.cash]
                ].map(([title, value]) => (
                  <div key={title} className="rounded-2xl border border-stone-200 bg-[#fbfaf7] p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">{title}</p>
                    <p className="mt-3 text-sm leading-7 text-neutral-700">{value}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="section-shell grid gap-5 md:grid-cols-3">
          {howItWorks.map((step) => (
            <article key={step.number} className="border border-white/10 bg-ink p-6 md:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#dfc894]">{step.number}</p>
              <h3 className="editorial-heading mt-8 text-3xl">{step.title}</h3>
              <p className="mt-4 leading-7 text-white/75">{step.copy}</p>
            </article>
          ))}
        </div>
        <div className="section-shell pt-0">
          <p className="max-w-3xl text-sm leading-7 text-white/70">
            Requesting the review creates no obligation to list or sell.
          </p>
        </div>
      </section>

      <section className="section-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div>
          <p className="eyebrow text-bronze">Working Against A Deadline?</p>
          <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">Start with the date.</h2>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            If an auction, move, probate matter or other deadline is approaching, share the date when you contact Josh.
            Available options can change as a deadline gets closer.
          </p>
          <p className="mt-5 text-sm leading-7 text-neutral-500">
            Josh Wisdom and VIP Realty do not provide legal, tax, bankruptcy or loan-modification advice. Homeowners
            should contact their mortgage servicer and qualified legal or financial professionals regarding those matters.
          </p>
        </div>
        <div className="border border-stone-300 bg-white p-6 md:p-7">
          <p className="eyebrow text-bronze">About Josh</p>
          <p className="mt-5 text-lg leading-8 text-neutral-700">
            Josh evaluates each property from both a market and practical perspective. That means comparing likely
            retail positioning, condition, holding costs, repairs, timing and the homeowner's priorities, not
            automatically steering every property toward the same solution.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/about-josh" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              About Josh <ArrowRight size={16} className="text-gold" aria-hidden="true" />
            </Link>
            <Link href="/sell-with-josh" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              Seller strategy <ArrowRight size={16} className="text-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-[#e8e0d2]">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow text-bronze">Role Disclosure</p>
            <div className="mt-5 rounded-[1.5rem] border border-stone-300 bg-white p-6 md:p-7">
              <p className="text-base leading-8 text-neutral-700">
                Josh Wisdom is a Texas real estate license holder associated with VIP Realty. Brokerage representation
                requires a separate written agreement. A direct cash offer may be made by White Oak House Buyers or
                another affiliated purchasing entity, in which case Josh may be acting as a buyer with a financial
                interest rather than representing the homeowner as a brokerage client. Homeowners are free to seek
                independent representation and are not required to choose either service.
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-500">
                This disclosure should be reviewed by VIP Realty before broader advertising.
              </p>
            </div>
          </div>

          <SellerOptionsForm source="seller-options-page" />
        </div>
      </section>

      <section className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow text-bronze">Questions</p>
          <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">Common questions about selling options.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {faqItems.map((item) => (
            <details key={item.question} className="border border-stone-300 bg-white p-6">
              <summary className="cursor-pointer text-xl font-semibold leading-tight">{item.question}</summary>
              <p className="mt-4 leading-8 text-neutral-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
