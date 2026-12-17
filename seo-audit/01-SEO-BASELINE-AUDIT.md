# Baseline audit (production, 2026-12-14 to 17)
Architecture: Next.js 16 App Router on Vercel, Postgres (Neon) for projects, reviews, leads; push to main auto-deploys (about 90 s). 76 URLs in sitemap, all 200, all indexable, self-canonical.
- Titles and descriptions unique on all pages; 7 titles over 65 chars (mostly /work/*), 12 descriptions over 165 chars.
- One H1 per page; every non-home page has BreadcrumbList schema; 0 images without alt; og:image present everywhere.
- Median server response 560 ms across pages (single run, from this machine); homepage was the outlier (up to 2.3 s).
- Lowest inbound link counts before the fix: veterinarians 1, home-care-agencies 1, auto-repair 2.
- Search Console (28 days to 14 Nov): 10 clicks, 435 impressions, position 26.6; Pakistan 7 clicks, US 2, UAE 0. 72 indexed, 18 not (10 are image URLs). Three niche or blog pages were never crawled as of 14 Nov.
Raw data: 02-COMPLETE-URL-INVENTORY.csv, data/prod-inventory.json.
