# QA Report

Date: 2026-07-16

## Automated release gates

- Workspace lint/source check: passed for web, API, and database packages.
- Workspace TypeScript checks: passed.
- Workspace production build: passed. The web build generated 120 route outputs.
- SEO audit: passed for 79 indexable pages and 32 explicitly non-indexable redirect pages. Metadata is unique; no broken internal links, invalid anchors, indirect internal links, or orphan pages were found.
- Production dependency audit: no known vulnerabilities after upgrading Drizzle ORM to 0.45.2 and enforcing PostCSS 8.5.10.

## Lighthouse mobile

Warm production-server run on the real local Next.js build:

| Category / metric | Result | Target |
|---|---:|---:|
| Performance | 99 | 90+ |
| Accessibility | 100 | 95+ |
| Best Practices | 100 | 95+ |
| SEO | 100 | 95+ |
| LCP | 2.3 s | under 2.5 s |
| CLS | 0 | under 0.1 |
| Total Blocking Time | 40 ms | INP proxy only |

The homepage hero now uses typography and CSS decoration only. No remote, stock, or unverified location photography is loaded. INP requires field data and is not claimed from a lab run.

Dedicated core-page regression runs:

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Sell With Josh | 100 | 100 | 100 | 100 | 1.7 s | 0 |
| Communities | 100 | 100 | 100 | 100 | 1.7 s | 0 |

## Browser and responsive review

- Real local production build inspected through Chromium at 375, 390, 430, 768, 1024, 1280, 1440, and 1920 px widths.
- Desktop and mobile homepage screenshots are stored in `output/playwright/home-final-375.png` and `output/playwright/home-final-768.png`.
- Dedicated About, Sell With Josh, Communities, Market Insights, and mobile Sell With Josh captures are also stored in `output/playwright/`.
- Mobile menu, hero wrapping, sticky call/text/value actions, section stacking, CTA sizing, and footer flow were reviewed.
- Keyboard-visible focus, skip link, reduced-motion stylesheet, semantic landmarks, heading order, and accessible mobile navigation label are present.
- Lighthouse accessibility findings for contrast, touch-target spacing, and menu label matching were fixed and retested to 100.

## Forms and analytics

- Empty valuation step: accessible alert displayed; required fields expose `aria-invalid` and reference the alert.
- Honeypot request: HTTP 200 without lead processing, as intended.
- Missing required seller fields: HTTP 400.
- Valid test submission without configured delivery: HTTP 503 and recovery path, as intended. No real lead was sent.
- Form start, step completion, attempts, completions, calls, texts, emails, valuation clicks, consultation clicks, seller-guide engagement, community engagement, and market-report engagement event names exist.
- Full property addresses are sent only to the first-party lead endpoint, not analytics event parameters.
- GA4/Meta execution and real delivery receipt remain untested because approved IDs and production credentials are not configured.

## Indexing protection

A preview build was created and run. It returned:

- `X-Robots-Tag: noindex, nofollow`
- `<meta name="robots" content="noindex, nofollow">`
- `<meta name="googlebot" content="noindex, nofollow, …">`
- `robots.txt` with `Disallow: /`

The final `.next` output was rebuilt afterward in production mode.

## Remaining external QA

Native Safari/iOS, Edge-specific behavior, GA4 DebugView, real lead receipt, Search Console validation, and post-deployment field performance require the deployed release and configured integrations. These are not represented as completed.
