// Pulls every FAQPage question from the live /faq/* pages and flags duplicate or near-duplicate questions.
import { writeFileSync } from "node:fs";
const base = process.argv[2] || "https://zaheenzuberi.com";
const sm = await (await fetch(base + "/sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => /\/faq\//.test(u));
const qs = [];
for (const u of urls) {
  const html = await (await fetch(u)).text();
  for (const b of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(b[1]); for (const n of j["@graph"] || [j]) if (n["@type"] === "FAQPage") for (const q of n.mainEntity || []) qs.push({ page: u.replace(base, ""), q: q.name, words: (q.acceptedAnswer?.text || "").split(/\s+/).length }); } catch {}
  }
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ").filter((w) => w.length > 2);
const jac = (a, b) => { const A = new Set(a), B = new Set(b); let i = 0; A.forEach((x) => B.has(x) && i++); return i / (A.size + B.size - i || 1); };
const exact = {}; qs.forEach((x) => (exact[x.q.toLowerCase().trim()] = (exact[x.q.toLowerCase().trim()] || []).concat(x.page)));
const dupExact = Object.entries(exact).filter(([, p]) => p.length > 1);
const near = []; const toks = qs.map((x) => norm(x.q));
for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if (qs[i].q.toLowerCase() !== qs[j].q.toLowerCase() && jac(toks[i], toks[j]) >= 0.8) near.push([qs[i], qs[j]]);
const thin = qs.filter((x) => x.words < 25);
writeFileSync("seo-audit/data/faq-audit.json", JSON.stringify({ total: qs.length, dupExact, near: near.map(([a, b]) => [a.q + " (" + a.page + ")", b.q + " (" + b.page + ")"]), thin: thin.map((x) => x.q + " (" + x.words + "w)") }, null, 1));
console.log("questions", qs.length, "pages", urls.length, "exact dups", dupExact.length, "near dups", near.length, "thin(<25w)", thin.length);
near.slice(0, 12).forEach(([a, b]) => console.log(" ~", a.q, "|", b.q));
