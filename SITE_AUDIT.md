# Site Audit

Audit date: 2026-07-16. Scope: repository, production build, existing Playwright captures, and live-domain HTTP response. Five specialist passes covered brand, SEO, design/conversion, content, and engineering.

## Executive summary

The repository is a strong Next.js 16 foundation with static rendering, useful seller content, structured data, accessible focus styles, lead delivery fallbacks, and no fabricated reviews, market figures, or location imagery. The largest problem is positioning: the implementation defaults to `thewoodlandslistingagent.com` and presents a large keyword-led portal rather than Josh Wisdom's personal luxury brand. The production domain currently serves a separate 1 KB Google-hosted HTML implementation, so repository and live output are not the same deployment.

## Prioritized findings

### Critical

- Canonicals, sitemap URLs, schema IDs, and social URLs defaulted to the wrong domain. Corrected to `https://joshwisdomrealtor.com` in the repository; production must set the same environment value.
- Preview/staging hosts need deployment-level `noindex` protection. Host configuration is not present in the repository.
- Production is not this Next.js build. Deployment cannot be claimed or visually reviewed until the real project is deployed or mapped to a preview URL.

### High impact

- Josh is visually and biographically underrepresented; authorized portrait and property photography are required.
- Homepage and navigation expose too many SEO paths and dilute the private-valuation journey.
- Seventy-one indexable landing pages create cannibalization and doorway-content risk, especially `homes-for-sale` pages without approved IDX data.
- The mobile hero headline was too long and keyword-led; shortened sizing and personal-brand positioning were implemented.
- Valuation errors are primarily form-level. Step focus and an accessible progress indicator were added; field-level error associations remain a future refinement.
- Live analytics/lead delivery cannot be considered operational until GA4 and lead-delivery environment variables are configured.

### Medium impact

- Three market/value pages overlap. Keep `/the-woodlands-market-report` as the recurring brief and make valuation education distinct.
- Generic card grids and repeated copy cadence make parts of the site feel programmatic.
- Sitemap modification dates are manually shared rather than content-derived.
- Gmail is functional but not an ideal luxury-brand contact address.

### Low impact

- Add photography only after Josh supplies Woodlands-area or property-specific media with confirmed publication rights.
- Reduce overuse of small uppercase labels.

### Requires Josh's input

- Brokerage-approved biography, investor-experience language, license disclosure, domain email, approved hero/headshot photography, testimonials, selected transactions, marketing samples, guide approval, lead recipient, GA4 ID, and SMS/privacy requirements.

## Existing strengths worth preserving

- Next.js static rendering for primary content; successful production build and typecheck.
- Seller-first education about positioning, preparation, pricing, and offer risk.
- No invented ratings, testimonials, listings, awards, or current market statistics.
- A no-stock-photo policy, keyboard focus, skip link, reduced-motion support, and large controls.
- Spam honeypot, request-size limits, rate limiting, delivery timeout, Resend/webhook support, and direct-contact fallbacks.
- Broad metadata/schema and internal linking; existing SEO audit reports no broken internal links or orphans.

## Information architecture decision

Keep and make primary: Home, About Josh, Sell With Josh, Luxury Home Marketing, Private Home Valuation, Communities, The Woodlands, Carlton Woods, East Shore, Creekside Park, Sterling Ridge, Magnolia, Tomball, Market Insights, Selected Experience, Contact, Privacy, Seller Process. Dedicated clean routes now exist for `/about-josh`, `/sell-with-josh`, `/luxury-home-marketing`, `/communities`, `/market-insights`, and `/selected-experience`.

Combine or de-emphasize: overlapping market-report/value pages, generic regional listing-agent pages, programmatic `sell-my-house-*` families, and unsupported `homes-for-sale` intent. No routes were removed in this pass because a redirect matrix and Search Console evidence are required before destructive consolidation.
