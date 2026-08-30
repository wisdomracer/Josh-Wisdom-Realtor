# Shared Implementation Plan

## Product direction

Position Josh as the direct strategic advisor for distinctive homes throughout The Woodlands and North Houston. Accuracy and legal compliance outrank proof-looking design. The primary journey is “Request a Private Home Valuation”; consultation, Call Josh, community exploration, and seller guidance are secondary.

## Completed implementation work

1. Corrected canonical fallback and site identity to Josh Wisdom Realtor.
2. Reframed and resized the homepage hero for personal-brand clarity and mobile wrapping.
3. Reduced desktop navigation choices and standardized the header valuation CTA.
4. Added valuation-funnel progress semantics, step-heading focus, and clear contact/SMS disclosure.
5. Preserved the existing routing, content, schemas, analytics hooks, and lead-delivery system.
6. Rebuilt the homepage into a curated seller-first editorial journey with six communities, three strategy pillars, Josh introduction, honest experience state, market intelligence, seller guide, and final consultation CTA.
7. Added dedicated Luxury Home Marketing and Selected Experience pages plus Terms, Accessibility, and Analytics disclosures.
8. Added a typed market-report data model and explicit awaiting-data state with metric definitions and methodology.
9. Added preview/staging noindex controls across response headers, metadata, Googlebot metadata, and robots.txt.
10. Upgraded vulnerable dependencies and restored a working workspace lint/source-check command.
11. Added dedicated editorial About Josh, Sell With Josh, Communities, and Market Insights routes with shared breadcrumbs, page headers, final seller CTAs, unique metadata, and structured data.
12. Added a business-profile status source that separates existing public information from biography, license, investor, photography, proof, market-data, delivery, and analytics inputs that remain unverified or missing.

## Remaining implementation order

1. Josh supplies verified identity, brokerage, compliance, biography, proof, and photography.
2. Replace hero/local images with approved Josh and residential photography; create a concise Josh introduction.
3. Replace licensed context imagery and initial-only portrait state with commissioned photography.
4. Consolidate overlapping programmatic routes only after Search Console/backlink review and a tested redirect map.
5. Populate the market-report model only from an approved source with reproduction permission.
6. Configure Resend or the approved webhook, GA4, Search Console, calendar URL, and production environment.
7. Complete native Safari/Edge, real delivery, analytics DebugView, and post-deployment field-performance verification.

## Components and assets

Reuse SiteHeader, SiteFooter, TrackedLink, HomeValueFunnel, LeadForm, schema utilities, and content libraries. Refine the header, page hero, editorial media, community feature, selected-experience, market report, consent/error, and final CTA components rather than creating page-specific visual systems.

## Risk areas and testing criteria

- Do not publish investor claims, transactions, reviews, brokerage/license language, or figures without approval.
- Do not remove indexed URLs without Search Console/backlink review and redirect tests.
- Do not call the form operational until an actual delivery is received.
- Acceptance: successful typecheck/build, no broken links, correct `joshwisdomrealtor.com` canonicals, no preview indexing, keyboard-complete menus/forms, 375–1920 px QA, real success/error delivery tests, and mobile Lighthouse targets of 90/95/95/95 where hosting permits.
