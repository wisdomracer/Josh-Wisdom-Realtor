import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { LeadForm } from "../../components/LeadForm";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { TrackedLink } from "../../components/TrackedLink";
import {
  absoluteUrl,
  agentEmail,
  agentPhone,
  agentPhoneHref,
  agentTextHref,
  brokerageAddress,
  brokerageName,
  calendarConfigured,
  calendarUrl,
  complianceConfig,
  getRealEstateAgentSchema,
  siteName,
  valuationFormHref
} from "../../lib/site";

const pageDescription =
  "Contact Josh Wisdom for a private home valuation, listing consultation, buyer search, or relocation guidance in The Woodlands, Texas.";

export const metadata: Metadata = {
  title: "Contact Josh Wisdom | The Woodlands Realtor",
  description: pageDescription,
  alternates: {
    canonical: absoluteUrl("/contact")
  },
  openGraph: {
    type: "website",
    title: "Contact Josh Wisdom | The Woodlands Realtor",
    description: pageDescription,
    url: absoluteUrl("/contact"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Contact Josh Wisdom Realtor in The Woodlands, Texas"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Josh Wisdom | The Woodlands Realtor",
    description: pageDescription
  }
};

const startingPoints = [
  {
    title: "Selling a Woodlands Home",
    href: valuationFormHref,
    copy: "Start with the address, condition, timing, and the pricing or preparation decision you need to make.",
    action: "Request private home value"
  },
  {
    title: "Buying in The Woodlands",
    href: "/homes-for-sale-the-woodlands-tx",
    copy: "Share your preferred villages, property style, budget, timing, commute, and must-have features.",
    action: "Plan a home search"
  },
  {
    title: "Relocating to North Houston",
    href: "/the-woodlands-relocation-guide",
    copy: "Compare communities through daily lifestyle, commute, property condition, restrictions, and resale context.",
    action: "Review relocation guide"
  }
];

const nextSteps = [
  {
    number: "01",
    title: "Josh Reviews The Context",
    copy: "The first review focuses on the property or search, your timing, the decision you need to make, and any details that should shape the conversation."
  },
  {
    number: "02",
    title: "You Choose The Useful Next Step",
    copy: "That may be a private valuation conversation, preparation priorities, a focused buyer search, relocation guidance, or simply an answer before you are ready to move."
  },
  {
    number: "03",
    title: "The Advice Becomes Property-Specific",
    copy: "Current competition, relevant sales, condition, village or community context, contract risk, and timing are applied only after the exact situation is understood."
  }
];

const contactFaq = [
  {
    question: "What should a seller include in the first message?",
    answer:
      "The property address, preferred timing, recent improvements, known repair questions, and the decision you are trying to make are the most useful starting points."
  },
  {
    question: "Can buyers and relocation clients contact Josh?",
    answer:
      "Yes. Include the communities you are considering, target price, property priorities, move timing, and any commute or lifestyle requirements that will shape the search."
  },
  {
    question: "Is the home-value request an instant estimate?",
    answer:
      "No. It begins a property-specific review of the address, condition, improvements, relevant sales, current competition, timing, and seller priorities."
  },
  {
    question: "Do I need to be ready to list before contacting Josh?",
    answer:
      "No. An early conversation can help you compare selling now, preparing first, waiting, or gathering more information without committing to a public launch."
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "Josh reviews the information you shared and follows up through your preferred method to clarify the property, search, timeline, and next decision."
  },
  {
    question: "Will my property inquiry be published?",
    answer:
      "No. Information submitted through the form is used to respond to your private real estate inquiry and is not published as property content on the site."
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": absoluteUrl("/contact#webpage"),
      url: absoluteUrl("/contact"),
      name: "Contact Josh Wisdom Realtor",
      description: pageDescription,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: siteName,
        url: absoluteUrl("/")
      },
      about: { "@id": absoluteUrl("/#agent") }
    },
    {
      ...getRealEstateAgentSchema()
    },
    {
      "@type": "FAQPage",
      mainEntity: contactFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer }
      }))
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Contact Josh Wisdom", item: absoluteUrl("/contact") }
      ]
    }
  ]
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <SiteHeader />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.82fr_1.18fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Private Real Estate Consultation</p>
          <h1 className="text-5xl font-semibold leading-none tracking-tight md:text-8xl">Contact Josh Wisdom</h1>
          <p className="mt-8 max-w-2xl text-xl leading-9 text-neutral-600">
            Start with the property, timeline, and decision in front of you. Josh works with Woodlands-area sellers,
            buyers, and relocation clients who want a clear next step rather than a generic sales pitch.
          </p>

          <div className="mt-10 grid gap-3">
            <TrackedLink
              href={agentPhoneHref}
              eventName="click_call"
              eventParams={{ placement: "contact_page" }}
              className="flex min-h-16 items-center gap-4 border border-neutral-200 p-5 font-semibold transition hover:border-gold"
            >
              <Phone className="text-gold" size={21} /> Call {agentPhone}
            </TrackedLink>
            <TrackedLink
              href={agentTextHref}
              eventName="click_text"
              eventParams={{ placement: "contact_page" }}
              className="flex min-h-16 items-center gap-4 border border-neutral-200 p-5 font-semibold transition hover:border-gold"
            >
              <MessageSquare className="text-gold" size={21} /> Text {agentPhone}
            </TrackedLink>
            <TrackedLink
              href={`mailto:${agentEmail}`}
              eventName="click_email"
              eventParams={{ placement: "contact_page" }}
              className="flex min-h-16 items-center gap-4 border border-neutral-200 p-5 font-semibold transition hover:border-gold"
            >
              <Mail className="text-gold" size={21} /> {agentEmail}
            </TrackedLink>
            {calendarConfigured ? (
              <TrackedLink
                href={calendarUrl}
                eventName="click_listing_consultation"
                eventParams={{ placement: "contact_page", configured: true }}
                className="flex min-h-16 items-center gap-4 border border-gold bg-bone p-5 font-semibold transition hover:bg-white"
              >
                <Calendar className="text-gold" size={21} /> Schedule a private consultation
              </TrackedLink>
            ) : null}
          </div>
        </div>

        <div id="consultation-form" className="self-start scroll-mt-24">
          <div className="mb-5 border-l-2 border-gold pl-5">
            <p className="font-semibold">Tell Josh how you prefer to be contacted.</p>
            <p className="mt-2 leading-7 text-neutral-600">
              Your information is used to respond to this request and is not published on the site.
            </p>
          </div>
          <LeadForm source="contact-page" context="consultation" />
        </div>
      </section>

      <section className="border-y border-neutral-200 px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">What Happens Next</p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">A clear conversation before any commitment.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
            Reaching out does not require a listing agreement, a finished renovation plan, or a decision to move. It starts with understanding the situation well enough to identify the useful next step.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {nextSteps.map((step) => (
              <article key={step.number} className="border border-neutral-200 p-7">
                <p className="text-sm font-bold tracking-[0.22em] text-gold">{step.number}</p>
                <h3 className="mt-5 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Choose Your Starting Point</p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">A useful first step for the move you are considering.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {startingPoints.map((item) => (
              <TrackedLink
                key={item.href}
                href={item.href}
                eventName="click_contact_path"
                eventParams={{ path: item.title }}
                className="group border border-neutral-200 bg-white p-7 transition hover:border-gold"
              >
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{item.copy}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                  {item.action} <ArrowRight size={17} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.82fr_1.18fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Local Service Area</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">The Woodlands first, with North Houston reach.</h2>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Local guidance covers The Woodlands villages and nearby markets including Tomball, Spring, Magnolia,
            Conroe, Montgomery, and Lake Conroe. Property facts and location-dependent details are verified for the
            exact address rather than assumed from a broad area name.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["The Woodlands Villages", "/the-woodlands-villages"],
            ["Carlton Woods", "/carlton-woods-homes-for-sale"],
            ["East Shore", "/east-shore-homes-for-sale"],
            ["Creekside Park", "/creekside-park-homes-for-sale"],
            ["Tomball", "/tomball-homes-for-sale"],
            ["Lake Conroe", "/lake-conroe-luxury-homes"]
          ].map(([label, href]) => (
            <Link key={href} href={href} className="flex items-center justify-between border border-neutral-200 p-5 font-semibold transition hover:border-gold">
              <span className="inline-flex items-center gap-3"><MapPin className="text-gold" size={18} /> {label}</span>
              <ArrowRight size={17} />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-white md:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold-soft">Professional Transparency</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Know who you are contacting.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="border border-white/15 p-6">
              <ShieldCheck className="text-gold-soft" size={24} />
              <h3 className="mt-5 text-2xl font-semibold">Brokerage</h3>
              <p className="mt-3 leading-7 text-white/75">{brokerageName}</p>
              <p className="leading-7 text-white/75">{brokerageAddress}</p>
              {complianceConfig.licenseInfo ? <p className="mt-2 leading-7 text-white/75">{complianceConfig.licenseInfo}</p> : null}
            </div>
            <div className="border border-white/15 p-6">
              <ShieldCheck className="text-gold-soft" size={24} />
              <h3 className="mt-5 text-2xl font-semibold">Texas Disclosures</h3>
              <div className="mt-4 grid gap-3 font-semibold">
                <a href={complianceConfig.consumerProtectionNoticeUrl} target="_blank" rel="noopener noreferrer">Consumer Protection Notice</a>
                <a href={complianceConfig.informationAboutBrokerageServicesUrl} target="_blank" rel="noopener noreferrer">Information About Brokerage Services</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Before You Reach Out</p>
        <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">Common first-contact questions.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {contactFaq.map((item) => (
            <article key={item.question} className="border border-neutral-200 p-7">
              <h3 className="text-2xl font-semibold">{item.question}</h3>
              <p className="mt-4 leading-7 text-neutral-600">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
