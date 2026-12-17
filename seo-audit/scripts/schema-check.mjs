// Validates JSON-LD on every sitemap URL: parses, collects @id nodes, checks @id references resolve within the page.
import { writeFileSync } from "node:fs";
const base = process.argv[2] || "https://zaheenzuberi.com";
const sm = await (await fetch(base + "/sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const out = []; let bad = 0;
for (const u of urls) {
  const html = await (await fetch(u)).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const nodes = []; const errs = [];
  for (const b of blocks) { try { const j = JSON.parse(b); (j["@graph"] || [j]).forEach((n) => nodes.push(n)); } catch (e) { errs.push("invalid JSON"); } }
  const ids = new Set(nodes.map((n) => n["@id"]).filter(Boolean));
  const refs = []; const walk = (o) => { if (o && typeof o === "object") { if (Object.keys(o).length === 1 && o["@id"]) refs.push(o["@id"]); Object.values(o).forEach(walk); } };
  nodes.forEach(walk);
  for (const r of refs) if (!ids.has(r)) errs.push("unresolved @id " + r);
  const types = nodes.map((n) => [].concat(n["@type"]).join("/"));
  if (!types.some((t) => /Organization|ProfessionalService|LocalBusiness/.test(t))) errs.push("no business node");
  if (errs.length) bad++;
  out.push({ url: u, types, errs });
}
writeFileSync("seo-audit/data/schema-validation.json", JSON.stringify(out, null, 1));
console.log(`${out.length} pages, ${bad} with problems`);
out.filter((o) => o.errs.length).slice(0, 15).forEach((o) => console.log(o.url, o.errs.join("; ")));
