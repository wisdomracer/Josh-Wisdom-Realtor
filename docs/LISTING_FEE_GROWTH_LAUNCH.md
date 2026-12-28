# 1% seller growth launch — staged, not a production release

## Before activation
- Josh and VIP Realty must confirm in writing the offer eligibility, exact 1% listing-side rate, $3,000 minimum, payment timing, included services and exceptions. These are draft terms.
- The latest Replit source differs from GitHub main (homepage, sitemap, tracking and layout). Sync the latest Replit changes to a separate integration branch first, then merge/cherry-pick this branch while preserving its imagery, Clarity installation, tracking fixes and existing routes. Never replace production with this branch wholesale.
- No Replit Agent is needed. Use Git source control/Codex and the existing deployment workflow.
- Set LISTING_FEE_OFFER_ENABLED=true only after brokerage approval and a successful preview. It defaults to off; pages return not found and are absent from sitemap when off. Rebuild after changing the setting. Preview must use NEXT_PUBLIC_DEPLOYMENT_ENV=preview and be non-indexable.
- Confirm all links, forms, delivery, mobile 375/390/768px and desktop, analytics, legal disclosures, actual broker name and page metadata. Verify lead receipt with a consented test. Run full typecheck and build. Never submit personal details to Clarity or analytics.
- Run calculator tests: node --test artifacts/propflow/tests/listing-fee.test.mjs (Node 24+). Five arithmetic tests passed in isolation; full application build and browser QA not yet run.

## Traffic and measurement plan
1. Verify Google Search Console owner access, canonical hostname and indexed seller/valuation pages; submit sitemap after approval and deploy. Inspect new URLs and request indexing. Do not promise rankings.
2. Link from the homepage and Sell With Josh, and from relevant existing seller pages once reconciled. New pages are written around distinct Woodlands and Tomball seller context rather than generic city swaps.
3. Update approved Google Business Profile website and seller service links; publish local market content with sourced facts, real property photography, actual testimonials and approved commission disclosures. Use unique UTM parameters for campaign links, no personal data.
4. In Clarity use a 30-day range and filter internal/admin traffic if available. Track listing_fee_page_view, listing_fee_calculator_start, listing_fee_form_start, listing_fee_lead_submit and listing_fee_form_error for the new pages; verify an actual lead emits the success event and that Clarity is installed in the current deployment.
5. Record human unique visitors, organic clicks, calculator starts, valid lead submissions, qualified appointments and signed listings weekly. Measure seller conversion by entry page. Eleven sessions/9 unique users from the owner supplied Clarity report are too few for causal conclusions; confirm report dates before baseline comparison.
6. Do not buy ads or launch promotional campaigns until Josh approves budget and fee terms and conversion tracking is verified. No price savings guarantee. Use actual comparison rates, never call 3% standard.

## Rollback
Disable LISTING_FEE_OFFER_ENABLED and rebuild/deploy or restore the last verified production release. No data migration required.
