# TheWoodlandsListingAgent.com

Luxury real estate website for Josh Wisdom Realtor, focused on seller leads in The Woodlands, Texas.

## Structure

- `artifacts/propflow` - Next.js + Tailwind CSS frontend
- `artifacts/api-server` - optional API service
- `lib/db` - shared database schema definitions

## Frontend

The frontend includes:

- Verified local imagery with visible media credits
- Seller lead capture and consultation paths with `/api/valuation`
- Community sections for The Woodlands, Lake Conroe, Tomball, Spring, Magnolia, Conroe, and Montgomery
- Weekly revalidated `/the-woodlands-events` page with source-linked public event data
- Buyer and relocation support pages without displaying unapproved IDX data
- File-based blog content with crawlable article pages
- SEO landing pages for The Woodlands, Tomball, Spring, Magnolia, and Greater Houston seller searches
- Schema markup for real estate/local search, FAQs, breadcrumbs, articles, and social previews
- Sitemap, robots, manifest, and generated Open Graph image
- Sitewide TREC notice links and brokerage/contact footer
- Sticky valuation, schedule, and click-to-call conversion actions

## Lead Routing

Set `LEAD_WEBHOOK_URL` in `artifacts/propflow/.env` to send valuation requests to a CRM, Zapier, Make, email automation, or webhook relay. If it is blank, the Next.js server logs submissions for local verification.

## Tracking And Booking

Optional public environment variables:

- `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` enables Google Analytics page and conversion events.
- `NEXT_PUBLIC_META_PIXEL_ID` enables Meta Pixel page and lead events.
- `NEXT_PUBLIC_CALENDAR_URL` sends schedule CTAs to Josh's approved booking link. If blank, schedule CTAs fall back to the contact section.

Lead forms send source attribution with page path, UTM parameters, click IDs, and referrer domain. Analytics events do not include personal lead details.

Add verified assets before launch:

- Josh Wisdom professional photo
- Verified reviews
- Active listings through approved IDX/MLS data
- Google Business Profile data
- Josh's completed TREC Information About Brokerage Services PDF/link
- Brokerage license and sales license details if Josh wants them displayed

## Commands

```bash
corepack pnpm --filter @hfa/propflow dev
corepack pnpm --filter @hfa/propflow build
```
