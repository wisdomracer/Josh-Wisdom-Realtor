import { answerHubItems } from "../../lib/answer-hub";
import { blogPosts } from "../../lib/blog-posts";
import { leadMagnets } from "../../lib/lead-magnets";
import { indexableSeoLandingPages } from "../../lib/seo-pages";
import { trustPages } from "../../lib/trust-pages";
import {
  absoluteUrl,
  agentEntityId,
  agentName,
  getAgentAuthorSchema,
  getBrokerageSchema,
  getRealEstateAgentSchema,
  primaryMarkets,
  realEstateServices,
  siteName,
  siteTruthPolicy,
  siteUrl
} from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const business = {
    ...getRealEstateAgentSchema(),
    knowsAbout: [
      ...realEstateServices,
      "The Woodlands luxury real estate",
      "Carlton Woods real estate",
      "East Shore real estate",
      "Creekside Park real estate",
      "Woodlands village positioning",
      "North Houston relocation"
    ],
    subjectOf: [
      ...blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        description: post.description,
        datePublished: post.published,
        dateModified: post.updated || post.published,
        audience: {
          "@type": "Audience",
          audienceType:
            post.audience === "buyer"
              ? "Woodlands home buyers and relocation clients"
              : post.audience === "both"
                ? "Woodlands home buyers and sellers"
                : "Woodlands homeowners and home sellers"
        },
        author: { "@id": absoluteUrl("/about-josh#profile") }
      })),
      ...leadMagnets.map((guide) => ({
        "@type": "Article",
        headline: guide.title,
        url: absoluteUrl(`/guides/${guide.slug}`),
        description: guide.description,
        dateModified: guide.updated,
        isAccessibleForFree: true,
        author: { "@id": absoluteUrl("/about-josh#profile") }
      }))
    ]
  };

  const body = {
    "@context": "https://schema.org",
    "@graph": [
      business,
      getAgentAuthorSchema(),
      getBrokerageSchema(),
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: siteName,
        alternateName: "Josh Wisdom Realtor",
        url: siteUrl,
        publisher: { "@id": agentEntityId },
        inLanguage: "en-US"
      },
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/entity.json#profile"),
        name: `${agentName} real estate entity profile`,
        description: siteTruthPolicy,
        url: absoluteUrl("/entity.json"),
        mainEntity: { "@id": agentEntityId },
        about: primaryMarkets.map((market) => ({ "@type": "Place", name: market })),
        hasPart: [
          ...indexableSeoLandingPages.map((page) => ({
            "@type": "WebPage",
            name: page.title,
            url: absoluteUrl(`/${page.slug}`),
            description: page.description,
            about: page.keywords.map((keyword) => ({ "@type": "Thing", name: keyword }))
          })),
          ...trustPages.map((page) => ({
            "@type": "WebPage",
            name: page.title,
            url: absoluteUrl(`/trust/${page.slug}`),
            description: page.description
          }))
        ]
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl("/answers#faq"),
        name: "The Woodlands Realtor Answers",
        url: absoluteUrl("/answers"),
        mainEntity: answerHubItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
            url: absoluteUrl(item.links[0]?.href || "/answers")
          }
        }))
      }
    ]
  };

  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
