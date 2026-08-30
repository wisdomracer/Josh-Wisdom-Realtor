# Deployment Notes

## Required environment

Set `NEXT_PUBLIC_SITE_URL=https://joshwisdomrealtor.com` and `NEXT_PUBLIC_DEPLOYMENT_ENV=production`. Preview and staging builds must use `NEXT_PUBLIC_DEPLOYMENT_ENV=preview` or `staging`. Configure `LEAD_TO_EMAIL`, and either `LEAD_WEBHOOK_URL` or both `RESEND_API_KEY` and `LEAD_FROM_EMAIL`. Add approved public values from `.env.example` for GA4, calendar, profiles, headshot, and license information. Never commit secrets.

## Build and deploy

From the repository root:

```powershell
corepack pnpm install --frozen-lockfile
corepack pnpm --recursive typecheck
corepack pnpm --filter @hfa/propflow build
corepack pnpm --filter @hfa/propflow start
```

Deploy `artifacts/propflow` using a Node host that supports Next.js 16 server routes. Map `joshwisdomrealtor.com` only after preview QA. Configure every non-production host with `X-Robots-Tag: noindex, nofollow`; do not rely on a preview canonical alone. Verify a real lead arrives before switching DNS.

## Release checks

Confirm HTTPS, canonical/schema/sitemap URLs, single-host redirects, robots, 404, phone/email links, valuation success/error, analytics DebugView, Search Console verification, and viewport/keyboard/Lighthouse QA. Keep the existing live deployment available until the new release passes.

## Rollback

Record the current hosting release ID and DNS values before cutover. If checks fail, restore the previous immutable release (preferred) or point DNS back to the recorded target, purge the CDN, and confirm the former homepage/robots/sitemap. Because this repository begins without commits, create an initial reviewed commit before deployment so rollback can target an exact SHA.
