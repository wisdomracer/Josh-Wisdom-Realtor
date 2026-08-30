import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import { notFound } from "next/navigation";
import { LeadForm } from "../../../components/LeadForm";
import { AuthorProfile } from "../../../components/AuthorProfile";
import { SiteFooter } from "../../../components/SiteFooter";
import { SiteHeader } from "../../../components/SiteHeader";
import { getLeadMagnet, getLeadMagnetWordCount, leadMagnets } from "../../../lib/lead-magnets";
import { absoluteUrl, agentEntityId, getAgentAuthorSchema, siteName } from "../../../lib/site";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const guideMetaTitles: Record<string, string> = {
  "7-mistakes-woodlands-sellers-make-before-listing": "7 Mistakes Woodlands Sellers Make"
};

export function generateStaticParams() {
  return leadMagnets.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getLeadMagnet(slug);

  if (!guide) {
    return {};
  }

  const metaTitle = guideMetaTitles[guide.slug] || guide.title;

  return {
    title: metaTitle,
    description: guide.description,
    alternates: {
      canonical: absoluteUrl(`/guides/${guide.slug}`)
    },
    openGraph: {
      type: "article",
      title: `${metaTitle} | Josh Wisdom Realtor`,
      description: guide.description,
      url: absoluteUrl(`/guides/${guide.slug}`),
      publishedTime: guide.updated,
      modifiedTime: guide.updated,
      authors: [absoluteUrl("/about-josh")],
      siteName,
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: `${guide.title} by Josh Wisdom Realtor`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${metaTitle} | Josh Wisdom Realtor`,
      description: guide.description
    }
  };
}

export default async function LeadMagnetPage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getLeadMagnet(slug);

  if (!guide) {
    notFound();
  }

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: guide.title,
      description: guide.description,
      url: absoluteUrl(`/guides/${guide.slug}`),
      dateModified: guide.updated,
      about: { "@id": agentEntityId },
      potentialAction: {
        "@type": "ContactAction",
        target: absoluteUrl(`/guides/${guide.slug}`)
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      image: {
        "@type": "ImageObject",
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630
      },
      datePublished: guide.updated,
      dateModified: guide.updated,
      author: getAgentAuthorSchema(),
      publisher: { "@id": agentEntityId },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl(`/guides/${guide.slug}`)
      },
      articleSection: guide.sections.map((section) => section.heading),
      wordCount: getLeadMagnetWordCount(guide),
      inLanguage: "en-US",
      isAccessibleForFree: true
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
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
          name: guide.title,
          item: absoluteUrl(`/guides/${guide.slug}`)
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.88fr_1.12fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">{guide.eyebrow}</p>
          <h1 className="text-5xl font-semibold leading-none tracking-tight md:text-8xl">{guide.title}</h1>
          <p className="mt-8 text-xl leading-9 text-neutral-600">{guide.promise}</p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            Complete guide below · Updated July 2026
          </p>

          <div className="mt-10 grid gap-4">
            {guide.bullets.map((item) => (
              <div key={item} className="flex items-start gap-3 border border-neutral-200 p-5 font-semibold">
                <Check className="mt-1 text-gold" size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="self-start">
          <div className="mb-6 border border-neutral-200 bg-bone p-6">
            <FileText className="mb-6 text-gold" size={30} />
            <h2 className="text-3xl font-semibold tracking-tight">
              {guide.formContext === "seller" ? "Request a property-specific value review." : "Apply this guide to your property."}
            </h2>
            <p className="mt-3 leading-7 text-neutral-600">
              {guide.formContext === "seller"
                ? "Share the address and timing so Josh can review the property context behind the framework."
                : "The full resource is already on this page. Use the optional form for a private conversation about your property, timing, or next decision."}
            </p>
          </div>
          <LeadForm source={`guide-${guide.slug}`} compact context={guide.formContext || "consultation"} />
        </aside>
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Complete Seller Resource</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Use the framework before you list.</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">
              Work through each section with the exact property, current records, market evidence, and seller priorities in mind. Items that involve legal, tax, title, insurance, inspection, appraisal, or association questions should be confirmed with the appropriate qualified professional.
            </p>
          </div>

          <div className="mt-12 grid gap-6">
            {guide.sections.map((section) => (
              <article key={section.heading} className="border border-neutral-200 bg-white p-7 shadow-luxury md:p-10">
                <div className="grid gap-7 md:grid-cols-[0.78fr_1.22fr]">
                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight">{section.heading}</h3>
                    <p className="mt-4 leading-8 text-neutral-600">{section.body}</p>
                  </div>
                  <ul className="grid gap-3">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-3 border-b border-neutral-100 pb-3 leading-7 text-neutral-700 last:border-0">
                        <Check className="mt-1 shrink-0 text-gold" size={18} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold">Guide Questions</p>
            <h2 className="text-4xl font-semibold tracking-tight">Before you apply it to the property.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {guide.faqs.map((faq) => (
              <article key={faq.question} className="border border-neutral-200 bg-white p-7 shadow-luxury">
                <h3 className="text-2xl font-semibold">{faq.question}</h3>
                <p className="mt-4 leading-8 text-neutral-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8 md:px-10">
        <AuthorProfile updated={guide.updated} context="guide" />
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.75fr_1.25fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Related Guides</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">More seller resources.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {leadMagnets
            .filter((item) => item.slug !== guide.slug)
            .map((item) => (
              <Link key={item.slug} href={`/guides/${item.slug}`} className="group border border-neutral-200 p-5 transition hover:border-gold">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold">{item.eyebrow}</p>
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                  View guide <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
