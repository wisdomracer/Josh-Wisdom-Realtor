import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Calendar, CheckCircle2, ClipboardCheck, Mail, MessageCircle, Phone } from "lucide-react";
import { ConversionTracker } from "../../components/ConversionTracker";
import { SiteFooter } from "../../components/SiteFooter";
import { TrackedLink } from "../../components/TrackedLink";
import { agentEmail, agentPhone, agentPhoneHref, agentTextHref, calendarUrl } from "../../lib/site";

export const metadata: Metadata = {
  title: "Home Value Request Received",
  description:
    "Confirmation page for The Woodlands home value requests submitted to Josh Wisdom Realtor.",
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true
    }
  }
};

const nextSteps = [
  {
    number: "01",
    title: "Property context review",
    copy: "Josh reviews the address, village or neighborhood, property details, condition, updates, and the selling timeline you shared."
  },
  {
    number: "02",
    title: "Relevant market comparison",
    copy: "The review considers the homes a likely buyer may compare, including meaningful differences in lot, location, presentation, and features."
  },
  {
    number: "03",
    title: "Private follow-up",
    copy: "Josh will use the contact details you provided to discuss the property, answer questions, and identify a sensible next step without pressure."
  }
];

const sellerResources = [
  {
    href: "/trust/seller-process",
    eyebrow: "Your Roadmap",
    title: "Review the seller process",
    copy: "See how pricing, preparation, launch, negotiation, and closing fit together.",
    icon: ClipboardCheck
  },
  {
    href: "/seller-net-proceeds-calculator-the-woodlands",
    eyebrow: "Financial Planning",
    title: "Estimate potential net proceeds",
    copy: "Build a planning scenario for payoff, closing costs, concessions, and other expenses.",
    icon: Calculator
  },
  {
    href: "/the-woodlands-listing-agent",
    eyebrow: "Seller Strategy",
    title: "Explore the listing approach",
    copy: "Understand the preparation, positioning, marketing, and negotiation strategy behind a premium launch.",
    icon: ArrowRight
  }
];

export default function HomeValueRequestReceivedPage() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <ConversionTracker eventName="valuation_thank_you" params={{ source: "home-value-request-received" }} />

      <div className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <Link href="/" className="text-sm font-semibold uppercase tracking-[0.18em]" aria-label="The Woodlands Listing Agent home">
            Josh Wisdom <span className="text-gold">Realtor</span>
          </Link>
          <TrackedLink
            href={agentPhoneHref}
            eventName="click_call"
            eventParams={{ location: "valuation_thank_you_header" }}
            className="inline-flex items-center gap-2 text-sm font-semibold"
          >
            <Phone size={16} className="text-gold" /> {agentPhone}
          </TrackedLink>
        </div>
      </div>

      <section className="bg-ink px-5 py-20 text-white md:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <CheckCircle2 className="mx-auto mb-7 text-gold" size={50} aria-hidden="true" />
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-gold">Request Received</p>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
            Your private home value request is in.
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-neutral-300 md:text-xl md:leading-9">
            Thank you for trusting Josh with the first look at your property. Your request will be reviewed personally,
            with the local context and property details that an instant estimate cannot fully account for.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <TrackedLink
              href={agentTextHref}
              eventName="click_text"
              eventParams={{ location: "valuation_thank_you_hero" }}
              className="inline-flex h-14 items-center justify-center gap-3 bg-gold px-7 text-xs font-bold uppercase tracking-[0.2em] text-ink"
            >
              Text Josh <MessageCircle size={18} />
            </TrackedLink>
            {calendarUrl !== "/#contact" ? (
              <TrackedLink
                href={calendarUrl}
                eventName="click_listing_consultation"
                eventParams={{ location: "valuation_thank_you_hero" }}
                className="inline-flex h-14 items-center justify-center gap-3 border border-white/40 px-7 text-xs font-bold uppercase tracking-[0.2em] text-white"
              >
                Book a Conversation <Calendar size={18} />
              </TrackedLink>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">What Happens Next</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              A thoughtful review, not an automated number.
            </h2>
            <p className="mt-6 leading-8 text-neutral-600">
              No additional action is required right now. If there is a detail that may materially affect value—such
              as a renovation, unusual lot feature, recent inspection, or specific timing concern—send it directly so
              it can be considered with your request.
            </p>
          </div>
          <div className="grid gap-px bg-neutral-200 md:grid-cols-3">
            {nextSteps.map((step) => (
              <article key={step.number} className="bg-white p-7 lg:p-8">
                <p className="text-sm font-semibold text-gold">{step.number}</p>
                <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 leading-7 text-neutral-600">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50 px-5 py-20 md:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">While You Wait</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">Useful seller planning resources.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {sellerResources.map((resource) => {
              const Icon = resource.icon;
              return (
                <Link key={resource.href} href={resource.href} className="group border border-neutral-200 bg-white p-7 transition hover:border-gold">
                  <Icon className="text-gold" size={24} aria-hidden="true" />
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.25em] text-neutral-500">{resource.eyebrow}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{resource.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-600">{resource.copy}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
                    Continue <ArrowRight size={16} className="text-gold transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 text-center md:px-10 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Need To Add A Detail?</p>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">Reach Josh directly.</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-neutral-600">
          Include the property address when calling, texting, or emailing so the additional information can be matched
          to your valuation request.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
          <TrackedLink
            href={agentPhoneHref}
            eventName="click_call"
            eventParams={{ location: "valuation_thank_you_contact" }}
            className="inline-flex h-14 items-center justify-center gap-3 bg-ink px-7 text-xs font-bold uppercase tracking-[0.2em] text-white"
          >
            Call {agentPhone} <Phone size={18} />
          </TrackedLink>
          <TrackedLink
            href={agentTextHref}
            eventName="click_text"
            eventParams={{ location: "valuation_thank_you_contact" }}
            className="inline-flex h-14 items-center justify-center gap-3 border border-ink px-7 text-xs font-bold uppercase tracking-[0.2em]"
          >
            Send A Text <MessageCircle size={18} />
          </TrackedLink>
          <TrackedLink
            href={`mailto:${agentEmail}?subject=Home%20Value%20Request%20Detail`}
            eventName="click_email"
            eventParams={{ location: "valuation_thank_you_contact" }}
            className="inline-flex h-14 items-center justify-center gap-3 border border-ink px-7 text-xs font-bold uppercase tracking-[0.2em]"
          >
            Email Josh <Mail size={18} />
          </TrackedLink>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
