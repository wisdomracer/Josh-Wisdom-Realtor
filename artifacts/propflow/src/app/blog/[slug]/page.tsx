import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { LeadForm } from "../../../components/LeadForm";
import { AuthorProfile } from "../../../components/AuthorProfile";
import { SiteFooter } from "../../../components/SiteFooter";
import { SiteHeader } from "../../../components/SiteHeader";
import { blogPosts, getBlogPost, getBlogReadingTime, getBlogWordCount } from "../../../lib/blog-posts";
import { absoluteUrl, agentEntityId, agentName, getAgentAuthorSchema, primaryMarkets, sellerServices, valuationFormHref } from "../../../lib/site";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const blogMetaTitles: Record<string, string> = {
  "how-long-does-it-take-to-sell-a-home-in-the-woodlands": "How Long to Sell a Woodlands Home?",
  "questions-to-ask-before-hiring-a-woodlands-realtor": "Questions to Ask a Woodlands Realtor",
  "pre-listing-checklist-for-woodlands-luxury-sellers": "Woodlands Luxury Seller Checklist",
  "how-much-will-i-net-selling-my-woodlands-home": "Woodlands Home Sale Net Proceeds",
  "what-to-look-for-in-a-woodlands-listing-agent": "Choosing a Woodlands Listing Agent",
  "seller-closing-costs-the-woodlands-tx": "Seller Closing Costs in The Woodlands",
  "should-i-renovate-before-selling-my-woodlands-home": "Renovate Before Selling in The Woodlands?",
  "how-to-sell-and-buy-a-home-at-the-same-time-the-woodlands": "Sell And Buy A Home In The Woodlands",
  "property-taxes-the-woodlands-tx": "Property Taxes In The Woodlands, TX",
  "flood-risk-flood-insurance-the-woodlands-tx": "Flood Risk In The Woodlands, TX",
  "does-the-woodlands-have-hoa-fees-covenants-associations": "Does The Woodlands Have HOA Fees?",
  "private-vs-public-luxury-home-listing-the-woodlands": "Private Vs Public Luxury Home Marketing",
  "luxury-home-due-diligence-the-woodlands-tx": "Woodlands Luxury Home Due Diligence",
  "buyer-closing-costs-the-woodlands-tx": "Buyer Closing Costs In The Woodlands"
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  const metaTitle = blogMetaTitles[post.slug] || post.title;

  return {
    title: metaTitle,
    description: post.description,
    alternates: {
      canonical: absoluteUrl(`/blog/${post.slug}`)
    },
    openGraph: {
      type: "article",
      title: `${metaTitle} | Josh Wisdom Realtor`,
      description: post.description,
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.published,
      modifiedTime: post.updated || post.published,
      authors: [absoluteUrl("/about-josh")],
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: `${post.title} by Josh Wisdom Realtor`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${metaTitle} | Josh Wisdom Realtor`,
      description: post.description,
      images: [absoluteUrl("/og.png")]
    }
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const preferredRelatedPosts = (post.relatedSlugs || [])
    .map((relatedSlug) => blogPosts.find((relatedPost) => relatedPost.slug === relatedSlug))
    .filter((relatedPost): relatedPost is (typeof blogPosts)[number] => Boolean(relatedPost));
  const relatedPosts = [
    ...preferredRelatedPosts,
    ...blogPosts.filter((relatedPost) => relatedPost.slug !== post.slug)
  ]
    .filter((relatedPost) => relatedPost.slug !== post.slug)
    .filter((relatedPost, index, posts) => posts.findIndex((candidate) => candidate.slug === relatedPost.slug) === index)
    .slice(0, 3);
  const isBuyerPost = post.audience === "buyer";
  const isDualAudiencePost = post.audience === "both";
  const leadContext = isBuyerPost ? "buyer" : isDualAudiencePost ? "consultation" : "seller";
  const insightLabel = isBuyerPost ? "Buyer Insights" : isDualAudiencePost ? "Real Estate Insights" : "Seller Insights";
  const articleTopics = isBuyerPost
    ? ["The Woodlands home buying", "Luxury home due diligence", "Buyer representation"]
    : isDualAudiencePost
      ? ["The Woodlands real estate", "Buyer and seller decisions", "Property research"]
      : sellerServices;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: {
        "@type": "ImageObject",
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630
      },
      datePublished: post.published,
      dateModified: post.updated || post.published,
      author: getAgentAuthorSchema(),
      publisher: { "@id": agentEntityId },
      inLanguage: "en-US",
      isAccessibleForFree: true,
      articleSection: post.sections.map((section) => section.heading),
      wordCount: getBlogWordCount(post),
      about: articleTopics.map((service) => ({
        "@type": "Thing",
        name: service
      })),
      contentLocation: primaryMarkets.map((market) => ({
        "@type": "Place",
        name: market
      })),
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl(`/blog/${post.slug}`)
      },
      isRelatedTo: relatedPosts.map((relatedPost) => ({
        "@type": "Article",
        headline: relatedPost.title,
        url: absoluteUrl(`/blog/${relatedPost.slug}`)
      })),
      ...(post.resources?.length
        ? {
            citation: post.resources.map((resource) => ({
              "@type": "CreativeWork",
              name: resource.title,
              url: resource.href
            }))
          }
        : {})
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
          name: insightLabel,
          item: absoluteUrl("/blog")
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: absoluteUrl(`/blog/${post.slug}`)
        }
      ]
    }
  ];

  const publishedLabel = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${post.published}T12:00:00Z`)
  );
  const updatedLabel = post.updated
    ? new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
        new Date(`${post.updated}T12:00:00Z`)
      )
    : null;
  const readingTime = getBlogReadingTime(post);

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_0.68fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.32em] text-gold">
            {readingTime} · Published {publishedLabel}{updatedLabel ? ` · Updated ${updatedLabel}` : ""}
          </p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-7xl">{post.title}</h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">{post.description}</p>
          <p className="mt-6 text-sm leading-7 text-neutral-500">
            Published by <Link href="/about-josh" className="font-semibold text-ink underline decoration-gold underline-offset-4">{agentName}</Link> for Woodlands-area buyers and sellers.
          </p>

          {post.takeaways?.length ? (
            <section className="mt-10 border border-neutral-200 bg-bone p-7">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Key Takeaways</p>
              <div className="mt-5 grid gap-4">
                {post.takeaways.map((takeaway) => (
                  <div key={takeaway} className="flex items-start gap-3">
                    <Check className="mt-1 shrink-0 text-gold" size={18} aria-hidden="true" />
                    <p className="leading-7 text-neutral-700">{takeaway}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12 grid gap-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="border-t border-neutral-200 pt-8">
                <h2 className="text-3xl font-semibold tracking-tight">{section.heading}</h2>
                <p className="mt-4 text-lg leading-9 text-neutral-600">{section.body}</p>
                {section.bullets?.length ? (
                  <ul className="mt-5 grid gap-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 leading-8 text-neutral-600">
                        <Check className="mt-1.5 shrink-0 text-gold" size={17} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {post.resources?.length ? (
            <section className="mt-12 border-t border-neutral-200 pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Official Research Starting Points</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">Verify the exact address.</h2>
              <div className="mt-6 grid gap-4">
                {post.resources.map((resource) => (
                  <a
                    key={resource.href}
                    href={resource.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group border border-neutral-200 p-5 transition hover:border-gold"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold">{resource.title}</h3>
                      <ExternalLink className="shrink-0 text-gold" size={18} aria-hidden="true" />
                    </div>
                    <p className="mt-3 leading-7 text-neutral-600">{resource.description}</p>
                  </a>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-neutral-500">
                Links reviewed July 2026. Boundaries, records, standards, assignments, and maps can change; confirm current details with the responsible source and qualified professionals.
              </p>
            </section>
          ) : null}

          <aside className="mt-12 border-l-2 border-gold pl-6 text-sm leading-7 text-neutral-500">
            This article provides general real estate education, not a property valuation, legal opinion, tax advice, or insurance guidance. Verify current records, market data, and transaction requirements for the specific property.
          </aside>

          <div className="mt-10">
            <AuthorProfile updated={post.updated || post.published} context="article" />
          </div>
        </div>

        <aside className="self-start">
          <div className="mb-6 border border-neutral-200 bg-bone p-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-gold">
              {isBuyerPost ? "Buyer Next Step" : isDualAudiencePost ? "Buyer & Seller Next Step" : "Seller Next Step"}
            </p>
            <h2 className="text-2xl font-semibold">
              {isBuyerPost
                ? "Get property-specific search guidance."
                : isDualAudiencePost
                  ? "Get an address-specific plan."
                  : "Get a private pricing read."}
            </h2>
            <p className="mt-3 leading-7 text-neutral-600">
              {isBuyerPost
                ? "Share your preferred area, timing, and priorities to start a focused Woodlands home search."
                : isDualAudiencePost
                  ? "Share the property, timing, and decision you are working through for a private Woodlands real estate conversation."
                  : "Share the property address and timeline to start a listing strategy conversation."}
            </p>
          </div>
          <LeadForm source={`blog-${post.slug}`} compact context={leadContext} />
          <div className="mt-5 grid gap-3 text-sm font-semibold">
            {isBuyerPost || isDualAudiencePost ? (
              <Link href="/buying-a-home-the-woodlands" className="inline-flex items-center justify-between border border-neutral-200 px-5 py-4 hover:border-gold">
                Review Woodlands buyer strategy <ArrowRight size={17} className="text-gold" />
              </Link>
            ) : null}
            {!isBuyerPost ? (
              <Link href={valuationFormHref} className="inline-flex items-center justify-between border border-neutral-200 px-5 py-4 hover:border-gold">
                Request a home value review <ArrowRight size={17} className="text-gold" />
              </Link>
            ) : null}
            {!isBuyerPost ? (
              <Link href="/seller-net-proceeds-calculator-the-woodlands" className="inline-flex items-center justify-between border border-neutral-200 px-5 py-4 hover:border-gold">
                Estimate seller net proceeds <ArrowRight size={17} className="text-gold" />
              </Link>
            ) : null}
            {!isDualAudiencePost ? (
              <Link href={isBuyerPost ? "/the-woodlands-relocation-guide" : "/trust/seller-process"} className="inline-flex items-center justify-between border border-neutral-200 px-5 py-4 hover:border-gold">
                {isBuyerPost ? "Explore moving to The Woodlands" : "Review the seller process"} <ArrowRight size={17} className="text-gold" />
              </Link>
            ) : null}
          </div>
        </aside>
      </article>

      <section className="border-t border-neutral-200 px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.32em] text-gold">Related {insightLabel}</p>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}`}
                className="group border border-neutral-200 p-6 transition hover:border-gold"
              >
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">{getBlogReadingTime(relatedPost)}</p>
                <h2 className="text-2xl font-semibold tracking-tight">{relatedPost.title}</h2>
                <p className="mt-3 leading-7 text-neutral-600">{relatedPost.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                  Read guide <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
