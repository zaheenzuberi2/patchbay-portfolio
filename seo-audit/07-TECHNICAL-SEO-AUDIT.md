# Technical SEO audit
| Check | Result |
|---|---|
| http -> https | 308 redirect, correct |
| www -> apex | 308 redirect, correct |
| Trailing slash | /services/ redirects (308) to /services |
| Case | /SERVICES returns 404 (acceptable) |
| Query parameters | /services?utm_source=x returns 200, canonical stays clean |
| 404 handling | real 404 status with a branded page |
| robots.txt | Allow /, Disallow /admin /api /u/, sitemap listed, Content-Signal: search=yes, ai-input=yes, ai-train=no. Lighthouse reports the Content-Signal line as "unknown directive"; it is an emerging convention and an existing policy, left unchanged |
| Sitemap | 76 URLs, all 200 and canonical |
| Bot access | Googlebot, bingbot, GPTBot, PerplexityBot user agents all get 200 (user-agent spoofing test only; no server logs available) |
| Compression | Brotli confirmed |
| HSTS, security headers | present; CSP set |
| Rendering | server-rendered HTML; titles, H1 and schema visible in raw HTML |
| Homepage caching | fixed: force-dynamic -> ISR 5 min (Cache-Control public, x-vercel-cache HIT) |
| Server logs | Not available from the repo; Vercel log review is an owner action |
