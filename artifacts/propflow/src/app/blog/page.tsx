import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { blogPosts, getBlogPostsNewestFirst, getBlogReadingTime } from "../../lib/blog-posts";
import { absoluteUrl, agentEntityId, getAgentAuthorSchema, siteName, valuationFormHref } from "../../lib/site";

export const metadata: Metadata = {
  title: "The Woodlands Real Estate Blog",
  description:
    "Buyer and seller guides for The Woodlands covering pricing, preparation, luxury marketing, downsizing, ownership costs, due diligence, and closing decisions.",
  alternates: {
    canonical: absoluteUrl("/blog")
  },
  openGraph: {
    type: "website",
    title: "The Woodlands Real Estate Blog | Josh Wisdom Realtor",
    description:
      "Buyer and seller guidance for pricing, preparation, luxury marketing, ownership costs, and due diligence in The Woodlands.",
    url: absoluteUrl("/blog"),
    siteName,
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "The Woodlands real estate buyer and seller insights by Josh Wisdom Realtor"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Woodlands Real Estate Blog | Josh Wisdom Realtor",
    description: "Pricing, preparation, luxury marketing, ownership costs, and due diligence for The Woodlands buyers and sellers."
  }
};

const topicClusters = [
  {
    title: "Pricing, Value, And Seller Net",
    description: "Build a supported pricing range, understand property-specific value, and compare likely net proceeds rather than focusing only on list price.",
    slugs: [
      "how-to-price-a-home-in-the-woodlands",
      "private-home-valuation-vs-instant-estimate",
      "how-much-will-i-net-selling-my-woodlands-home",
      "seller-closing-costs-the-woodlands-tx"
    ]
  },
  {
    title: "Preparation, Condition, And Records",
    description: "Decide what to repair, renovate, document, disclose, and prepare before photography, showings, buyer diligence, and launch.",
    slugs: [
      "pre-listing-checklist-for-woodlands-luxury-sellers",
      "should-i-renovate-before-selling-my-woodlands-home",
      "creekside-park-seller-preparation-checklist"
    ]
  },
  {
    title: "Timing, Downsizing, And The Next Move",
    description: "Coordinate sale timing, possessions, proceeds, replacement housing, possession, and fallback decisions before a closing deadline controls the move.",
    slugs: [
      "downsizing-in-the-woodlands-tx",
      "how-to-sell-and-buy-a-home-at-the-same-time-the-woodlands",
      "how-long-does-it-take-to-sell-a-home-in-the-woodlands"
    ]
  },
  {
    title: "Luxury Marketing And Representation",
    description: "Evaluate preparation, property storytelling, media, exposure, privacy, listing-agent process, communication, and strategy before going public.",
    slugs: [
      "luxury-home-marketing-in-the-woodlands",
      "private-vs-public-luxury-home-listing-the-woodlands",
      "what-to-look-for-in-a-woodlands-listing-agent",
      "questions-to-ask-before-hiring-a-woodlands-realtor"
    ]
  },
  {
    title: "Community And Luxury Property Positioning",
    description: "Understand how buyers compare estate privacy, golf and club context, Waterway convenience, architecture, condition, setting, and lifestyle tradeoffs.",
    slugs: ["what-buyers-compare-in-carlton-woods", "selling-near-the-woodlands-waterway"]
  },
  {
    title: "Taxes, Covenants, And Property Risk",
    description: "Verify address-level property taxes, associations, Township standards, flood mapping, drainage, insurance, and ownership obligations before relying on a headline.",
    slugs: [
      "property-taxes-the-woodlands-tx",
      "does-the-woodlands-have-hoa-fees-covenants-associations",
      "flood-risk-flood-insurance-the-woodlands-tx"
    ]
  },
  {
    title: "Buyer Due Diligence And Cash To Close",
    description: "Investigate luxury-property complexity, inspections, title, survey, insurance, ownership costs, lender figures, credits, and final closing documents.",
    slugs: ["luxury-home-due-diligence-the-woodlands-tx", "buyer-closing-costs-the-woodlands-tx"]
  }
];

const newestBlogPosts = getBlogPostsNewestFirst();

export default function BlogIndexPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": absoluteUrl("/blog#collection"),
      name: "The Woodlands Real Estate Blog",
      description: metadata.description,
      url: absoluteUrl("/blog"),
      inLanguage: "en-US",
      author: getAgentAuthorSchema(),
      publisher: { "@id": agentEntityId },
      mainEntity: {
        "@type": "ItemList",
        name: "The Woodlands buyer and seller insight articles",
        numberOfItems: blogPosts.length,
        itemListElement: newestBlogPosts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            url: absoluteUrl(`/blog/${post.slug}`),
            datePublished: post.published,
            dateModified: post.updated || post.published,
            author: {
              "@id": absoluteUrl("/about-josh#profile")
            }
          }
        }))
      }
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
          name: "Buyer And Seller Insights",
          item: absoluteUrl("/blog")
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Buyer &amp; Seller Insights</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-8xl">
          The Woodlands Real Estate Blog
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">
          Property-specific guidance for buyers and sellers making pricing, preparation, marketing, due-diligence,
          ownership-cost, and closing decisions in The Woodlands.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {topicClusters.map((cluster, index) => (
            <section key={cluster.title} className="border border-neutral-200 bg-bone p-7 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">Decision Path {String(index + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">{cluster.title}</h2>
              <p className="mt-4 leading-7 text-neutral-600">{cluster.description}</p>
              <div className="mt-6 grid gap-3 border-t border-neutral-200 pt-5">
                {cluster.slugs.map((slug) => {
                  const post = blogPosts.find((candidate) => candidate.slug === slug);

                  return post ? (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className="group inline-flex items-start justify-between gap-4 font-semibold">
                      <span>{post.title}</span>
                      <ArrowRight size={17} className="mt-1 shrink-0 text-gold transition group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  ) : null;
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 border-t border-neutral-200 pt-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">All Woodlands Guides</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">Research the decision before making it.</h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {newestBlogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group border border-neutral-200 p-8 transition hover:border-gold">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">
                {post.audience === "buyer" ? "Buyer Guide" : post.audience === "both" ? "Buyer & Seller Guide" : "Seller Guide"}
                {" · "}{getBlogReadingTime(post)}{" · "}Updated {post.updated || post.published}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">{post.title}</h2>
              <p className="mt-4 leading-8 text-neutral-600">{post.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                Read article <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Property-Specific Next Step</p>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">Apply the research to a real property.</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              A private conversation can connect current competition, condition, ownership costs, preparation, due diligence,
              timing, and negotiation strategy to one address.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link href={valuationFormHref} className="inline-flex h-14 items-center justify-center bg-gold px-7 text-xs font-bold uppercase tracking-[0.2em] text-black">
              Request Private Review
            </Link>
            <Link href="/trust/seller-process" className="inline-flex h-14 items-center justify-center border border-white px-7 text-xs font-bold uppercase tracking-[0.2em]">
              Review Seller Process
            </Link>
            <Link href="/buying-a-home-the-woodlands" className="inline-flex h-14 items-center justify-center border border-white px-7 text-xs font-bold uppercase tracking-[0.2em]">
              Review Buyer Strategy
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
