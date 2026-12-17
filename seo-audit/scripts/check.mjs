// SEO regression gate. Crawls a site (default prod) via crawl.mjs output and
// exits non-zero on regressions. Usage:
//   node seo-audit/scripts/crawl.mjs <base> seo-audit/data/latest.json
//   node seo-audit/scripts/check.mjs seo-audit/data/latest.json
import { readFileSync } from "node:fs";
const rows = JSON.parse(readFileSync(process.argv[2] || "seo-audit/data/latest.json", "utf8"));
const fails = [];
const f = (msg) => fails.push(msg);
const seenT = {}, seenD = {};
for (const r of rows) {
  const p = r.url;
  if (r.status !== 200) f(`${p} status ${r.status}`);
  if (!r.title) f(`${p} missing title`);
  if (!r.description) f(`${p} missing description`);
  if (r.h1.length !== 1) f(`${p} has ${r.h1.length} h1`);
  if (r.canonical.replace(/\/$/, "") !== p.replace(/\/$/, "")) f(`${p} canonical ${r.canonical}`);
  if (/noindex/i.test(r.robots)) f(`${p} noindex`);
  if (!r.ogImage) f(`${p} missing og:image`);
  if (r.imgNoAlt) f(`${p} ${r.imgNoAlt} img without alt`);
  if (r.inbound < 1) f(`${p} orphan (no inbound link from crawled pages)`);
  if (p !== new URL(p).origin && !r.schema.includes("BreadcrumbList")) f(`${p} missing BreadcrumbList`);
  if (seenT[r.title]) f(`${p} duplicate title with ${seenT[r.title]}`); else seenT[r.title] = p;
  if (seenD[r.description]) f(`${p} duplicate description with ${seenD[r.description]}`); else seenD[r.description] = p;
}
console.log(`${rows.length} pages checked, ${fails.length} failures`);
fails.forEach((x) => console.log(" - " + x));
process.exit(fails.length ? 1 : 0);
