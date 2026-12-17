# Patchbay SEO audit (private, not served by the site)

Run: `node seo-audit/scripts/crawl.mjs https://zaheenzuberi.com seo-audit/data/latest.json && node seo-audit/scripts/check.mjs seo-audit/data/latest.json`

## Baseline (2026-12-14, production, 76 sitemap URLs)
- All 200, indexable, self-canonical, unique title and description, one H1, og:image, no images without alt, BreadcrumbList on every non-home page. 0 failures.
- Homepage TTFB 0.7 to 2.3s (force-dynamic, Cache-Control no-store). Other pages 0.5s.
- Inbound links: veterinarians 1, home-care-agencies 1, auto-repair 2 (hub only).
- Titles over 65 chars: 7 (mostly /work/*), descriptions over 165: 12. Left deliberately, they carry ranking terms (see HANDOFF 54).

## Changes (2026-12-17)
1. Homepage `force-dynamic` -> `revalidate = 300`; admin project/review routes call `revalidatePath("/", "layout")` so edits still appear at once.
2. Related-industry links added so veterinarians, home-care-agencies and auto-repair gain inbound links.
3. Regression crawler and checker in `seo-audit/scripts`.

## Search data (only what is verified, from Search Console, see HANDOFF 51 and 54)
28 days to 14 Nov 2026: 10 clicks, 435 impressions, avg position 26.6. Pakistan 7 clicks, US 2 clicks, UAE 0. Keyword volume, difficulty and CPC: unavailable (no Keyword Planner, Ahrefs or Semrush access). No independent editorial backlinks yet; that is the ceiling, not on-page SEO.

## Owner actions
- Bing Places PIN (mailed 2026-11-19), then enter it. Google Business hours and services trim (needs real hours).
- Bing Webmaster Tools access, Search Console export for a fresh 90-day baseline, Resend API key for lead alerts.
- Editorial backlinks and directory approvals (SaaSHub, AlternativeTo) are outreach, not code.
