import type { MetadataRoute } from "next";
import { absoluteUrl } from "../lib/site";
import { listingFeeEnabled, listingFeePath, listingFeeTomballPath } from "../lib/listing-fee";
import { blogPosts } from "../lib/blog-posts";
import { leadMagnets } from "../lib/lead-magnets";
import { indexableSeoLandingPages } from "../lib/seo-pages";
import { trustPages } from "../lib/trust-pages";

const siteLastModified = new Date("2026-08-30T00:00:00-05:00");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...(listingFeeEnabled ? [listingFeePath, listingFeeTomballPath].map(path => ({ url: absoluteUrl(path), lastModified: new Date("2026-12-27T00:00:00-06:00"), changeFrequency: "monthly" as const, priority: 0.9 })) : []),
    {
      url: absoluteUrl("/"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: absoluteUrl("/answers"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 0.85
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/luxury-home-marketing"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/sell-with-josh"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.95
    },
    {
      url: absoluteUrl("/seller-options"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/communities"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/market-insights"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 0.88
    },
    {
      url: absoluteUrl("/seller-net-proceeds-calculator-the-woodlands"),
      lastModified: siteLastModified,
      changeFrequency: "monthly",
      priority: 0.88
    },
    {
      url: absoluteUrl("/the-woodlands-home-value"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/the-woodlands-events"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 0.72
    },
    ...indexableSeoLandingPages.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified: siteLastModified,
      changeFrequency: "monthly" as const,
      priority: page.slug === "the-woodlands-listing-agent" ? 0.95 : 0.8
    })),
    ...trustPages.map((page) => ({
      url: absoluteUrl(`/trust/${page.slug}`),
      lastModified: siteLastModified,
      changeFrequency: "yearly" as const,
      priority: page.slug === "seller-process" ? 0.7 : 0.45
    })),
    ...leadMagnets.map((guide) => ({
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: siteLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.72
    })),
    {
      url: absoluteUrl("/blog"),
      lastModified: siteLastModified,
      changeFrequency: "weekly",
      priority: 0.75
    },
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updated || post.published),
      changeFrequency: "monthly" as const,
      priority: 0.65
    }))
  ];
}
