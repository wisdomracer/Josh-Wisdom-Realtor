import { getBlogPostsNewestFirst } from "../../lib/blog-posts";
import { absoluteUrl, agentName, siteName } from "../../lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const posts = getBlogPostsNewestFirst();
  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/blog/${post.slug}`);
      const published = new Date(`${post.published}T12:00:00-05:00`).toUTCString();

      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${escapeXml(url)}</link>`,
        `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `<description>${escapeXml(post.description)}</description>`,
        `<pubDate>${published}</pubDate>`,
        `<dc:creator>${escapeXml(agentName)}</dc:creator>`,
        "</item>"
      ].join("");
    })
    .join("");
  const latestDate = posts[0]?.updated || posts[0]?.published || "2026-07-14";
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "<channel>",
    `<title>${escapeXml(siteName)} Insights</title>`,
    `<link>${escapeXml(absoluteUrl("/blog"))}</link>`,
    `<atom:link href="${escapeXml(absoluteUrl("/feed.xml"))}" rel="self" type="application/rss+xml" />`,
    `<description>Property-specific real estate guidance for buyers and sellers in The Woodlands, Texas.</description>`,
    "<language>en-us</language>",
    `<lastBuildDate>${new Date(`${latestDate}T12:00:00-05:00`).toUTCString()}</lastBuildDate>`,
    items,
    "</channel>",
    "</rss>"
  ].join("");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"
    }
  });
}
