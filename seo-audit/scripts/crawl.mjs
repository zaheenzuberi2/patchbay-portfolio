// Crawls a site from its sitemap and writes an inventory. Usage:
//   node seo-audit/scripts/crawl.mjs https://zaheenzuberi.com seo-audit/data/prod-inventory.json
import { writeFileSync } from "node:fs";
const base = process.argv[2] || "https://zaheenzuberi.com";
const out = process.argv[3] || "seo-audit/data/inventory.json";
const get = async (u) => { const t = Date.now(); const r = await fetch(u, { redirect: "manual", headers: { "user-agent": "patchbay-seo-audit" } }); const body = await r.text(); return { r, body, ms: Date.now() - t }; };
const strip = (s) => s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const first = (re, s) => { const m = s.match(re); return m ? m[1].trim() : ""; };
const sm = (await get(base + "/sitemap.xml")).body;
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const rows = [];
const inbound = {};
for (const u of urls) {
  const { r, body, ms } = await get(u);
  const h = (n) => [...body.matchAll(new RegExp(`<h${n}[^>]*>([\\s\\S]*?)</h${n}>`, "g"))].map((m) => strip(m[1]));
  const links = [...body.matchAll(/<a [^>]*href="([^"#]+)[^"]*"/g)].map((m) => m[1]).filter((x) => x.startsWith("/") || x.startsWith(base));
  const norm = links.map((l) => (l.startsWith("/") ? base + l : l).replace(/\/$/, ""));
  for (const l of new Set(norm)) inbound[l] = (inbound[l] || 0) + 1;
  const ld = [...body.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = new Set();
  for (const j of ld) for (const t of j.matchAll(/"@type":("[^"]+"|\[[^\]]+\])/g)) t[1].replace(/[\[\]"]/g, "").split(",").forEach((x) => types.add(x));
  rows.push({ url: u, status: r.status, ms, title: first(/<title[^>]*>([\s\S]*?)<\/title>/, body), description: first(/<meta name="description" content="([^"]*)"/, body), canonical: first(/<link rel="canonical" href="([^"]*)"/, body), robots: first(/<meta name="robots" content="([^"]*)"/, body), ogImage: first(/<meta property="og:image" content="([^"]*)"/, body), h1: h(1), h2: h(2).length, h3: h(3).length, words: strip(body).split(" ").length, imgNoAlt: (body.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length, schema: [...types], outLinks: new Set(norm).size, linksTo: [...new Set(norm)] });
}
for (const r of rows) r.inbound = inbound[r.url.replace(/\/$/, "")] || 0;
for (const r of rows) delete r.linksTo;
writeFileSync(out, JSON.stringify(rows, null, 1));
console.log("pages", rows.length);
