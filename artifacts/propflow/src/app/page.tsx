import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { ListingFeeOffer } from "../components/ListingFeeOffer";
import { TrackedLink } from "../components/TrackedLink";
import { getBlogPostsNewestFirst, getBlogReadingTime } from "../lib/blog-posts";
import { leadMagnets } from "../lib/lead-magnets";
import {
  absoluteUrl,
  agentName,
  agentPhone,
  agentPhoneHref,
  brokerageName,
  getAgentAuthorSchema,
  getBrokerageSchema,
  getRealEstateAgentSchema,
  siteName,
  valuationFormHref
} from "../lib/site";
const latestInsights = getBlogPostsNewestFirst(3);
const sellerGuide = leadMagnets.find((guide) => guide.slug === "the-woodlands-luxury-seller-guide")!;

const credibility = [
  "The Woodlands & North Houston",
  "Direct representation by Josh",
  "Buyer & seller guidance",
  brokerageName
];

const clientPaths = [
  {
    eyebrow: "Buying In The Woodlands",
    title: "Compare the village, property and daily-life fit.",
    copy:
      "Evaluate current options through the details that change the decision: section, lot, condition, ownership costs, commute patterns, amenities and property-specific due diligence.",
    href: "/buying-a-home-the-woodlands",
    cta: "Plan a Woodlands home search"
  },
  {
    eyebrow: "Selling In The Woodlands",
    title: "Build the price and launch around the real comparison set.",
    copy:
      "Position the home against the alternatives buyers will see, then align preparation, media, access, negotiation and timing with the seller's priorities.",
    href: "/the-woodlands-listing-agent",
    cta: "Review the listing strategy"
  }
];

const realtorChecklist = [
  "Can explain village and micro-location differences without relying on generic city claims",
  "Can show how price, condition, terms and appraisal risk will be evaluated",
  "Uses current property information and identifies what still needs to be verified",
  "Makes representation, communication and the next decision clear before asking for a commitment"
];

const communities = [
  { name: "The Woodlands", href: "/the-woodlands-luxury-homes", detail: "Distinctive homes, village context, golf, water and Town Center access." },
  { name: "Carlton Woods", href: "/carlton-woods-homes-for-sale", detail: "Gated estate settings, golf frontage, architecture and privacy considerations." },
  { name: "East Shore", href: "/east-shore-homes-for-sale", detail: "Waterway proximity, refined architecture and lock-and-leave property formats." },
  { name: "Creekside Park", href: "/creekside-park-homes-for-sale", detail: "Newer construction, trails, lot setting and builder-quality comparisons." },
  { name: "Sterling Ridge", href: "/sterling-ridge-homes-for-sale", detail: "Established homes, golf context, condition and village-level positioning." },
  { name: "Magnolia", href: "/magnolia-homes-for-sale", detail: "Acreage, custom homes, utilities, privacy and new-construction competition." }
];

const strategy = [
  { title: "Positioning", copy: "Define the home's strongest market position before launch, using the property itself and the buyer's real alternatives." },
  { title: "Presentation", copy: "Shape preparation, photography, copy and the showing experience around what makes the property distinct." },
  { title: "Negotiation", copy: "Compare price, financing, appraisal exposure, timing and certainty as one seller decision." }
];

const selectedExperience: Array<{ title: string; detail: string; image?: string }> = [];
const approvedTestimonials: Array<{ quote: string; name: string; context: string }> = [];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    getRealEstateAgentSchema(),
    getAgentAuthorSchema(),
    getBrokerageSchema(),
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: siteName,
      url: absoluteUrl("/"),
      publisher: { "@id": absoluteUrl("/#agent") }
    },
    {
      "@type": "WebPage",
      "@id": absoluteUrl("/#webpage"),
      url: absoluteUrl("/"),
      name: "The Woodlands Realtor | Josh Wisdom",
      description: "Direct buyer and seller representation for distinctive homes throughout The Woodlands and North Houston.",
      isPartOf: { "@id": absoluteUrl("/#website") },
      about: { "@id": absoluteUrl("/#agent") },
    }
  ]
};

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`eyebrow ${dark ? "text-[#dfc894]" : "text-bronze"}`}>{children}</p>;
}

function SectionIntro({ eyebrow, title, copy, dark = false }: { eyebrow: string; title: string; copy?: string; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">{title}</h2>
      {copy ? <p className={`mt-6 max-w-2xl text-lg leading-8 ${dark ? "text-white/70" : "text-neutral-600"}`}>{copy}</p> : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="bg-ivory text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader variant="overlay" />

      <section className="relative grid min-h-[88svh] items-end overflow-hidden bg-ink px-5 pb-32 pt-32 text-white md:px-10 md:pb-20">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 border-l border-white/10 bg-[linear-gradient(135deg,transparent_0_48%,rgba(223,200,148,.16)_48%_48.5%,transparent_48.5%_100%)]" />
        <div aria-hidden="true" className="absolute -right-32 top-16 h-96 w-96 rounded-full border border-white/10 md:h-[38rem] md:w-[38rem]" />
        <div className="relative mx-auto w-full max-w-7xl">
          <Eyebrow dark>Josh Wisdom · The Woodlands &amp; North Houston</Eyebrow>
          <h1 className="editorial-heading mt-6 max-w-5xl text-5xl leading-[.98] md:text-7xl md:leading-[.95] lg:text-8xl">
            The Woodlands Realtor for distinctive homes.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
            Direct local guidance for sellers and buyers—from pricing, positioning and tailored marketing to property comparison, due diligence and negotiation.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <TrackedLink href={valuationFormHref} eventName="click_home_value" eventParams={{ placement: "homepage_hero" }} className="button-primary">
              Request a Private Home Valuation <ArrowRight size={17} aria-hidden="true" />
            </TrackedLink>
            <Link href="/about-josh" className="button-secondary-dark">Meet Josh Wisdom</Link>
          </div>
        </div>
      </section>

      <ListingFeeOffer />

      <section aria-label="Verified service context" className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-stone-200 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:px-10 lg:grid-cols-4">
          {credibility.map((item) => <p key={item} className="px-4 py-6 text-center text-sm font-semibold tracking-wide">{item}</p>)}
        </div>
      </section>

      <section className="section-shell">
        <SectionIntro
          eyebrow="The Woodlands Realtor"
          title="Local knowledge should make the decision clearer."
          copy="The Woodlands is a collection of villages, sections and property types—not one interchangeable market. Josh helps clients turn those differences into a practical buying or selling plan."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {clientPaths.map((path) => (
            <article key={path.eyebrow} className="border border-stone-300 bg-white p-7 md:p-9">
              <Eyebrow>{path.eyebrow}</Eyebrow>
              <h3 className="editorial-heading mt-6 text-3xl leading-tight md:text-4xl">{path.title}</h3>
              <p className="mt-5 leading-7 text-neutral-600">{path.copy}</p>
              <Link href={path.href} className="text-link mt-7">
                {path.cta} <ArrowRight size={17} />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-8 border border-stone-300 bg-[#e8e0d2] p-7 md:p-10 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <Eyebrow>Before You Choose An Agent</Eyebrow>
            <h3 className="editorial-heading mt-6 text-3xl leading-tight md:text-4xl">Ask for evidence, process and local reasoning.</h3>
            <Link href="/the-woodlands-realtor" className="text-link mt-7">
              Explore Josh's Woodlands guidance <ArrowRight size={17} />
            </Link>
          </div>
          <ul className="grid gap-4">
            {realtorChecklist.map((item) => (
              <li key={item} className="flex gap-3 border-b border-stone-400 pb-4 leading-7">
                <Check size={18} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white">
        <div className="section-shell">
        <SectionIntro eyebrow="Selected Communities" title="Local differences shape buyer perception." copy="Six priority markets, each approached through its property types, setting, condition, access and likely buyer comparison set." />
        <div className="mt-12 grid border-l border-t border-stone-300 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((community, index) => (
            <Link key={community.name} href={community.href} className="group min-h-64 border-b border-r border-stone-300 bg-white p-7 transition hover:bg-ink hover:text-white">
              <span className="text-xs font-semibold tracking-[.22em] text-bronze">0{index + 1}</span>
              <h3 className="editorial-heading mt-14 text-3xl">{community.name}</h3>
              <p className="mt-3 leading-7 text-neutral-600 transition group-hover:text-white/70">{community.detail}</p>
            </Link>
          ))}
        </div>
        <Link href="/communities" className="text-link mt-8">Explore all communities <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="section-shell">
          <SectionIntro dark eyebrow="Seller Strategy" title="A considered strategy for every stage of the sale." />
          <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {strategy.map((item, index) => (
              <article key={item.title} className="bg-ink p-8 md:min-h-80">
                <p className="text-xs font-semibold tracking-[.25em] text-[#dfc894]">0{index + 1}</p>
                <h3 className="editorial-heading mt-16 text-4xl">{item.title}</h3>
                <p className="mt-5 leading-7 text-white/70">{item.copy}</p>
              </article>
            ))}
          </div>
          <Link href="/sell-with-josh" className="text-link mt-9 text-white">View the Seller Strategy <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div className="border border-stone-300 bg-white p-8 md:p-12">
          <Eyebrow>Direct Representation</Eyebrow>
          <p className="editorial-heading mt-8 text-5xl">JW</p>
          <p className="mt-7 text-sm leading-6 text-neutral-500">Personal guidance from the first property review through pricing, launch, negotiation, and closing.</p>
        </div>
        <div>
          <Eyebrow>Josh Wisdom</Eyebrow>
          <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">Local market knowledge. Personal representation.</h2>
          <p className="mt-7 text-lg leading-8 text-neutral-600">
            Josh works directly with homeowners to evaluate preparation, pricing, marketability, financing concerns and offers. His role is to make the tradeoffs visible before they become expensive decisions.
          </p>
          <p className="mt-4 leading-7 text-neutral-600">Every recommendation is tied to the property, the seller's priorities, and the alternatives buyers will compare in the current market.</p>
          <Link href="/about-josh" className="text-link mt-8">About Josh <ArrowRight size={17} /></Link>
        </div>
      </section>

      {selectedExperience.length ? <section className="border-y border-stone-200 bg-white">
        <div className="section-shell">
          <SectionIntro eyebrow="Selected Experience" title="Proof should be specific, verified and permitted." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">{selectedExperience.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
        </div>
      </section> : null}

      <section className="section-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro eyebrow="Market Intelligence" title="Useful context before a pricing decision." copy="Research-backed guidance on pricing, preparation, ownership costs, property risk, and the decisions Woodlands-area buyers and sellers face." />
          <Link href="/market-insights" className="text-link">View Market Insights <ArrowRight size={17} /></Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {latestInsights.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group border-t border-ink py-6">
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-bronze">{getBlogReadingTime(post)}</p>
              <h3 className="editorial-heading mt-5 text-3xl leading-tight group-hover:underline">{post.title}</h3>
              <p className="mt-4 line-clamp-3 leading-7 text-neutral-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {approvedTestimonials.length ? (
        <section className="section-shell" aria-label="Client testimonials">
          {approvedTestimonials.map((item) => <blockquote key={item.quote}><p>{item.quote}</p><cite>{item.name}, {item.context}</cite></blockquote>)}
        </section>
      ) : null}

      <section className="border-y border-stone-200 bg-[#e8e0d2]">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <Eyebrow>Seller Guide</Eyebrow>
            <h2 className="editorial-heading mt-5 text-4xl leading-[1.02] md:text-6xl">The Woodlands Luxury Seller's Guide</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">{sellerGuide.description}</p>
            <TrackedLink href={`/guides/${sellerGuide.slug}`} eventName="seller_guide_download" eventParams={{ placement: "homepage" }} className="button-primary mt-8">
              Download the Luxury Seller Guide <ArrowRight size={17} />
            </TrackedLink>
          </div>
          <ul className="grid gap-4 border-t border-stone-400 pt-6">
            {["Pricing and preparation framework", "Property presentation and launch planning", "Offer, appraisal and negotiation considerations"].map((item) => (
              <li key={item} className="flex gap-3 border-b border-stone-400 pb-4"><Check size={18} className="mt-1 shrink-0 text-bronze" /> {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="section-shell text-center">
          <Eyebrow dark>Private Consultation</Eyebrow>
          <h2 className="editorial-heading mx-auto mt-5 max-w-4xl text-5xl leading-[1.02] md:text-7xl">Considering a move? Begin with a private conversation.</h2>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <TrackedLink href={valuationFormHref} eventName="click_home_value" eventParams={{ placement: "homepage_final" }} className="button-primary">Request a Private Home Valuation <ArrowRight size={17} /></TrackedLink>
            <TrackedLink href={agentPhoneHref} eventName="click_call" eventParams={{ placement: "homepage_final" }} className="button-secondary-dark"><Phone size={17} /> Call {agentName} · {agentPhone}</TrackedLink>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
