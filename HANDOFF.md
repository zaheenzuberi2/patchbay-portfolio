# Patchbay Portfolio — Session Handoff

Everything a new session needs to pick this up. Written 13 Aug 2026, last
updated 31 Aug 2026. **Read section 0a first, then section 28** (the most
recent work: SEO, theme, security, voice).

**Project root:** `C:\Users\zaheen\claude\portfolio`

```bash
cd C:\Users\zaheen\claude\portfolio
npm run dev
```

That is the entire local setup. No database to install, no signup (see
Database below for why).

Node lives at `C:\Program Files\nodejs` and was installed during this project;
it was not on the machine before.

---

## 0a. THE SITE IS LIVE — read this before anything else

| What | Where |
|---|---|
| **Live site** | **https://zaheenzuberi.com** (real domain, live 15 Aug 2026) |
| **Old URL** | https://patchbay-portfolio.vercel.app — still serves, canonicals to the apex, kept as a fallback (section 24) |
| **GitHub** | https://github.com/zaheenzuberi2/patchbay-portfolio |
| **Vercel project** | `zaheen3/patchbay-portfolio` (Hobby/free plan) |
| **Domain / DNS** | Registered at Namecheap; **DNS is managed by Vercel** via nameservers, so `npx vercel dns add` works (section 24) |
| **Database** | Neon Postgres, `patchbay-db`, region `iad1`, free tier |
| **Admin panel** | https://zaheenzuberi.com/admin |

**Deployment is fully automatic: every push to `main` deploys to production.**
There is no separate deploy step. `git push origin main`, wait ~90 seconds,
done.

**The Vercel CLI is authenticated** as `zaheenzuberi2` and the project is
linked (`.vercel/` exists, gitignored). This means an agent can run
`npx vercel env ls`, `vercel ls`, `vercel domains add`, etc. directly. If auth
has expired, `npx vercel login` prints a device URL for Zaheen to approve —
never ask him to paste a token.

**Zaheen's explicit instruction as of this session:** he does not want to do
manual dashboard work. Do as much as possible yourself via the CLI and via
git push. The only things he must do personally are purchases (domain),
account creation (Resend), and approving auth prompts.

---

## 0b. What changed in the second 14 Aug 2026 session

This session took the site from "works locally" to "deployed, hardened, and
observable". Eight commits, all verified on production, not assumed.

**Shipped:**

- **Deployed to Vercel from a new git repo.** There was no git repo at all
  before this session. Now: `main`, 10 commits, auto-deploy wired.
- **Neon Postgres attached**, seeded with the 6 real projects.
- **Reviews feature is live and in use** — Umer Wazir's real 5-star review is
  on the homepage. The section auto-hides when the table is empty, so it
  showed nothing until he added it via `/admin`.
- **Canonical URL bug fixed** (section 16). Was emitting `localhost:3000` in
  every canonical tag, OG URL, JSON-LD `@id`, and all 8 sitemap entries on
  the live site.
- **Voice bot: three real bugs fixed** (section 17). Most important: speaking
  did nothing on mobile because the visualizer opened a second microphone
  stream that preempted speech recognition.
- **Spam protection on `/api/leads`** (section 18): per-IP rate limit +
  honeypot.
- **Lead notification emails** (section 19) — built, deployed, and dormant
  until `RESEND_API_KEY` is set.
- **`error.tsx`** runtime error boundary, plus the `not-found.tsx` from
  earlier.
- **Vercel Analytics + Speed Insights** installed and confirmed sending.
- **Urdu voice support removed** at Zaheen's request after being built. Do
  not re-add it without him asking.

**Behavioural pattern established this session — follow it.** Three separate
config values now *derive themselves* rather than failing when unset:
`SESSION_SECRET` (from `DATABASE_URL`), the canonical site URL (from
`VERCEL_PROJECT_PRODUCTION_URL`), and lead notifications (no-op without a
key). Zaheen struggled with the Vercel dashboard repeatedly. **Prefer
deriving a value in code over asking him to set an env var.** Only ask when
the value is a genuine secret only he can choose.

---

## 0. Read this first — what changed in the first 14 Aug 2026 session

- **Positioning flipped from solo to team.** Zaheen confirmed he has real
  collaborators (design, SEO, copy, dev specialists), Zaheen leading. Every
  "one person" / solo claim across the codebase was rewritten to "one
  accountable team" for consistency (`site-config.ts`, `home-faqs.ts`,
  `services.ts` ×2, `services/page.tsx`, `Milestones.tsx`, a `layout.tsx`
  comment). **If you add new copy, keep it team-framed. Do not reintroduce
  "one person" language** — it would now contradict the rest of the site.
  No names or headcounts were invented; only generic role framing
  (designer, SEO specialist, developer) that Zaheen confirmed is real.
- **The 3D hero field (SignalField/SignalFieldMount) is gone**, deleted.
  Replaced by a completely different system: a shape-morphing wireframe
  that lives site-wide, not just the hero. See section 8, fully rewritten.
- **No fabricated metrics.** Twice this session the request came to invent
  "before/after" numbers or efficiency stats with no real data behind them.
  Declined both times. Keep declining — this is a real business, inventing
  performance numbers is false advertising, not copywriting.
- Full verification (`npm run lint`, `npx tsc --noEmit`, `npm run build`)
  passes clean as of this write-up. If you change the 3D or animation code,
  re-run all three — this session hit a real SSR hydration bug and a real
  lint-rule trap doing exactly that (see section 13).

---

## 1. What this is

A portfolio and lead-generation site for **Zaheen Zuberi**, 19, Islamabad.

He leads **Patchbay** — a small team doing everything a marketing agency
does (brand, content, social) *plus* the AI and dev work agencies usually
outsource: voice agents, chatbots, automation, full-stack websites. Zaheen
is founder and lead; specialists on the team own design, SEO, copy, and
development respectively.

Positioning that matters: Patchbay is **not** a subcontractor to agencies,
it replaces one — one accountable team instead of an account manager, a
design agency, and a subcontracted developer who don't talk to each other.
Earlier copy had this backwards (agency vs. solo framing) and was corrected
more than once; don't re-litigate it without Zaheen's explicit input.

**Domain:** `zaheenzuberi.com` (confirmed available via RDAP, he is
registering it). Business name is Patchbay; the domain is his own name. That
mismatch is deliberate — the page title leads with his name, and an
exact-match domain on a personal name is the strongest signal for ranking when
someone Googles him after a referral.

**Contact:** zaheenzuberi2@gmail.com · +92 346 1223692 · Islamabad, PK

---

## 2. Design identity

**"Signal Console"** — a broadcast mixing console / telephone switchboard.
Near-black canvas, one warm signal-amber accent, live channel strips,
monospace used for real data (session IDs, tags, live status) and never as
costume.

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#0a0a0b` | canvas |
| `--ink-2` / `--ink-3` | `#131315` / `#1c1c1f` | panels, raised |
| `--paper` / `--paper-dim` | `#f3efe7` / `#a3a19b` | text |
| `--signal` | `#ff5a1f` | accent, CTAs, key words |
| `--online` | `#6fcf7a` | live/status only |

Type: **Space Grotesk** display/body, **JetBrains Mono** for data and labels.
Elevation is border-only — no drop shadows.

**Hard rules, learned the hard way:**
- No em dashes (—) anywhere in visitor-facing copy. Zaheen asked for this
  specifically so it doesn't read as AI-written. Use periods, commas, colons.
- No eyebrow/kicker labels above headings.
- No gradient text, no glass decoration.

Full detail lives in **`DESIGN.md`** in the project root. Read it before
touching UI — it records *why* things are the way they are, not just what.

---

## 3. Tech stack

- **Next.js 16.3.0** (App Router, Turbopack), React 19.2.8, TypeScript
- **Tailwind v4** (CSS-first config in `src/app/globals.css`)
- **Postgres** — Neon in production, PGlite locally
- **Three.js** + React Three Fiber for the 3D hero

> ⚠️ `AGENTS.md` in the project root warns this Next version has breaking
> changes vs. training data. Read `node_modules/next/dist/docs/` before
> writing Next-specific code. This is real — several APIs differ.

---

## 4. Site structure

**Homepage** (`/`) — Hero → Channels (services, flip cards) → Projects →
About → Milestones → FAQ → Contact

**Service pages** — `/services` plus five children:
`ai-voice-agents`, `ai-chatbots`, `business-automation`, `web-development`,
`marketing-and-social`. All prerendered static.

These exist because a one-page site can only compete for one query cluster.
Each page targets its own commercial-intent cluster. All content is driven
from `src/lib/services.ts` — one file, five pages.

**Admin** — `/admin` (password-gated), `/admin/login`

---

## 5. Database — read this before touching data

Two drivers, one SQL dialect (`src/lib/db.ts`):

- `DATABASE_URL` set → **Neon Postgres** over HTTP (production)
- `DATABASE_URL` empty → **PGlite**, real Postgres compiled to WASM, stored in
  `./data/pg` (local dev, zero setup)

PGlite is the same engine, so SQL behaves identically. Keep every query
standard Postgres so that stays true. Placeholders are `$1`, not `?`.

**Why not SQLite:** Vercel's filesystem is ephemeral. A file-backed database
loses every lead and admin edit on redeploy. This was migrated mid-project.

**Three things that will bite you if you "clean them up":**

1. The connection and schema-init promise are memoized on **`globalThis`**,
   not module scope. Next loads this module more than once per process
   (route handlers and server components are separate bundles) and PGlite is
   in-process — a second instance has its own state. Without the globalThis
   singleton, **admin edits do not appear on the public page until restart.**
   This was a real bug, found and fixed.
2. Seeding claims the right to run via an atomic
   `INSERT INTO meta ... ON CONFLICT DO NOTHING RETURNING key`. Counting rows
   instead lets concurrent serverless cold starts each see an empty table and
   seed the portfolio several times over. The marker also persists, so a
   project deleted in the admin panel does not resurrect on next boot.
3. `Work.tsx` catches DB failures, logs loudly, returns `null`. A database
   outage must not 500 the whole marketing page. If the Projects section
   vanishes in production, grep server logs for
   `[Work] could not load projects`.

**Schema:** `leads` (name, contact, interest, budget, message, source, status,
created_at), `projects` (session_id, name, client, description, tags, status,
href, kind, sort_order), `meta` (seed marker).

---

## 6. Lead capture and admin

**Chat widget** (orange bubble, bottom-right, above the WhatsApp button):
guided flow — interest → name → contact → **budget** → optional message →
`POST /api/leads`. It is deterministic, **not** an LLM. That was chosen
because it needs no API key and no ongoing cost.

To upgrade it to real AI later: add `ANTHROPIC_API_KEY`, replace the fixed
buttons/step-machine with Claude API calls, and keep the same
`POST /api/leads` contract at the end so the admin panel needs no changes.

**Admin panel** (`/admin`): Leads tab (view, mark contacted, delete) and
Projects tab (add, edit, delete — changes appear on the public site
immediately). Auth is a single shared password plus an HMAC-signed session
cookie, 7-day expiry. No per-user accounts; it is a solo tool.

All four admin endpoints return **401** without a session and `/admin`
redirects — verified, not assumed.

---

## 7. SEO

On-page work is complete:

- Full metadata, canonical URLs, Open Graph + Twitter cards
- **JSON-LD** split by ownership: root layout emits the site-wide `@graph`
  (Person, ProfessionalService with OfferCatalog, WebSite); each page emits
  what it owns (Service, FAQPage, BreadcrumbList) referring back by `@id`.
  Do not duplicate the site-wide entities on individual pages.
- FAQ sections on homepage and every service page, with FAQPage schema
- Breadcrumbs with BreadcrumbList schema
- `sitemap.xml` (7 URLs), `robots.txt` (`/admin` and `/api` disallowed)
- OG image generated at `/opengraph-image` from brand tokens

**`Faq.tsx` keeps every answer in the DOM** whether expanded or not, animating
height only. FAQPage schema must match visible content — do not switch this to
conditional rendering.

**Research findings that shaped the copy:** cost questions ("how much does a
chatbot cost") are among the highest-volume commercial searches in this space,
so those FAQs lead. Professional services is a named top niche and he already
has two law-firm clients — "AI automation for law firms" is his most winnable
angle and far less contested than "AI automation".

**Be honest about limits:** on-page SEO is done, but ranking also depends on
domain age, backlinks, and competition. Nothing ranks until the site is
submitted to **Google Search Console** with the sitemap. Never imply rankings
are guaranteed by code.

Copy in `services.ts` and `home-faqs.ts` is deliberately **claim-free** — no
invented prices, client counts, or results. Pricing answers explain what drives
cost instead of quoting numbers he has not set. **Adding his real starting
prices would strengthen these pages significantly.**

---

## 8. 3D and animation (fully rebuilt this session)

The old bars-grid `SignalField`/`SignalFieldMount` is **deleted**. Current
system, in `src/components/three/`:

- **`WireframeShape.tsx`** — an icosahedron/octahedron/dodecahedron/cube/
  tetrahedron drawn as edges-only lines (unlit `LineBasicMaterial`, not a lit
  mesh — a lit shape's visibility depends on the lighting rig, which proved
  unreliable; a flat line is always exactly as visible as its own color).
  Small node-dot spheres at every vertex. When the target shape changes, it
  doesn't snap: a `ShapeLayer` component animates the old shape shrinking/
  fading out while the new one grows/fades in (see the layered-mount pattern
  in that file). Cursor parallax and a slow idle spin live on the *outer*
  group so they persist across shape changes.
- **`shapes.ts`** — builds each Platonic solid's edge geometry + deduped
  vertex list. All five shapes were chosen specifically because they have a
  small, clean vertex count; a smoothly curved shape (e.g. a torus) makes
  `EdgesGeometry` produce a dense, busy mesh instead of a crisp wireframe —
  don't add curved shapes to this set without addressing that.
- **`useActiveSection.ts`** — IntersectionObserver across every section id
  in `SECTION_THEME` (`src/lib/section-theme.ts`), reports the active
  section's `{color, shape}`. `rootMargin: "-15% 0px -15% 0px"` biases
  toward whichever section owns the vertical middle of the screen so two
  adjacent sections both partially visible doesn't cause flicker.
- **`SiteBackground.tsx`** — the R3F `Canvas`. **Centered** in the viewport
  (`restX/restY = 0`), not corner-anchored — this was deliberately changed
  from an earlier corner-anchored version. Opacity is `0.14` (tuned down
  twice this session; 0.3 and 0.45 both read as too prominent/competing with
  foreground text once centered — if asked to make it more/less visible,
  start by changing this one number).
- **`SiteBackgroundMount.tsx`** — mounted **once in the root layout**, not
  per-section and not just in the hero. Fixed, `-z-10`, `pointer-events-none`.
  Excluded from `/admin` via `usePathname()` (it's a utility tool, not a
  marketing surface). Same guards as the old SignalField: skipped on
  phones/coarse-pointer, respects `prefers-reduced-motion`, pauses via
  `document.visibilitychange` instead of IntersectionObserver (it's a fixed
  full-viewport layer, always "in view" by definition, so page-visibility is
  the right pause signal, not scroll intersection).
- **`SectionGlow.tsx`** — the CSS half of the same system. Every section
  (`Hero`, `Channels`, `Stack`, `Work`, `About`, `Milestones`, `Faq`,
  `Contact`) renders its own corner radial-gradient glow, colored from
  `SECTION_THEME`, same palette the 3D shape uses. **Pure CSS, no JS
  scroll-tracking** — this was a deliberate choice over a single scroll-synced
  layer, specifically because scroll-synced positioning is fragile (lag,
  flicker) and this is not: each section just owns its own glow, always
  correct, zero synchronization needed. If asked to change per-section
  colors, edit `SECTION_THEME` in `src/lib/section-theme.ts`, not the glow
  component.

**Two real bugs hit and fixed this session, don't reintroduce them:**

1. **SSR hydration mismatch.** An early version read `window.matchMedia`
   directly inside a `useState(() => ...)` lazy initializer to avoid a lint
   warning about calling `setState` inside an effect. This broke
   hydration: the server always renders with no `window`, so it renders the
   default; a client that computes the *real* value on its very first render
   disagrees with the server's HTML and React throws a hydration error. The
   fix (now in place): state defaults to a static value that matches the
   server (`useState(false)`), the real value is read inside a `useEffect`
   after hydration has already matched once, and the lint rule is suppressed
   with a comment explaining why (see `Reveal.tsx` and
   `SiteBackgroundMount.tsx`). **Never read `window`/`matchMedia`/
   `navigator` inside a `useState` initializer function** in a
   server-rendered component; always default-then-effect.
2. **`react-hooks/immutability` lint rule vs. react-three-fiber.** This
   project's eslint config includes a newer React-Compiler-oriented rule
   that flags mutating a `useMemo`-returned value (e.g. a Three.js
   material's `.opacity`/`.color`) inside `useFrame`. That mutation pattern
   is the *correct*, standard r3f animation model (materials are created
   once, mutated every frame; recreating them per-frame would defeat the
   whole point). It's suppressed with a scoped
   `/* eslint-disable react-hooks/immutability */` ... `/* eslint-enable */`
   block in `WireframeShape.tsx` — note the disable comment must wrap the
   entire `useFrame(...)` call expression, not just its body, or it silently
   doesn't suppress the reported line.

Also still true: `Reveal` takes a `variant` (`up`/`left`/`right`/`scale`/
`blur`) for rhythm, reveals content immediately under `prefers-reduced-motion`,
`ScrollProgress` draws an amber meter along the nav's bottom edge.

---

## 9. Real projects (do not treat as placeholder)

Order is intentional. All descriptions were verified by fetching the live
sites — don't re-invent them.

1. **Tryvoicely** (own product, live) — tryvoicely.com — free AI TTS for Urdu,
   Hindi & English, 22 languages, Google Cloud Chirp3-HD
2. **Lex Justitia** (client, live) — lexjustitia.pk — full-stack law firm site
3. **AB Juris** (client, live) — abjuris.pk — full-stack law firm site
4. **Umer Wazir** (client, ongoing) — site build + ongoing social management
5. & 6. **Open channel** ×2 — intentional capacity slots, not fake clients

Milestones facts are real, from Zaheen: national U16 cricket, father runs an
IT company, self-taught, founded Patchbay.

---

## 9b. Tech stack badges (`Stack.tsx`, new this session)

Site-wide section listing every tool actually used, pulled straight from the
real `stack: [...]` arrays in `services.ts` — nothing appears here unless a
service page already claims it, no fabricated integrations.

Real brand marks rendered via the `simple-icons` npm package (installed this
session) for: LangChain, WhatsApp, n8n, Zapier, Make, Next.js, TypeScript,
PostgreSQL, React, Node. Rendered in the page's own text color
(`currentColor`), not each brand's own hue, so fourteen different brand
colors don't turn this into the loudest thing on the page.

**Twilio, OpenAI, and Vapi have no icon in Simple Icons' catalog** — checked
both the installed npm package and the live CDN (`cdn.simpleicons.org`),
confirmed absent, not a version issue. Those three render as plain text
badges by design. If a future icon library adds them, wire it in the same
`STACK` array in `Stack.tsx` (each entry is `{ name, path? }`; omit `path`
for a text-only badge). GPT-4 and Whisper are both OpenAI products with no
separate brand mark of their own — don't go looking for one.

## 9c. Mobile fixes (this session)

Real bugs found by walking the site at 375px and actually testing tap
targets, not just eyeballing layout:
- The floating chat + WhatsApp buttons (`ChatWidget.tsx`, `WhatsAppButton.tsx`)
  were large enough on mobile to sit on top of *other* interactive elements —
  confirmed a tap on "Ask on WhatsApp" (a service-page CTA) would have hit
  the floating WhatsApp button instead. Fixed by shrinking both from 56px to
  44px on mobile (`sm:` breakpoint restores 56px on desktop) and pulling them
  tighter into the true corner (`bottom-4 right-4` instead of `bottom-5
  right-5`). If either button's size/position changes again, both files must
  stay in sync — same invariant as before, just smaller numbers now.
- Floating buttons briefly grazing the tail end of scrolling text/FAQ rows at
  certain scroll positions is normal, universal behavior for any floating
  chat widget (Intercom/Drift do this too) — not a bug, don't chase it
  further; the tap target itself remains functional.
- Admin panel (login + dashboard, including the project edit form) verified
  usable at 375px — no changes needed there.

---

## 10. Environment variables

`.env.local` (gitignored, does **not** deploy):

```
DATABASE_URL=            # empty locally = PGlite; set in prod
ADMIN_PASSWORD=<see your own .env.local / password manager>
SESSION_SECRET=<32-byte hex, see below>
NEXT_PUBLIC_SITE_URL=https://zaheenzuberi.com
```

⚠️ **Never write the real values into this file.** They used to be pasted
here in plaintext, which meant the admin password and the HMAC key that
signs admin session cookies would have been committed to git the moment the
repo was initialized. Real values live only in `.env.local` (gitignored)
locally and in the Vercel dashboard in production.

Generate a fresh `SESSION_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The original development password was weak and guessable, and this panel
holds real client contact details. Set a strong one before launch.

`src/lib/site-config.ts` centralizes contact email, phone, WhatsApp number and
site URL so they can be changed via env without touching code. Restart the dev
server after editing `.env.local`.

---

## 11. Deployment — DONE. How it works now

**Already deployed.** GitHub Pages was ruled out and stays ruled out: it is
static-only, and this site has 8 API routes, a `force-dynamic` homepage, a
Postgres database, and server-side session auth. Roughly half the site — and
all of the revenue-generating half — cannot run there.

**Current pipeline:** push to `main` on GitHub → Vercel builds and deploys to
production automatically → live in ~90 seconds. Nothing else to do.

Useful CLI (already authenticated):

```bash
npx vercel ls --scope zaheen3        # deployment status
npx vercel env ls production          # env var names
npx vercel logs <deployment-url>      # runtime logs
```

**Env vars currently set in Vercel production:** `ADMIN_PASSWORD` (set by
Zaheen), `NEXT_PUBLIC_SITE_URL` (set 15 Aug 2026, see section 24), plus
`DATABASE_URL` and ~15 other `PG*`/`POSTGRES_*` variables injected
automatically by the Neon integration. **`SESSION_SECRET` is deliberately NOT
set** — it derives itself in code (sections 0b and 20). Do not "fix" that by
adding it.

`NEXT_PUBLIC_SITE_URL` *was* also deliberately unset while the site lived on
`patchbay-portfolio.vercel.app`, because it self-derived correctly from
`VERCEL_PROJECT_PRODUCTION_URL`. It is now set on purpose: section 16's
resolution order says to set it explicitly once the real domain is live, and
it is. **Do not remove it** thinking it is redundant — without it the
canonical origin falls back to the `.vercel.app` hostname.

**Trigger a rebuild without a code change** (e.g. after adding an env var):

```bash
git commit --allow-empty -m "chore: rebuild to pick up <VAR>" && git push
```

---

## 12. Outstanding / next steps

**Blocked on Zaheen (purchases and account creation only):**

- [x] ~~**Register `zaheenzuberi.com`.**~~ **DONE 15 Aug 2026.** Registered at
      Namecheap, nameservers moved to Vercel, live on HTTPS. See section 24.
- [ ] **A SECOND domain for cold outreach** (e.g. `getpatchbay.com`). This is
      important and he agreed to it: cold email complaints damage the sending
      domain's reputation, and if that is `zaheenzuberi.com` his real client
      email starts landing in spam. Never send cold email from the main
      domain.
- [ ] **Resend account** (free, 3,000 emails/month) → set `RESEND_API_KEY` in
      Vercel. This activates lead notifications, which are already built and
      deployed (section 19). Same account later covers cold outreach.
- [x] ~~**Google Search Console** — submit the sitemap.~~ **DONE.** Connected
      and indexing; 7 pages indexed and real click data by 28 Aug 2026. See
      section 28.

**Not blocked — an agent can just do these:**

- [ ] **Cold outreach system.** Agreed in principle. Scope: prospect tracker
      in the existing admin panel, outreach copy, follow-up sequences,
      throttled sending with unsubscribe handling. Needs the second domain
      and the Resend key first. **Do not scrape addresses and mass-blast** —
      it gets the domain blacklisted and reply rates are near zero. The
      approach agreed was 20-30 genuinely researched emails a day.
- [x] ~~**Tests.** There are none.~~ **DONE.** `npm test` runs 40 contract
      tests against production. See section 28.
- [ ] **Two more reviews.** One real review is live (Umer Wazir). Lex Justitia
      and AB Juris would fill the 3-column desktop grid properly.
- [ ] **Social links** — Contact.tsx still says "Social channels coming soon".
      He has no professional accounts yet.
- [ ] **Delete test rows** from `/admin` → Leads: `TEST LEAD - safe to delete`
      and `PROD NOTIFY CHECK - delete me`, both created while verifying the
      lead pipeline on production.
- [ ] **Umer Wazir's review role field** reads "International mma boxer, Umer
      Wazir", which duplicates his name since the name renders directly above
      it. Trivial fix in `/admin`, but it is a real client's attribution so
      ask before editing.

**Standing decisions — do not re-litigate:**

- [ ] **Real before/after or efficiency metrics.** Asked for repeatedly,
      declined every time because Zaheen does not track this data ("I've been
      exceptional but I don't keep track"). One real number from a client is
      worth more than any invented stat. Keep declining.
- [ ] **Prices.** He decided against listing them: pricing depends entirely on
      the project because the goal is growing the client's business and
      establishing fit. Both the voice bot and the homepage FAQ now say
      exactly that and point to a conversation with Zaheen. Do not add price
      ranges.
- [ ] **No LLM API for the bots.** Offered and explicitly declined ("no need
      for an api"). The chat and voice bots stay deterministic keyword
      matchers. If coverage gaps appear, widen the keywords (section 17).
- [ ] **Urdu** was built for the voice bot and then removed at his request.
      Do not re-add.
- [ ] Optional: business name "Patchbay" was chosen by Claude at his request —
      easy to rename (Nav, Footer, Hero, About, Milestones, `site-config.ts`)

---

## 13. Gotchas that cost real time

- **`window.scrollTo(0, document.body.scrollHeight)` does not scroll this
  page.** Body is a flex container so that height is wrong. Use
  `element.scrollIntoView()` when testing reveals, or you will wrongly
  conclude every Reveal is broken.
- **The preview pane throttles rAF to ~1 FPS when not compositing.** Confirmed
  by measuring a page with no canvas at all. Do not "optimize" this phantom.
- **`Channels.tsx` is a server component.** Passing an `onClick` to a child
  throws "Event handlers cannot be passed to Client Component props", which
  crashes the whole homepage render and silently strips its structured data.
  This happened once. If homepage schema goes missing, check the server log
  for that error first.
- **Hero's channel ticker must stay a single non-wrapping scroll row.** It is
  pinned to the hero's bottom; when it wrapped it ran underneath the photo
  caption on phones. The section's `pb-16 sm:pb-14` reserves its space — keep
  both halves of that fix together.
- **A full-bleed hero background was tried with `zaheen.jpg` and reverted.**
  In that photo the phone sits right beside his face, so no crop isolates one
  from the other at hero width. Don't retry it with that image.
- **Bloom MCP has nothing of his in it** — the only brands are "Prince Solar
  Engineering" and "Sunrun" under a workspace called "Muhammad's Team". Not
  his data. Onboard his own brand first if Bloom is ever needed.
- **Two chat sessions editing this repo at the same time will clobber each
  other's files.** Happened once this session — files ended up in a
  half-broken mixed state because a second, independent session was also
  writing to the same components. Confirm no other session has this
  directory open before starting parallel work; if the tree looks like it
  has code you didn't write, that's why.
- **After deleting/renaming component files or changing dynamic imports,
  clear `.next` before restarting the dev server** (`rm -rf .next`).
  Turbopack's persistent filesystem cache served a stale compiled chunk
  referencing a component that had already been deleted from source,
  producing a `ReferenceError` that looked like a real runtime bug but
  wasn't — `curl`-ing the raw server HTML showed the *server* was correct;
  only the cached client chunk was stale.
- **A raster/lit 3D object needs real contrast against `--ink`, or it's
  invisible.** An earlier orb attempt used a near-black chrome material on
  the near-black canvas and was genuinely camouflaged, not a rendering bug —
  wasted real debugging time on hydration/mounting theories before the
  actual cause (material color ≈ background color) was obvious from a real
  screenshot. Always verify a new 3D element with an actual screenshot
  before chasing mount/lifecycle bugs.

---

## 14. Photos

- `public/zaheen.jpg` → **Hero.** Cropped/graded mirror selfie. His phone
  still covers part of his face; a proper photo would convert better. Swap the
  file and keep the filename.
- `public/zaheen-about.jpg` → **About.** Night portrait by a car, cropped from
  1912×2080 to 4:5 and graded to the palette.
- `public/logo-mark.png` → nav + favicon (`src/app/icon.png`). Amber waveform
  through a circular node, generated to match the palette.

Two different photos deliberately — one face twice on a page reads as thin.

---

## 15. Verification status

As of 14 Aug 2026: `npm run lint` (0 problems), `npx tsc --noEmit` (0
errors), `npm run build` (production build succeeds) all pass clean. Verified
live in-browser this session: homepage, all 5 service pages, admin
login+dashboard on mobile, the new Stack section's logos, the new Contact CTA
and FAQ entries, chat widget's bottleneck-framed flow — zero console/server
errors, confirmed via real screenshots and DOM inspection, not assumed.

Earlier verification (still holds, not re-checked this session but nothing
here should have broken it): clean seed = exactly 6 rows; lead capture with
budget → stored → visible in admin; add project → appears on public page with
no restart; edit, delete, and mark-contacted all persist; all admin endpoints
401 without a session.

**If you change anything in `src/components/three/` or add new client-side
media-query/matchMedia state, re-run all three checks above before
considering it done** — this session hit a real hydration bug and a real
lint-suppression trap doing exactly that (section 8).

---

## 16. Canonical URL derives itself — do not "fix" it

`src/lib/site-config.ts` resolves the site origin in this order:

1. `NEXT_PUBLIC_SITE_URL` — set this only when the real domain is live. It is
   the only option visible to client components.
2. `VERCEL_PROJECT_PRODUCTION_URL` — injected automatically by Vercel on every
   deployment, no configuration needed, and **stable across deploys** (unlike
   `VERCEL_URL`, which is per-deployment and would churn canonical tags).
3. `http://localhost:3000` for local dev.

**Why this exists:** the first production deploy emitted canonical tags, OG
URLs, JSON-LD `@id`s, and all 8 sitemap entries pointing at
`http://localhost:3000`, because `NEXT_PUBLIC_SITE_URL` was unset. A canonical
tag pointing at localhost tells crawlers the authoritative page lives
somewhere unreachable, which would have wasted the entire SEO effort and
broken every social share preview. Deriving it means a fresh deploy is never
silently wrong.

Verified after the fix: zero occurrences of `localhost` in the live HTML or
sitemap.

**Caveat:** every consumer of `siteConfig.url` is a server component
(verified). `VERCEL_PROJECT_PRODUCTION_URL` is server-only, so if you ever
need `siteConfig.url` in a *client* component, set `NEXT_PUBLIC_SITE_URL`
explicitly first.

---

## 17. Voice bot (`VoiceDemo.tsx` / `VoiceWidget.tsx`) — three fixed bugs

English-only, deterministic keyword matching, no LLM, no API key. Speaks via
the browser's `speechSynthesis` and listens via `webkitSpeechRecognition`.
`prosody.ts` splits replies into clause-level segments with slight rate/pitch
jitter (the Web Speech API has no SSML, so chaining short utterances is the
only way to get pauses). `voice-selection.ts` scores installed voices to
prefer premium/neural ones.

**Bug 1 — speaking did nothing on mobile while typing worked.** The reported
symptom, and the diagnostic clue that cracked it. `startMicAnalysis()` opened
a **second** `getUserMedia` stream (purely to feed the visualizer, since
`SpeechRecognition` exposes no audio data). Desktop tolerates two concurrent
captures; mobile browsers frequently do not, and the second stream preempts
the recognizer so `onresult` never fires. **Fix:** skip the analyser entirely
on `(pointer: coarse)` devices and let the visualizer run its procedural
animation. The visualizer is decoration; speech input is the feature.
**Do not re-enable mic analysis on mobile.**

**Bug 2 — every recognition failure was silent.** `onerror`/`onend` just set
`listening = false` with no message, so permission denial, no-speech, and no
network all looked identical to the bot ignoring you. Now mapped to plain
explanations via `RECOGNITION_ERRORS`. `aborted` maps to an empty string on
purpose — that is the user tapping stop, not a failure.

**Bug 3 — the panel was see-through.** It used `bg-ink-2/60`, so at 60%
opacity the page showed through when floating over content and read as a
rendering fault. Now solid `bg-ink-2`, matching the chat widget.

**Coverage gaps are fixed by widening keywords, not by adding an LLM.** Two
real misses were reported and fixed this way: "how can i get more leads" and
pricing questions. There is also a `LOOSE_FALLBACK` substring pass that runs
**only after** every strict word-boundary check has failed, which catches
messy real input like `"tell mehow can i get moreleads"` (words run together)
without reintroducing false positives.

---

## 18. Lead capture spam protection

`/api/leads` POST is public by necessity (the chat widget posts with no auth),
making it the obvious thing to script against once indexed. Two defences,
neither costing a service:

1. **Per-IP rate limit** — 5 submissions per 10 minutes, held in memory on
   `globalThis`. Honest limitation: serverless instances do not share memory,
   so an attacker spraying cold starts gets more through. It stops casual
   form-spam bots and double-submits, which is the realistic threat. A shared
   store (Upstash/Redis) is the real fix if actual abuse appears.
2. **Honeypot** — a `website` field the real widget never sends. Anything
   arriving with it populated returns a normal-looking `200` so the bot does
   not learn it was caught.

Verified on production: 5 submissions succeeded, the 6th onward returned 429.

---

## 19. Lead notifications (`src/lib/notify.ts`) — built, dormant

Sends an email the moment a lead is captured. **Currently inactive** because
`RESEND_API_KEY` is not set. Setting that variable activates it with no code
change.

Three properties that matter more than the feature:

1. **A notification failure can never cost a lead.** The row commits before
   this runs, it is scheduled with `after()` from `next/server` so it executes
   *after* the response is sent, and every path swallows its own errors.
   **Verified with a deliberately invalid API key**: the submission still
   returned 200, the lead still saved, and the failure appeared only as a
   server log line.
2. **A missing key is not an error**, it is "not configured yet" — matching
   how `DATABASE_URL` and `SESSION_SECRET` already degrade.
3. **Lead fields are HTML-escaped.** They are attacker-controlled free text
   from a public endpoint.

Uses plain `fetch` to `api.resend.com` rather than the SDK: one HTTP POST does
not justify a dependency, and it keeps the provider swappable. `reply_to` is
set to the prospect's address when it looks like an email, so replying from
the inbox reaches them directly. Optional overrides: `LEAD_NOTIFY_TO`,
`LEAD_NOTIFY_FROM` (needs a verified domain in Resend; defaults to their
shared `onboarding@resend.dev` sender which works on a fresh account).

---

## 20. Admin auth — session key derives itself

`SESSION_SECRET` falls back to a SHA-256 derived from `DATABASE_URL` when
unset, so admin sessions work on a fresh deploy with no configuration.

**Why this is not a quiet security downgrade:** the derived key is a hash of a
high-entropy random credential, so its strength is fine. The question is blast
radius, and there is none added — this cookie only guards the admin panel, and
the admin panel only protects data living in that same database. Anyone
holding `DATABASE_URL` can already read every lead directly. The one real
tradeoff: rotating the database credential invalidates admin sessions, which
means logging in again.

`ADMIN_PASSWORD` genuinely cannot be derived and **is set in Vercel**. When it
is missing the login route returns a 503 explaining the situation rather than
an opaque 500 (which is what it did before, and which looks identical to a
broken site).

---

## 21. Error pages

- `not-found.tsx` — 404, branded, returns a real 404 status (verified, matters
  for SEO).
- `error.tsx` — runtime error boundary. Deliberately does **not** render `Nav`
  or `Footer`: if the failure originated in a shared layout component,
  rendering those again would throw inside the boundary itself. Surfaces
  Vercel's error `digest` so a reported problem can be found in logs.

---

## 22. Analytics

`@vercel/analytics` and `@vercel/speed-insights` are mounted in
`src/app/layout.tsx`. Both cookieless, both no-op off Vercel, so no consent
banner is required.

**Verification gotcha that cost time:** Vercel serves these scripts from
randomized paths like `/acf073f6ca7fd465/script.js` specifically so ad
blockers cannot pattern-match them. Searching the HTML for `_vercel` returns
nothing and looks like a failure. Check the **network panel** for a
`/<hash>/script.js` request and a `POST /<hash>/view` instead.

---

## 23. Verification status (end of second 14 Aug 2026 session)

`npm run lint`, `npx tsc --noEmit`, `npm run build` all clean.

Verified **on production**, not locally, not assumed:

- All 9 pages return 200; unknown routes return a real 404
- 6 projects and 1 review load from Neon
- Lead capture writes to the database and returns 200
- Rate limit triggers at the 6th submission; honeypot silently absorbed
- All admin write endpoints return 401 unauthenticated; `/admin` redirects
- Admin login rejects a wrong password with 401 (so `ADMIN_PASSWORD` is live)
- Notification path survives an invalid API key without losing the lead
- Zero `localhost` in HTML or sitemap; canonical, OG, and JSON-LD all correct
- OG image 200 (43KB PNG), favicon 200, `summary_large_image` card
- Analytics and Speed Insights scripts loading, pageview POST firing
- 375px: no horizontal scroll, zero sub-40px tap targets, review card fits

---

## 24. The real domain went live — 15 Aug 2026

**`https://zaheenzuberi.com` is the production site.** Registered at Namecheap
that morning, live on HTTPS the same hour.

**DNS is managed by Vercel, not Namecheap.** The nameservers were switched to
`ns1.vercel-dns.com` / `ns2.vercel-dns.com`, which means **an agent can add
DNS records directly with `npx vercel dns add`** and Zaheen never has to open
the registrar again. This was chosen deliberately over pasting A records: he
still needs DNS changes for Google Search Console verification and for
Resend's SPF/DKIM/DMARC, and this way those cost him nothing.

Zone baseline after the switch (everything else was added later, diff against
this):

```
CAA    0 issue "pki.goog" / "sectigo.com" / "letsencrypt.org"
*      ALIAS  cname.vercel-dns-017.com.
       ALIAS  3d97f066efbab01a.vercel-dns-017.com
```

**A CLI inconsistency to know about.** `vercel domains inspect` recommended
`A 76.76.21.21` while `vercel domains verify` returned `216.198.79.1` and
`64.29.17.1` for the same domain at the same moment. The first is Vercel's
older legacy anycast IP. Don't paste an A record from `inspect` on faith; the
nameserver route avoids the question entirely. Also note `inspect` kept
reporting the *old* registrar nameservers for several minutes after the
registry and public resolvers had already updated, so it is not a reliable
signal of whether propagation finished. Check the registry over RDAP or query
a public resolver directly instead.

**`www` redirects to the apex** via a `redirects()` entry in `next.config.ts`
matching `has: [{ type: "host", value: "www.zaheenzuberi.com" }]`. Both
hostnames are attached to the project, so without it every page served under
two URLs. `permanent: true` emits a **308**, not a 301 — that is Next's
deliberate choice to preserve the request method, and search engines treat
them equivalently. Verified: 308 on both the root and deep paths, exactly one
hop, no loop.

**`patchbay-portfolio.vercel.app` still serves the site and that is fine.**
It emits `canonical → https://zaheenzuberi.com` and its sitemap points at the
real domain, so Google consolidates to the apex on its own. It was kept
deliberately as a fallback if DNS ever breaks. A hard redirect was considered
and judged unnecessary.

**Verified on production after the switch, not assumed:** all 8 routes 200,
unknown route a real 404, `/admin` 307, `robots.txt` / `opengraph-image` /
`icon.png` all 200, all 8 sitemap entries on the new domain, canonical + OG
URL + all three JSON-LD `@id`s on the new domain, and **zero occurrences of
`localhost` or `patchbay-portfolio.vercel.app` in the served HTML**.

### Still open after this

- ~~**Google Search Console.**~~ **DONE 15 Aug 2026.** Domain property
  (`sc-domain:zaheenzuberi.com`, covers all subdomains and both protocols),
  verified by DNS TXT, sitemap `https://zaheenzuberi.com/sitemap.xml`
  submitted successfully.

  ⚠️ **Do not delete the `google-site-verification=` TXT record on the apex.**
  Removing it revokes Search Console ownership. It is in the Vercel-managed
  zone and looks like a stray record if you don't know what it is:

  ```
  TXT  @  google-site-verification=CS5EytMv_fDo2OyGacQzaiEYKKJ6z1jctUC9A3bF3kk
  ```

  Note the agent **cannot** submit sitemaps or read Search Console data — that
  needs Zaheen's Google account. The agent's reach stops at DNS. Don't promise
  otherwise; this was mis-stated once mid-session and corrected.
- **The second cold-outreach domain was never confirmed bought.** Asked twice,
  no answer. Do not send any cold email from `zaheenzuberi.com` — see
  section 12.
- ~~**Namecheap ALERT badge** on the domain the day it was registered.~~
  **RESOLVED 15 Aug 2026** — it was the ICANN registrant contact verification.
  Zaheen clicked the link in Namecheap's email. Registry status stayed clean
  throughout (`client transfer prohibited` only, never a hold).
- **Backlinks are the real ranking constraint, not on-page work**, which is
  finished. The highest-leverage available links are "built by" footer credits
  on the sites he already controls: tryvoicely.com (his own, no permission
  needed), lexjustitia.pk, abjuris.pk. He said he would add them. Google
  Business Profile is the other free high-value item, since Islamabad local
  intent is far less contested than the head terms.
- **`sameAs` is missing from the JSON-LD `Person` and `ProfessionalService`
  entities** — grep confirms it appears nowhere in `src/`. Once he has real
  LinkedIn/GitHub profiles, wiring `sameAs` plus the visible Contact social
  links is one pass and connects the site to his external identity. Contact.tsx
  still says "Social channels coming soon".

---

## 25. Mobile pass — 15 Aug 2026

Zaheen's read was that mobile is where nearly all his visitors are and that
it was not properly optimised. He was right, and the problems were found by
measuring the live page at 375x812, not by eyeballing it.

**Result: 17.9 screens of scrolling down to 14.1** (14,543px → 11,480px).

| Section | Before | After |
|---|---|---|
| channels | 2.8 screens | **0.9** |
| team | 2.7 | **1.6** |
| everything else | unchanged | unchanged |

Also: **85 elements rendering at 10-11px → 0**, and **8 tap targets under 44px
→ 0**. Desktop is byte-for-byte unchanged; every fix is behind a mobile-only
breakpoint and that was verified at 1280px afterwards.

### A flip card cannot be made short

This is the important lesson. The obvious fix for a tall card is to reduce its
height, and it does not work here: `.flip-card`'s box has to fit the *taller*
of its two faces, and the Channels back face carries a description, four tech
tags and a link. Shrinking the height just pushes content into the back face's
`overflow-y: auto` and creates a scroll inside a card, which is worse than the
length problem. A first pass that only tightened padding moved the whole page
by 816px, barely one screen, for exactly this reason.

**`ChannelAccordion.tsx`** is the mobile answer: collapsed rows (56px each,
above the tap-target floor) that expand on tap. Desktop still renders the flip
grid. Channels renders both and switches with `sm:hidden` / `hidden sm:grid`,
the same double-render `Nav.tsx` already uses for its two link rows.

**Both layouts carry all six service-page links** (5 unique slugs; CH.05 and
CH.06 both point at `marketing-and-social`). That is deliberate and must stay:
section 7 notes those internal links are how the service pages get discovered.
Verified on mobile that all 6 are in the DOM.

**The accordion drops closed panels from the DOM, and `Faq.tsx` deliberately
does not.** That is not an inconsistency to "fix". The FAQ must keep every
answer rendered because its FAQPage structured data has to match visible
content (section 7). Channels has no schema attached, so omitting closed
panels is free and is what actually makes the page short.

### Flip affordance

The hint in Channels was `hidden sm:block` — shown to desktop, which can
discover the flip by hovering, and hidden from phones, which cannot. Exactly
backwards. `FlipCard` now renders its own badge, so Channels and Milestones
both get it: **↻ TAP** under `(hover: none)`, **↻ HOVER** under
`(hover: hover)`, swapped by **CSS media query, never a JS pointer check** —
reading `matchMedia` during render is what caused the hydration bug in
section 8. Verified: 10 cards, correct variant on both, zero leakage.

Since Channels no longer flips on mobile, that badge is now load-bearing only
for Milestones there. Keep it: Milestones still flips on every width.

### Type and tap targets

Mono labels were `text-[10px]` / `text-[11px]` flat. They are now
`text-xs sm:text-[10px]` (and `sm:text-[11px]`), giving a 12px floor on mobile
and the original size from `sm:` up. Applied across 20 public files;
**`src/components/admin/` was deliberately skipped** — it is Zaheen's own
tool, not a marketing surface, and section 9c already verified it at 375px.

Nav links were only as wide as their text (`FAQ` was 26px). Padding moved into
the link and the row gap shrank to compensate, so it looks the same.

### Not done, and why

Getting under ~14 screens means deleting a section, not tightening one. Work
(2.2), About (2.0), Milestones (1.6) and FAQ (1.6) are all real content:
proof, trust, credibility, and schema-bearing SEO copy respectively. **Do not
cut them to chase a scroll-length number.** An earlier estimate in this
session that padding alone would reach 10 screens was wrong; the measured
ceiling for non-destructive work is roughly where it now sits.

**Nothing is hidden from mobile users** anywhere in this pass. Team's role
descriptions were a candidate for `hidden sm:block` and were kept, because
mobile is the primary audience and hiding content from them to win scroll
length is the wrong trade.

---

## 26. Per-URL OG images — 15 Aug 2026

Every page used to share the single homepage card, so a link to a specific
service page previewed identically to a link to the site. There are now
**8 cards, all prerendered**:

```
/opengraph-image                                 (homepage, pre-existing)
/services/opengraph-image
/faq/opengraph-image
/services/<slug>/opengraph-image                 x5, one per service
```

**`src/lib/og-image.tsx` is the single template** behind all of them. Do not
copy its markup into a new route; import `renderOgImage` instead, or the cards
drift apart.

Two constraints baked into that file, both real:

1. **Satori is not a browser.** Any element with more than one child needs an
   explicit `display: flex`, and unsupported CSS is dropped silently rather
   than throwing. Keep the markup boring. Colours are the brand tokens written
   as literals because Satori resolves neither CSS variables nor Tailwind.
2. **Long titles overflow.** Service names run well past headline length, so
   the template steps the font size down past 46 characters and `ogSubtitle()`
   trims descriptions on a word boundary. There is no text balancing to lean on.

`src/app/services/[slug]/opengraph-image.tsx` takes its
`generateStaticParams` from the same `services` array the pages use, so **a
sixth service gets a card with no edit here**.

⚠️ **`params` is a `Promise` in this Next version**, in the image route as well
as the page. The plain-object form from older versions typechecks against
nothing and fails at runtime. Confirmed against
`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/opengraph-image.md`.

**Schema:** the page-level `Service` entity now carries `image` pointing at its
own card rather than inheriting the site-wide one. The ownership split from
section 7 is unchanged and was re-verified live: root layout emits the
`@graph` (Person, ProfessionalService, WebSite), the page emits Service,
FAQPage and BreadcrumbList.

Verified on production: all 8 routes return `200 image/png` at distinct byte
sizes (proving they are genuinely different images), `og:image` and
`twitter:image` resolve per page, and the Service schema image is correct.

### Still open

- **The hero photo was replaced and then reverted, same day. The original
  mirror selfie from section 14 is what is live.** Do not treat this as
  unfinished work.

  A full-length shot in a green suit (`Documents/IMG_2985.JPG.jpeg`) was
  cropped to 1040x1300 and shipped, then Zaheen looked at it live and asked
  for the old one back. Reverted from git, verified visually.

  **He was right, and the reasoning is worth keeping.** The suit photo had
  better styling, but its face had been destroyed by what looks like an AI
  filter or upscale: smeared features, distorted hands. The current selfie has
  his phone across part of his face, which section 14 correctly calls a
  weakness, but **the face in it is sharp and readable**. A sharp face partly
  obscured beats a fully visible one that has been smeared. If a future
  session is tempted to swap in the suit photo, this is why it was rejected.

  **The real fix is still a retake**, and the suit and location were genuinely
  good: same outfit, same spot, facing the camera, someone else holding the
  camera, no filter and no AI enhancement.

  Practical notes if a swap is ever done: crop to exactly **4:5** to match the
  hero's `aspect-[4/5]` container so `object-cover` trims nothing, and keep the
  filename `public/zaheen.jpg` so `Hero.tsx` and the `Person` schema `image`
  need no edit. Use PowerShell + `System.Drawing` (no ImageMagick, no Python on
  this machine, no `sharp` in the project), and check EXIF tag 274 for
  orientation first, since `System.Drawing` does not auto-rotate.

---

## 27. Tests, FAQ search, favicon — 15 Aug 2026

### `npm test` exists now

```bash
npm test                              # against production
BASE_URL=http://localhost:3000 npm test
```

`tests/contract.test.mjs`, **33 checks, zero dependencies** (`node:test` ships
with Node, same reasoning as `notify.ts` using plain fetch over the Resend
SDK). Note the script is `node --test "tests/**/*.test.mjs"`: passing a bare
directory resolves as a *module* on Node 22.14 and fails with
`MODULE_NOT_FOUND`.

Covers: every page 200, real 404s, all 8 mutating admin endpoints 401
unauthenticated, honeypot absorbed with a 200, no `localhost` in the HTML,
canonical + `og:url` + JSON-LD sharing one origin, sitemap 8 URLs all
on-origin, robots disallowing `/admin` and `/api`, the root `@graph` holding
exactly Person + ProfessionalService + WebSite, service pages owning a Service
entity with their own OG image and *not* duplicating the site-wide entities,
and all 8 share cards decoding as real PNGs.

**Confirmed the suite can fail**: pointed at `https://example.com` it fails 30
of 33. If you extend it, re-check that — a suite that always passes is worse
than none.

**A real lead submission is deliberately untested.** It writes a row to the
production database, and stale test rows from earlier manual checks are still
in `/admin`. The honeypot path is tested instead, since it is specified to
return 200 while storing nothing.

### Measuring tap targets: use `offsetWidth`/`offsetHeight`, not `getBoundingClientRect`

This produced a **false bug report** earlier in the session. `Reveal` wrappers
sit at `transform: scale(0.94); opacity: 0` until they scroll into view, and
`getBoundingClientRect` returns the *transformed* box: 44 x 0.94 = 41.4, which
reads as a failing 41px tap target on an element that is genuinely 44px.
Several "undersized tap targets" were this artifact. `offsetHeight` ignores
transforms and reports layout size. Re-audited that way, the only genuine
offender site-wide was the breadcrumb link (34px wide, now `px-2`).

### FAQ search (`FaqLibrary.tsx`)

`/faq` is 200 questions and ran 31.5 screens on a phone with only category
jump links. Search filters across every category at once: **31.5 screens down
to 6.3 for a typical query**, verified live.

⚠️ **Filtering is CSS only and must stay that way.** Non-matching items get
`hidden`; nothing unmounts. The answers have to remain in the DOM or the
FAQPage schema stops matching the page, which is the same rule in section 7
that governs expand/collapse. With an empty query nothing is hidden, and that
is the state a crawler sees. Verified live: searching drops visible questions
to 25 while **all 200 stay in the DOM**.

`faqMatches()` in `Faq.tsx` is a plain substring test, deliberately *not* the
scored matcher in `faq-search.ts`: that one picks the single best answer for
the chat bot, where a filter needs every hit. Matches auto-expand while
searching, and the category bar hides during a search because its jump links
would point at hidden sections.

### The favicon was Next's default until now

`src/app/favicon.ico` was still the stock Next triangle, untouched since
project creation (same `Aug 11 16:40` timestamp as `eslint.config.mjs`), so
every browser tab showed Next's logo. Rebuilt from `public/logo-mark.png` as a
multi-size ico (16/32/48/64, PNG-compressed frames). `icon.png` was a
1024x1024 195KB file serving as a tab icon; now 256x256 / 19KB.

**`System.Drawing` cannot decode PNG-compressed ICO frames.** `Icon.ToBitmap()`
throws "Requested range extends past the end of the array" on a perfectly valid
file. Do not treat that as corruption. The container was validated by parsing
the bytes (header, per-frame offsets, PNG signatures, bounds) and then by
decoding it in a real browser, which is the consumer that matters.

### Mobile: measured state of every page

| Page | Screens | Text under 12px | Tap targets under 44px |
|---|---|---|---|
| Homepage | 14.1 | 0 | 0 |
| Service pages | 7.6 | 0 | 0 |
| `/faq` | 31.5, or 6.3 while searching | 0 | 0 |

Remaining length is content, not spacing, and cutting it is Zaheen's call. The
candidates raised with him, in order: Milestones (1.6 screens), the hero (1.5
screens before any service is visible), and Work's desktop-shaped three-column
rows. **Performance is 872ms / 23KB / 19 requests. Do not trade that away.**

### Hero tightened — 15 Aug 2026

**1,248px to 1,052px on a 375px screen (1.5 to 1.3 screens).** Mobile-only
padding and gap reductions, plus capping the portrait's width to 260px and
centring it rather than letting it run full-bleed (327px wide meant 409px tall
at 4:5, a third of the hero for one photo).

**The width was capped instead of the aspect ratio changed, on purpose.**
Squashing the box to 4:3 would save more, but `object-cover` then crops top and
bottom off a portrait, and the overlay chrome (the Signal/Live badge and the
process line) would collide inside the shorter box. Capping width keeps the
face framed exactly as it was.

Verified after: **ticker still a single non-wrapping row that scrolls
horizontally, 56px tall, with 32px clearance above it.** That is the invariant
from section 13, and it holds.

What the remaining 1,052px is made of, measured:

```
photo card   325px
paragraph    182px  (7 lines, 46 words)
headline     153px  (4 lines)
CTAs         104px
ticker        56px
padding etc  232px
```

**The only lever left is the 46-word paragraph.** Everything structural has
been taken. Shortening it is a copy decision and belongs to Zaheen; do not
trim it unilaterally. Note the hero copy is also the clearest statement of the
team positioning from section 0, so any edit has to stay team-framed.

⚠️ **Two false bug reports came from bad selectors this session.** Both looked
real. `hero.querySelector('.absolute.inset-x-0.bottom-0')` matches the photo's
*internal* bottom overlay before the ticker, making it look like the ticker
overlaps the photo card. And `[position:fixed]` filtered to `button, a` finds
nothing, because the floating chat/WhatsApp/voice controls are fixed on their
wrapper `div`s. Select the ticker as a direct child of `#top`, and check
`getComputedStyle(el).position` across all elements. Combined with the
`getBoundingClientRect` transform trap above, that is three measurement
artifacts in one session: **verify a suspicious DOM finding a second way
before acting on it.**

---

## 28. SEO, theme, security and voice pass — 15 to 31 Aug 2026

Twenty-nine commits. The through-line was moving the site from "built and
live" to "findable", plus a light/dark theme and a security pass. Everything
below is deployed and was verified on production, not just locally.

### The site is now indexed and getting real traffic

Google Search Console is connected and the sitemap is submitted (this was the
blocking item in section 12). As of 28 Aug: **7 pages indexed, 12 clicks, 81
impressions, 14.8% CTR, average position 11.9**, all from a standing start of
zero about two weeks earlier. The 4 "not indexed" pages are 3 redirects plus
1 not-yet-crawled, both normal, neither a bug.

Highest-clicked page after the homepage is `/services/web-development`, which
is the page that got the most targeted SEO work. Early, but the effect is
real.

### Tests exist now (section 12 said they did not)

`npm test` runs 40 contract tests across 8 suites against production
(`tests/contract.test.mjs`, `node:test`, no framework). They cover page 200s,
admin auth returning 401, canonical/OG/JSON-LD origin agreement, sitemap
contents, OG images being real PNGs, security headers, and the theme toggle.
Run them after any deploy.

### Light/dark theme

Real toggle, both breakpoints. `src/lib/theme.ts` owns the storage key and an
anti-FOUC inline script that runs before paint; `ThemeToggle.tsx` dispatches a
`patchbay:theme` CustomEvent rather than using React context, so
`SiteBackgroundMount` can react without being a descendant. Light palette
lives in `:root[data-theme="light"]` in `globals.css` and every value was
checked against the real WCAG relative-luminance formula, not eyeballed.

The 3D wireframe background is hidden in light mode, the same judgement
already made for mobile: its palette is tuned for a near-black canvas.

### Security

`next.config.ts` now sets CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options`,
`Referrer-Policy` and `Permissions-Policy`, and `x-powered-by` is off.
**Session tokens previously verified the signature but never checked the
embedded timestamp**, so they never actually expired. Fixed in
`src/lib/auth.ts`.

CSP keeps `'unsafe-inline'` for both `script-src` (Next's inline hydration)
and `style-src` (8 components use inline `style={{}}`). A nonce-based CSP was
considered and deliberately rejected as disproportionate.

### SEO work, in order of how much it mattered

1. **Meta titles and descriptions** were over Google's truncation limits on
   the homepage and 5 other pages. All rewritten to fit and to end on a CTA.
2. **A local FAQ category** ("Serving Islamabad", 16 Q&As) targeting
   "web developers in Islamabad", "AI automation agency Islamabad", "best
   SEO services in Islamabad" and similar. FAQ library is now 216 questions.
3. **The voice-agents page** gained comparison-intent FAQs (AI voice agent vs
   answering service, vs voicemail, vs AI receptionist) and two explicit
   local ones ("best AI calling agent developer in Islamabad").
4. **Per-service reviews.** `ServiceReviews.tsx` renders reviews tagged to
   that service and feeds the page's own `aggregateRating`, separate from the
   site-wide one on `ProfessionalService`.
5. **`revalidate = 300`** on service pages. They are statically generated, so
   **anything added through `/admin` (reviews, projects) would never have
   appeared without a redeploy.** That was a real latent bug, not a
   theoretical one.
6. **FAQ page linked to the service pages.** It had none: a visitor landing
   there from search hit a dead end, and the page passed no link equity on.
7. **A collapsed plain-language About block in the footer.** The brand voice
   is metaphor-forward, which gives AI answer engines little literal text to
   quote. This states the same facts plainly. It is a real `details` element,
   visible to anyone who clicks, **not crawler-only text, which would be
   cloaking.** That distinction was tested and is deliberate.

### Voice demo, three real bugs

All three were verified by intercepting `speechSynthesis.speak()` in a live
browser and reading the actual utterance values, not by ear.

1. `utterance.lang` was hardcoded `"en-US"` regardless of which voice
   `pickBestVoice` selected. On a machine whose best voice was `en-GB`, that
   mismatch can make a browser silently fall back to its own default voice,
   which explains "the voice sounds generic".
2. `rateMul`/`pitchMul` are *multipliers* but were assigned directly as
   `utterance.rate`/`.pitch`, with no base to multiply. Added `BASE_RATE` in
   `prosody.ts` and fixed the arithmetic.
3. `getVoices()` was only ever called at speak time. Chrome/Edge load voices
   asynchronously and the first call can return empty; now warmed on mount.

Also cut the inter-clause pause 110ms to 40ms. Each clause is a separate
utterance and Chrome adds its own startup delay per utterance, so the
intended pause was compounding with platform overhead into audible gaps.

**Ceiling worth knowing:** voice quality is capped by what is installed on the
visitor's OS. A legacy non-neural voice will sound robotic no matter what.
`voice-selection.ts` already prefers neural/"Natural" voices when present.

**Urdu, precisely:** removed from the *VoiceDemo browser widget* (still true,
do not re-add there). Urdu **is** claimed as a real service capability in
`services.ts` FAQs, the footer About block, and `knowsLanguage: ["en","ur"]`.
Those are different things; do not "fix" one into the other.

### Other

- `VoiceDemo` is code-split via `VoiceDemoLazy.tsx`. It is ~524 lines of
  client JS on the page most targeted for ranking, and Core Web Vitals are a
  ranking signal.
- Hero has a pulsing amber glow (`.hero-glow`, 7s, respects reduced-motion).
  The keyframe existed in `globals.css` but was never wired to anything.
- The voice-demo section was left-aligned at `max-w-md` inside `max-w-6xl`,
  leaving ~700px empty on desktop. Now a two-column layout at `lg:`.
- Brand intro animation on a fresh session; real mobile menu with
  active-page highlighting; header-height gap fixed on every page.

### Google Business Profile, live

Created and verified under `zaheenzuberi2@gmail.com`. Service-area business
(address hidden, DHA Phase 2 Islamabad as the anchor), open 24 hours, five
custom services matching the site, categories beyond the primary "Marketing
agency", real desk photo plus logo. **Ad-graphic images were deliberately kept
out of the Photos section**: Google's guidelines discourage promotional
overlay text there, and those belong in Posts.

Google Ads' $400 credit was declined. It is a spend-$400-get-$400 match, not
free budget, and Zaheen's position is no spend until the site earns.

### Gotchas from this session

- **`layout.tsx` appends `" | Patchbay"` to every page title via the metadata
  template.** The real budget for a page title is therefore ~49 characters,
  not 60. Getting this wrong shipped `"...Services | Patchbay | Patchbay"` to
  production for one deploy.
- **`next/dynamic` with `ssr: false` is rejected inside a Server Component.**
  It has to live in its own `"use client"` file.
- **Vercel production secrets cannot be pulled back.** `vercel env pull`
  returns `[SENSITIVE]` placeholders. A forgotten `ADMIN_PASSWORD` must be
  *reset* in the dashboard, then **redeployed**, since env changes do not
  affect the running deployment. This cost real time on 31 Aug.
- **Local `.env.local` and Vercel env vars drift.** `ADMIN_PASSWORD` differed
  between them, which is what made the admin panel reject the local password.
- **The Browser pane does not composite frames when not displayed.**
  Screenshots come back blank and `window.innerWidth` reads 0. Structural
  checks (`getComputedStyle`, `getBoundingClientRect`, intercepting API calls)
  are reliable; visual screenshots are not. Set an explicit viewport with
  `resize_window` before trusting any measurement.

### Still open

- [ ] **A review from Suleman Rashid** (real estate consultant) who reacted to
      the voice demo with "Very nice. This is what I want." Not yet added: it
      needs his permission, and a fuller quote naming the problem it solves
      would read far stronger. Add via `/admin` then Reviews, channel
      **AI Voice & Calling Agents**.
- [ ] **Instagram content is drafted and unused.** Seven ad graphics plus
      captions, an account bio, and a collab poster for Umer Wazir all exist
      but nothing has been posted.
- [ ] **Google Posts.** A 4-week cadence was drafted (launch, voice agents,
      chatbots, automation). Posts expire after 7 days, so this needs to be
      habitual or it is not worth starting.
- [ ] **A luxury colour direction was explored and parked.** Four prototypes
      (brass/oxblood, emerald, sapphire, monochrome) with Fraunces as the
      display face. Zaheen has not picked one. **Do not start re-skinning the
      real site without an explicit decision**: the current amber identity is
      deliberate and documented in section 2.
- [ ] **Rotate `ADMIN_PASSWORD` again.** The current value passed through a
      chat transcript on 31 Aug.
- [ ] Bloom (trybloom.ai) has ~3 credits left in Zaheen's own workspace
      (`Zaheen's Team`), brand `Patchbay` onboarded from the live site.

### Standing decision added this session

- **No cloaking, no keyword stuffing, no invisible crawler text.** Asked for
  directly, declined, and the reasoning holds: hidden-but-indexed text is a
  Search Essentials violation with real deindexing risk, and the `keywords`
  meta tag has been ignored for ranking since 2009. The legitimate version of
  that request is real content answering real search intent, which is what
  the local FAQ category and the footer About block actually are.


## 29. Automated cold-outreach sending — 3 Sep 2026

Built the actual send path for the `prospects` pipeline from section 28's
tail end. Import and qualification already existed (`/admin` → Prospects);
this is what turns a qualified prospect into a sent email with no manual
step in between.

### Why the sending identity changed mid-session

The original plan was to send from a `mail.zaheenzuberi.com` subdomain via
Brevo. Brevo permanently suspended the account for a ToS violation before a
single real email went out — cold outreach is against the terms of every
free-tier ESP, not just Brevo's, and that was a wrong recommendation on my
part, caught after the fact rather than before.

The replacement plan considered a brand-new disposable Gmail account, but
Zaheen settled on something simpler: **send from `zaheen@tryvoicely.com`**, a
Gmail-hosted mailbox he already actively uses (he'd already sent a few real
emails from it). Explicit constraint: **no touching that domain's DNS at
all** — no subdomain, no new records, nothing. That mailbox's existing
Google Workspace SPF/DKIM is already correctly configured for Gmail's own
sending servers, so authenticating straight to `smtp.gmail.com` with an app
password needs zero domain changes on either `tryvoicely.com` or
`zaheenzuberi.com`. This is a real advantage the Brevo/subdomain approach
never had.

### What was built

- **`src/lib/outreach-mail.ts`** — the one deliberate dependency exception in
  this project (`nodemailer`, pinned at `^9.1.1` after `npm audit` flagged
  every `9.0.0`-and-earlier release). SMTP is a real wire protocol, not
  something `fetch` can speak, so this is not the same "raw fetch beats an
  SDK" call as `notify.ts`'s Resend integration. No-ops cleanly (matching
  `notify.ts`'s pattern) until `OUTREACH_GMAIL_USER` and
  `OUTREACH_GMAIL_APP_PASSWORD` are set.
- **`src/lib/outreach-templates.ts`** — builds the actual email. The opening
  line is always the prospect's own `qualify.ts` `signal`, verbatim.
  `qualify.ts`'s signal strings were rewritten from third person ("Their
  site...") to second person ("Your site...") for this reason — they were
  always meant to double as the email's first line, per that file's own
  header comment, but were only ever phrased for the admin panel until now.
  **Refuses to build an email at all if `OUTREACH_POSTAL_ADDRESS` is unset**
  — fail closed, not open, because that address is a US CAN-SPAM requirement
  in every commercial email, not a nice-to-have.
- **`src/lib/unsubscribe.ts`** — HMAC-signs `email` so the one-click
  unsubscribe link can be verified with no login, same technique as the admin
  session cookie in `auth.ts` but a separate function so the two never share
  a signature namespace.
- **`GET /api/outreach/send`** — the actual send batch. Pulls up to 8
  `status = 'qualified' AND email_status = 'valid'` prospects, re-checks
  `suppressions` at send time (not just at import — someone can unsubscribe
  in between), sends with a random 3–8s pause between each so a batch never
  looks like a burst, marks each `contacted` on success. Two ways to trigger
  it: an admin session (manual testing) or `Authorization: Bearer
  $CRON_SECRET` (Vercel Cron). Returns 503 rather than doing anything if
  sending isn't configured yet.
- **`GET /api/unsubscribe`** — the only intentionally public, unauthenticated
  mutation endpoint in the project. Requires a valid signed token or it does
  nothing (400). Writes to both `suppressions` (permanent) and flips the
  matching `prospects` row to `unsubscribed`.
- **`vercel.json`** — one daily cron, `0 14 * * *` (14:00 UTC ≈ late morning
  US Eastern / mid-afternoon UK), hitting `/api/outreach/send`. Free on
  Vercel's Hobby plan; adjust the hour if the actual open-time data says
  otherwise once there's real send volume to look at.
- Plain text only. No HTML, no tracking pixel, no link rewriting — see the
  section 28-era research on why tracking actively hurts cold outreach
  specifically (display/destination link mismatches are a phishing signal,
  and untracked mail is what reads as human-written in the first place).

### What is still needed before this sends anything

Both are compliance/credential inputs I can't supply myself:

- [ ] **`OUTREACH_GMAIL_APP_PASSWORD`** — generate at
      `https://myaccount.google.com/apppasswords` on the Google account that
      owns `zaheen@tryvoicely.com` (2-Step Verification has to be on first).
      Paste into `.env.local` locally and into Vercel's env vars for
      production; both need it independently (see section 28's note on
      `ADMIN_PASSWORD` drifting between the two).
- [ ] **`OUTREACH_POSTAL_ADDRESS`** — a real physical address, PO box, or
      registered commercial mail-receiving address. Not fabricated on
      purpose; `outreach-templates.ts` throws rather than sending without
      one.
- [ ] `CRON_SECRET` also needs setting in Vercel (a value already exists in
      `.env.local`, generated this session) so the cron job authenticates
      instead of getting a 401.
- [ ] Not yet built: the Companies House check for UK sole-trader vs. limited
      company (PECR/UK GDPR legitimate-interest gate), discussed in section
      28 but out of scope for this pass.

---

## 30. FAQ hub and spokes, backlink audit — 9 Sep 2026

On-page SEO was genuinely finished (section 28 holds up: every meta title
and description is within Google's limits, one H1 per page, descriptive alt
text, canonical/OG/JSON-LD/sitemap/robots all correct, `sameAs` now wired to
Instagram, 8 per-URL OG cards, TTFB 0.4 to 0.8s). The two things left were
structural, and only one of them is an agent's to fix.

### The site had 8 indexable URLs. Now it has 19.

All 216 FAQ answers lived on `/faq` alone, so 11 distinct query clusters
competed for one page's worth of ranking while average position sat at 11.9,
which is page 2. Each category now has its own page:

| URL | Qs | | URL | Qs |
|---|---|---|---|---|
| `/faq/pricing` | 22 | | `/faq/marketing-and-social` | 20 |
| `/faq/process` | 22 | | `/faq/working-together` | 20 |
| `/faq/ai-voice-agents` | 20 | | `/faq/technical-and-security` | 20 |
| `/faq/ai-chatbots` | 20 | | `/faq/hiring-remotely` | 16 |
| `/faq/business-automation` | 20 | | `/faq/islamabad` | 16 |
| `/faq/web-development` | 20 | | | |

Every one is 16 to 22 questions, so none is thin content, and **every answer
already existed** — nothing was written to fill a page. `/faq/pricing` and
`/faq/islamabad` are the two carrying the most weight (cost queries are the
highest-volume commercial searches in this space per section 7's research,
and local intent is the least contested per section 24).

**`src/lib/faq-categories.ts` is the join.** Page metadata (slug, meta title,
H1, intro, related services) is keyed by category id and kept out of
`all-faqs.ts`, which stays a pure content file. It **throws at module load**
if a category in `all-faqs.ts` has no entry here, so adding a category
without a slug fails the build instead of shipping a hub card linking to a
404.

### The hub/spoke rule, and the one place section 27's invariant stops

**No answer exists at two URLs.** `/faq` emits no FAQPage schema and renders
no answer text with an empty query; each spoke owns its own FAQPage,
BreadcrumbList and OG card. Two contract tests enforce exactly this.

⚠️ Section 27's **"filtering is CSS only, nothing unmounts"** rule still
governs the spoke pages, where `Faq` renders unfiltered and every answer
stays mounted. It **deliberately no longer applies to the hub**, and this is
the only place that is true. That rule existed because `/faq` emitted
FAQPage structured data that had to match visible content. It emits none now,
so there is nothing for hidden answers to contradict, and rendering matches
only is what keeps the hub free of duplicate copy. Do not "restore
consistency" by putting the answers back on `/faq`: that recreates the exact
self-competition this change removed.

**This is not cloaking.** A crawler and a person who has not typed see the
same category cards. Nothing keys off the user agent, and typing a query is
an ordinary interaction available to anyone. Section 28's standing decision
against crawler-only text is intact.

### Backlinks: two of five are done, and the gap is not where section 24 assumed

Checked all five sites Zaheen controls or built, by fetching them:

| Site | Links back? |
|---|---|
| `pakengine.com` | **Yes.** Footer "A project by Zaheen Zuberi" plus a JSON-LD `founder.url` |
| `adrealestate.pk` | **Yes.** Footer "Designed & built by Zaheen Zuberi" (`developer` in its own `src/lib/site.ts`) |
| `tryvoicely.com` | **No.** Zero mentions |
| `lexjustitia.pk` | **No.** Zero mentions |
| `abjuris.pk` | **No.** Zero mentions |

Both live links are dofollow (`rel="noopener noreferrer"` only). All three
missing sites return 200 with real content, so it is not a fetch artifact.

**None of those three repos are on this machine**, so an agent cannot add
them. `tryvoicely.com` is Zaheen's own product and needs no permission;
the two law firms need a quick ask. This stays the single biggest ranking
constraint and it is still mostly his action, not an agent's.

Worth knowing when it comes up: links from sites you built yourself are
self-made rather than editorial, so Google discounts them. They are standard
agency practice and worth having, but three more will not alone move the site
off page 2. An independent site choosing to link is what does.

### Smaller fixes in the same pass

- **Breadcrumb links now carry `min-w-11`.** Making FAQ a *middle* crumb
  turned it into a 41px tap target on the new pages. Section 27 fixed this
  once with `px-2` sized against "Home"; a floor is exact at any word length
  where padding is a guess that has now missed twice.
- **Em dashes removed** from the homepage meta description, the
  `ai-chatbots` meta description, the old `/faq` title, and one About
  paragraph. Meta text renders directly in search results, which is the most
  visible possible place to break section 2's rule. Verified zero remain in
  any live title or description.
- `FaqResults.tsx` was replaced by `FaqHub.tsx` and deleted.
  `CategoryMarquee` links are now real routes (`next/link`), not `#id`
  anchors.

### Verification

`npx tsc --noEmit`, `npm run lint`, `npm run build` (57 static pages, was 35)
all clean. **83 contract tests pass against production**, up from 40, adding
the 11 pages, their 11 OG cards, the sitemap-completeness check, and the two
hub/spoke schema tests.

Measured live at 375px before pushing: **the hub is 6.0 screens where `/faq`
was 31.5**, zero tap targets under 44px, zero text under 12px, no horizontal
scroll. Search still covers all 216 and groups matches by category.

Note the two tests that fail against a *local* dev server and pass on
production are expected: "no localhost in the HTML" (you are testing
localhost) and the `aggregateRating` check (local PGlite has no reviews
seeded). Do not "fix" either.

### Still open after this

- [ ] **The three missing backlinks above.** Highest-leverage item on the
      whole list and unchanged since section 24.
- [ ] Nothing has been submitted to Search Console for the 11 new URLs. They
      are in `sitemap.xml`, which Google re-reads on its own, but a manual
      "Request indexing" on `/faq/pricing` and `/faq/islamabad` would be
      faster. Agent cannot do this; it needs Zaheen's Google account.
- [ ] Everything still listed under section 28's "Still open" (Suleman
      Rashid's review, Instagram content, Google Posts, the parked luxury
      palette, rotating `ADMIN_PASSWORD`).

---

## 31. Three new landing pages, service-page FAQ parity — 17 Sep 2026

Site now has 22 indexable URLs, up from 19. Two things, both aimed at
non-branded commercial queries no existing page owned.

### FAQ parity across the three services that hadn't had it

`ai-voice-agents` and `web-development` had already earned comparison-intent
and local-intent FAQs (section 28). `ai-chatbots`, `business-automation`, and
`marketing-and-social` had not, so they were four-question pages with no
"vs" framing and no explicit Islamabad line. Each now has the same three
additions: one comparison FAQ, one against-the-alternative FAQ, one
"is there a [x] developer/agency based in Islamabad" FAQ. Matching keyword
phrases added to each service's `keywords` array. Same copy rules as
everywhere: no invented numbers, no em dashes, team-framed.

### Three new standalone pages for query clusters nothing else owned

| URL | Query it owns |
|---|---|
| `/hire-nextjs-developer-pakistan` | "hire Next.js developer Pakistan" |
| `/ai-agency-vs-traditional-marketing-agency` | integrated-team vs traditional-agency comparison |
| `/ai-voice-agent-real-estate` | vertical-specific voice agent buyer intent |

**None of these duplicate an existing FAQ answer.** Checked against
`all-faqs.ts` and every service's own `faqs` array before writing a single
question, same discipline as the hub/spoke split in section 30. Each page's
own top-of-file comment says explicitly what it does not repeat and why.

**`ai-voice-agent-real-estate` is careful about one specific fact:** AD Real
Estate (`case-studies.ts`) is a real, live client, but for the web and
lead-pipeline side only, not a voice agent. The page's FAQ says this plainly
rather than implying otherwise. Real estate is named as a fit because the
voice-agents service's own `goodFor` field already lists it, not because a
case study exists that doesn't.

Structurally, `/hire-nextjs-developer-pakistan` and
`/ai-voice-agent-real-estate` reuse the full page chrome (Nav, Breadcrumbs,
Faq/FaqSchema, WhatsAppButton, ChatWidget, VoiceWidget, Footer) and link back
to the service page(s) and case study they extend. `/ai-voice-agent-real-estate`
embeds the same `VoiceDemoLazy` component the `ai-voice-agents` service page
uses, since a caller-intent page for this vertical is exactly where hearing
the actual voice matters. Each emits its own minimal `WebPage` JSON-LD with
`about` pointing at `@id` `#business` (the site-wide `ProfessionalService`),
following the same ownership-split convention as every other page: the root
layout owns the site-wide `@graph`, a page emits only what it owns.

Added to `sitemap.ts` at priorities 0.72-0.78, below the service pages
(0.8-0.85) since these are narrower entry points into the same work, not the
primary commercial pages themselves.

**Verification:** `npm run lint`, `npx tsc --noEmit`, `npm run build` all
clean (72 static pages). All three new routes confirmed `○` (static) in the
build output. Live-rendered in the dev preview and read back via
`get_page_text`: correct titles, correct FAQ content, correct internal links,
no console errors beyond the two pre-existing, already-documented local-only
artifacts (dev-mode `eval()` warning, PGlite build-time RuntimeError already
covered by `StructuredData.tsx`'s resilience contract in section 6). Pushed
to `main`, deployed automatically.

### Still open after this

- Nothing new. Everything from section 30's "Still open" still applies
  unchanged: the three missing backlinks, Search Console indexing requests
  for the 11 FAQ spokes (now also worth doing for these 3 new pages once
  Google has crawled them), and section 28's list.

### Search Console indexing requests and a Google Posts update, same day

Done directly in the browser against Zaheen's already-authenticated Google
session, not through code:

- **Indexing requested** for `/hire-nextjs-developer-pakistan` and
  `/ai-agency-vs-traditional-marketing-agency` (both confirmed "Indexing
  requested" in URL Inspection). `/faq/pricing` and `/faq/islamabad` were
  checked first and are already indexed, so nothing to request there.
  `/ai-voice-agent-real-estate` hit Google's daily request-indexing quota
  before it could be submitted. **Still needs a manual "Request indexing"
  once the quota resets** (it is in the sitemap regardless, so it will be
  crawled on Google's own schedule either way, just not fast-tracked yet).
- **Second Google Business Profile post published**, continuing the 4-week
  cadence from section 28 (launch, done 3 weeks prior; voice agents, done
  now). Plain text, no image (the drafted Instagram ad graphics from section
  28 exist only as prior chat output, not as files in this repo, so none
  were available to attach). No button/CTA link added: the post composer's
  "Add more details" section did not render inside the visible modal bounds
  in this browser session, and a plain text update does not require one.
  Chatbots and automation are the next two in the cadence.

## 32. `/trading-bots` — undocumented until now

`src/app/trading-bots/page.tsx` shipped after section 31 was written and was
never logged here. It is a 23rd indexable URL, already in `sitemap.ts`, with
its own `metadata` export (title, description, canonical, OG, Twitter) and
the same claim-free discipline as the rest of `services.ts` — no invented
win rate, uptime figure, or client count (see the page's own top-of-file
comment). Zaheen is finishing the remaining build/content work on this page
himself; this entry exists only so the next SEO pass doesn't miss the page
the way this one nearly did.

## 33. First confirmed ChatGPT-referred lead — 24 Sep 2026

A lead came in via the WhatsApp button with ChatGPT as the referring source.
It did not convert into a client, but it is the first confirmed case of an
LLM (not Google) sending a real visitor to the site. Zaheen separately
reports that searching "AI automation and web development agency based in
Islamabad" (phrasing, not a fixed query string) surfaces his name in the
results most of the time.

Noted here as a data point, not a trigger for new work: the FAQ/structured-data
investment described in section 7 (claim-free copy, FAQPage schema, the
"AI automation for law firms" niche framing) is what makes a page quotable by
an LLM in the first place, and this is the first outside evidence it is
working. If more ChatGPT- or other-LLM-referred leads show up later, this is
the first dated entry in that timeline.

As of this same date, Zaheen reports ChatGPT-sourced traffic to the site is
currently higher than Google's. Acted on it by adding two new entries to
`homeFaqs` (`src/lib/home-faqs.ts`): one answering an agency-shaped query
("AI automation and web development agency based in Islamabad") and one
answering a single-developer-shaped query ("single developer in Islamabad I
can hire directly"). The second one deliberately keeps the team-framed
positioning from section 0 — Zaheen as the one point of contact backed by a
small team, not "I work alone" — since re-introducing solo-developer language
site-wide is a standing decision not to re-litigate. Both feed the existing
homepage `FAQPage` schema automatically; no other file changed.

Extended the same single-developer-shaped pattern to every service, at
Zaheen's request ("i would want single developer based queries results too
... for each service"). Added one new FAQ per service in `src/lib/services.ts`
(`ai-voice-agents`, `ai-chatbots`, `business-automation`, `marketing-and-social`,
`software-development`) and one in `src/app/trading-bots/page.tsx`, each
sitting right after that service's existing agency-framed "Is there a [X]
based in Islamabad I can talk to directly?" entry. `web-development` was
skipped on purpose — its existing "Are you a web developer based in
Islamabad?" FAQ already answers a single-developer query directly, so a
second entry would have been a near-duplicate. All new answers keep the
section-0 team-framed positioning (Zaheen as the one point of contact,
backed by a small team) rather than reintroducing "I work alone" language.
Every new FAQ feeds that page's existing `FaqSchema`/`FAQPage` schema
automatically.

## 34. New 7th service: Custom Bot Development, plus an alignment fix — 24 Sep 2026

Zaheen: "i would want to add bots categary as well. not just trading bot but
for anything." `/trading-bots` only ever covered financial/trading bots, and
there was no page for a general bot request (Discord moderation, Telegram
alerts, scrapers, scheduled automation). Added `custom-bots` as a 7th regular
service (channel 07) in `src/lib/services.ts`, following the same
data-driven template every other service page already uses
(`services/[slug]/page.tsx`), rather than a bespoke landing page like
`/trading-bots` got. That one addition auto-wired: the service page itself,
sitemap entry, the `/services` and `/about` hub listings, and the
`hasOfferCatalog` entry in `StructuredData.tsx`, all of which read from the
`services` array. `src/components/Channels.tsx` does **not** read from that
array (it is a separate hardcoded `CHANNELS` list for the homepage flip-card
grid and mobile accordion) — added the 7th card there by hand. FAQs include
its own agency- and single-developer-shaped Islamabad queries, and two FAQs
that explicitly disambiguate it from `ai-chatbots` and `trading-bots` so an
LLM doesn't conflate the three.

**Also fixed a real content gap while doing this**, found because Zaheen's
screenshot of the Footer.tsx "About Patchbay" block prompted a check of
whether `about/page.tsx`'s "What Patchbay does" section said the same things.
It didn't: that section was missing trading bots and custom software
entirely (both real services with their own pages), predating this session.
Both `Footer.tsx` and `about/page.tsx` now mention trading bots, the new
general bot category, and custom software, so the two extraction-friendly
fact blocks agree. Also added "Custom software development" and "Custom bot
development" to the `Person` node's `knowsAbout` array in
`StructuredData.tsx` for the same reason. Verified locally: `npx tsc --noEmit`
clean, `/services/custom-bots` renders full content with no new console
errors, both the desktop flip-card grid and mobile accordion show the 7th
channel.

**Same-session addendum:** Zaheen asked to also cover "auto filler" bots and
to use terms people actually search rather than generic phrasing. Added
auto-fill/form-automation as a fifth `includes` item and an outcome bullet on
`custom-bots`, a dedicated FAQ ("Can you build an auto-filler bot that fills
out forms for me?"), and more specific keywords (`auto form filler bot`,
`RPA developer Pakistan`, `robotic process automation Pakistan`, `Puppeteer
developer`, `Selenium bot developer`, etc.). **The FAQ answer deliberately
draws a line**: fills a form from data you control, does not mass-create
accounts, bypass a CAPTCHA/identity check, or violate a platform's anti-bot
terms — worth keeping if this page is extended further, since "auto filler
bot" as a search term covers both legitimate RPA use and account-abuse tooling,
and only the former is something to advertise building.

## 35. AI-answer-engine freshness pass — 24 Sep 2026

Zaheen asked to work through more "sneaky" GEO tactics one by one, following
the About-page/llms.txt pattern. Three real findings, not all requiring new
work:

1. **`public/llms.txt` was stale** — still said "six service lines" and had
   no mention of `custom-bots`. Updated to list all 7 services and the
   auto-fill capability, matching the `services` array.
2. **`sameAs` was already live, not actually missing.** Section 24's "still
   open" bullet was stale: `src/lib/site-config.ts` already has a real
   `linkedinUrl`, and `StructuredData.tsx`'s Person node already carries
   `sameAs: [linkedinUrl]`, with both LinkedIn and Instagram visibly linked
   in `Contact.tsx`. Nothing to build here — just correcting the record.
   **No GitHub link exists** and none was added, since inventing one would
   be a fabricated claim; add it if/when Zaheen has a real public profile.
3. **Added a freshness signal**, genuinely new: `contentUpdated` in
   `site-config.ts` (currently `"2026-09"`, month-level granularity on
   purpose — day-level would look stale mid-session). `Faq.tsx` now renders
   it as a visible "Updated <Month Year>" label next to every FAQ heading
   site-wide, and `FaqSchema` emits it as `dateModified` on every `FAQPage`
   node. One shared component change, so every page using `<Faq>`/
   `<FaqSchema>` (homepage, all 7 services, trading-bots, and the 3
   standalone landing pages) picked it up with no per-page edits.
   **Bump `contentUpdated` by hand whenever FAQ content changes materially**
   — it does not update itself, and a stale freshness date is worse than no
   freshness date at all.

Verified locally: `npx tsc --noEmit` clean, the label renders correctly on
`/services/ai-voice-agents` at both desktop and 375px mobile with no layout
break.

**Deliberately not done in code, needs Zaheen personally:** consistent
phrasing across external profiles (LinkedIn About section, Google Business
Profile description) so independent sources corroborate the same facts an
LLM can cross-reference. No agent has login access to those accounts. Draft
text was given to Zaheen in chat to paste himself.

## 36. Real external profiles found and wired into sameAs — 24 Sep 2026

Zaheen gave the GitHub URL directly and said he's listed on "many other
platforms" (Upwork, Fiverr, GBP, GoodFirms, SuperbCompanies, TechBehemoths,
Facebook), asked to find the rest via Chrome. Searched each platform
directly (not just Google, since directory profiles are often unindexed).

**Confirmed real and added to `site-config.ts` / `StructuredData.tsx`'s
`sameAs`:**
- GitHub — `https://github.com/zaheenzuberi2` (given directly)
- Himalayas (personal) — `https://himalayas.app/@zaheenzuberi`
- Clutch (business) — `https://clutch.co/profile/patchbay`
- Sortlist (business) — `https://www.sortlist.com/agency/patchbay`
- TechBehemoths (business) — `https://techbehemoths.com/company/patchbay`
- Google Business Profile (business) — `https://maps.app.goo.gl/GHhRYo9VKDbo3Pfn`,
  found via Google Maps search, share-link taken from the listing's own
  Share dialog while logged into Zaheen's Google account in his real Chrome.
  **Already has 3 reviews, 5.0 average** — real reviews Google is holding
  that never made it into the site's own `reviews` table.

**Searched but found no real profile on:** Upwork, Fiverr, Facebook,
GoodFirms, SuperbCompanies, or a LinkedIn company page for Patchbay (only
Zaheen's personal LinkedIn exists). Either not created yet or not publicly
discoverable. Did not fabricate any of these; flagged for Zaheen to confirm
or provide directly instead.

**Two real inconsistencies surfaced while verifying these, worth acting on
later:**
1. **Clutch and Sortlist both publicly list prices** ("$50-$99/hr, starting
   $1,000+" on Clutch; "€399/project" on Sortlist), directly contradicting
   the standing "no price ranges" decision in section 12 ("Prices... Do not
   add price ranges"). These are third-party listings, not something an
   agent can edit — Zaheen set these up himself or they were auto-populated
   at signup — but worth him knowing the no-price positioning isn't actually
   consistent everywhere it's visible.
2. **Sortlist lists a specific street address** ("Islamabad Expressway,
   Sector D DHA Phase 2, Islamabad, Pakistan") that appears nowhere else,
   including nowhere on zaheenzuberi.com itself, which only ever says
   "Islamabad" at city level. Not verified as accurate or something Zaheen
   wants public; flagged rather than assumed correct.

Verified: `npx tsc --noEmit` clean.

## 37. Two more real profiles: Fiverr and Upwork — 24 Sep 2026

Zaheen shared screenshots of his own logged-in Fiverr, SuperbCompanies,
TechBehemoths, and GoodFirms tabs, plus gave the Upwork URL directly, and
asked to keep finding/wiring the rest via Chrome.

**Confirmed real and added to `sameAs` (Person, alongside Himalayas):**
- Fiverr — `https://www.fiverr.com/zaheen_zuberi`
- Upwork — `https://www.upwork.com/freelancers/~01d503a27e767d824a`
  (confirmed via screenshot: "Zaheen Z. - Patchbay | Software Developer,
  Full-Stack & AI Automation Engineer", lists $30/hr — a third public
  price figure alongside Clutch and Sortlist from section 36, same
  no-price-policy inconsistency noted there, not re-litigated here)

**GoodFirms and SuperbCompanies are not live yet, confirmed, not guessed:**
both screenshots showed "submitted for moderation" / "PENDING" banners.
Tried the obvious guessed slugs (`goodfirms.co/company/patchbay`,
`superbcompanies.com/company/patchbay`) — GoodFirms silently redirected to
its own homepage (not Patchbay's page) and SuperbCompanies returned a real
404. Neither is safe to add to `sameAs` yet: a `sameAs` link is supposed to
be a working corroborating page, and both would currently point nowhere.
**Revisit once GoodFirms' 5-10 business day moderation clears** and once
SuperbCompanies' listing goes live; the correct URLs will need to be
re-confirmed then, not assumed to match the guessed pattern.

Verified: `npx tsc --noEmit` clean.

## 38. Pakistan-wide FAQ variants and city location pages — 24 Sep 2026

Zaheen asked why other agencies outrank Patchbay on almost every target
keyword except the one exact-match Islamabad phrase, and to close the
gap: first with content Patchbay controls, then flagged what needs real
external growth (reviews, backlinks, directory tenure) instead.

**Competitive check (Bing, since Google blocked automated search this
session):** the top result for "web developer in Islamabad" is
`webdevelopmentislamabad.pk`, a content-mill site publishing "Top 10 X
Agencies in [City]" listicles every 2-4 days across every city×service
combination, plus a dedicated `/locations/[city]` section. That volume,
not quality, is most of why it outranks a 7-service portfolio site.
`AI automation agency Islamabad`, by contrast, returns almost no real
local competitors at all on Bing — confirming it's winnable specifically
because it's low-competition, not because Patchbay is generally
outranking established agencies.

**Fixed today (content-only, code-level):**
1. Added a "Pakistan-wide" FAQ variant to the four services that only had
   an Islamabad-framed version of the same query (chatbots, automation,
   marketing/social, software) — the literal "Pakistan" phrase already
   sat unused in each service's own `keywords` array. Voice agents and
   web development already had Pakistan-wide coverage via existing FAQs.
2. New `src/lib/locations.ts` + `src/app/locations/[slug]/page.tsx`
   (mirrors `services.ts`'s array-drives-everything pattern): real,
   indexable pages for `/locations/lahore` and `/locations/karachi`,
   each listing all 7 services and 4 city-specific FAQs. Previously this
   fact only existed as one FAQ answer on the web-development page.
   Linked from a new "Also serving" section on `/services`, wired into
   `sitemap.ts`. No claim of a physical office in either city — same
   remote-friendly framing already used elsewhere on the site.

**Explicitly not fixed, flagged instead (not something an FAQ edit
solves):** review volume and directory tenure on Clutch/Sortlist/
TechBehemoths, which the competitor's listings have years of and
Patchbay's don't yet — this needs real client reviews over time, not
more copy.

Verified: `npx next typegen` (new dynamic route needed its types
regenerated before `tsc` would recognize `PageProps<"/locations/[slug]">`)
then `npx tsc --noEmit` clean. Manually checked `/locations/lahore` and
the `/services` hub in the local preview before pushing.

## 39. Blog launched: 3 real articles, not listicle volume — 24 Sep 2026

Zaheen confirmed the blog was the item he'd meant when he said "the bots
u earlier talked about" and forgot the actual topic (it wasn't bots) —
he'd meant the content-volume gap flagged in section 38's competitive
audit.

**New:** `src/lib/articles.ts` (same array-drives-everything pattern as
`services.ts`), `src/app/blog/page.tsx` (index), `src/app/blog/[slug]/
page.tsx` (article page with `Article` JSON-LD). Wired into `sitemap.ts`
and added "Blog" to `Nav.tsx`.

**Three articles at launch, each expanding an existing FAQ answer into a
longer explainer, not new claims:**
- `/blog/ai-voice-agent-vs-answering-service`
- `/blog/n8n-vs-zapier-pakistan`
- `/blog/website-cost-pakistan-explained`

Deliberately not the competitor pattern from section 38 ("Top 10 X
Agencies in [City]", published every 2-4 days). That approach is volume
for its own sake and would also require inventing rankings of other real
businesses, which conflicts with the claim-free rule. These are
comparison/explainer pieces instead, each linking to the one service
page it's actually about.

Verified: `npx next typegen` (new dynamic route again needed its types
regenerated) then `npx tsc --noEmit` clean. Checked `/blog` and one
article page in the local preview before pushing.

## 40. Trading bots: per-market FAQs, including an honest no on Quotex — 24 Sep 2026

Zaheen asked for FAQs on `/trading-bots` covering each market people
actually search for: crypto, forex, Quotex, binary options.

Added three FAQs plus matching keywords ("crypto trading bot developer",
"forex trading bot developer", "Binance/Bybit trading bot developer",
"Quotex trading bot", "binary options bot"):
- Crypto and forex both get a straightforward yes, restating capability
  already real and already built (Binance/Bybit exchange API, MT4/MT5
  EAs).
- Quotex and binary options get an honest no, not a workaround. Neither
  exposes an official trading API the way MT4/MT5 or a crypto exchange
  does, so a bot there generally means browser automation fighting a
  platform that was not built to be automated. That is the same line the
  custom-bots auto-filler FAQ (section 34) already draws: legitimate
  automation on data you control, not circumventing a platform's own
  terms. This still captures the search traffic (the query lands on the
  page and gets a real, specific answer) without agreeing to build
  something in that grey zone.

Verified: `npx tsc --noEmit` clean. Checked the rendered FAQ text in the
local preview before pushing.

## 41. Trading bots restructured around two named systems — 24 Sep 2026

Zaheen asked for the trading bot and the signal bot to be branded as two
distinct things, the sales copy on `/trading-bots` improved, and the
existing "give followers a portion of your bot to trade or receive
signals" model made explicit, plus signals delivered to Telegram/Discord
group chats specifically.

Most of the underlying capability already existed (the whitelabel section
already covered followers connecting their own API keys), it just wasn't
named or sold clearly. Changes:

- New **Two systems** section naming the split directly: **Execution
  Bot** (places the trade via broker/exchange API) and **Signal Bot**
  (posts the same call, entry/stop/target, without executing).
- New arsenal item: signal delivery straight into a Telegram or Discord
  group, formatted and timestamped.
- Whitelabel section rewritten to spell out both monetization paths by
  name: a signal-only key (no broker access needed from followers at
  all) and a copy-execution key (follower connects their own account on
  their own API keys, non-custodial, same rule as everywhere else on the
  page). Both issued under the buyer's own brand, same $1,500 setup fee
  and $500–$700 reference price already on the page, no new numbers
  invented.
- New FAQs on the Signal vs Execution distinction, Telegram/Discord
  delivery, and follower trust (no shared account, no custody).
- Added matching keywords: "trading signal bot", "forex signal bot
  Telegram", "crypto signal bot Discord", "trade copier bot", "copy
  trading bot developer".

Note flagged, not acted on unilaterally: earlier turn this session,
Zaheen asked to add Quotex/binary options as a "yes" and I declined,
explaining no compliant API exists there and it would mean either lying
on the site or building browser automation against a platform's terms.
He accepted that and redirected into this branding/selling work instead.

Verified: `npx tsc --noEmit` clean. Checked the rendered page (both
systems section, whitelabel copy, new FAQs) in the local preview before
pushing.

## 42. Trading bots: price removed, stocks/futures/Interactive Brokers added — 24 Sep 2026

Zaheen asked to remove the pricing from `/trading-bots` and to make sure
the page literally uses "Forex / Binance crypto / stocks / futures" as
markets and "MT4/MT5 / Binance / Bybit / Interactive Brokers" as
platforms, since those are real search terms.

- Removed the $1,500 whitelabel setup fee card and the $500-$700
  follower-price reference entirely, along with "one-time setup fee"
  language in the surrounding copy. Replaced the price card with a
  "Tell us the shape of it" scope card: Market / Platform / Strategy,
  using the exact terms given, ending in "you get a specific quote", same
  scope-first pattern every other service on the site already follows
  (see services.ts's repeated "no range that fits nobody" phrasing).
- Added real coverage for stocks and futures via Interactive Brokers'
  own API (a real, documented API, same category as MT4/MT5 or a crypto
  exchange's, unlike Quotex from section 40), alongside forex and
  crypto. New FAQ, updated "Which platforms and brokers" FAQ, updated
  meta description, added Interactive Brokers to the hero stack tags,
  and new keywords ("Interactive Brokers bot developer", "IBKR API bot
  developer", "stock/futures trading bot developer").

Verified: `npx tsc --noEmit` clean. Confirmed in the local preview that
no "$" price text remains anywhere on the page.

## 43. Trading bots: backtesting/risk documented, personal trading credibility, WhatsApp source prefill — 24 Sep 2026

Following the ChatGPT competitive comparison from section 42's follow-up
(himself vs. two other trading-bot freelancers), Zaheen asked to close
the "backtesting not publicly documented" gap and to add that he has
personally traded and built a bot himself, open to demo.

**Confirmed directly by Zaheen, not inferred:** traded crypto and Quotex
personally, and built a Binance trading bot for his own account. Added a
new "Built by someone who has actually traded" section on `/trading-bots`
stating this, plus a demo FAQ and a CTA to ask for one. Important
distinction kept intact: this is personal trading/bot-building
experience, separate from "no client track record yet for this service
line", which is still true and still stated as such, just reworded so
the two facts don't read as contradicting each other. Also does not
reopen the Quotex decision from section 40, personally trading on Quotex
himself is unrelated to Patchbay declining to build automation for it.

**New "Backtesting and risk management, documented" section**, closing
the specific gap the comparison flagged: plain-language explanation of
what backtesting actually covers (historical data across more than one
market condition, then a demo account against live data, a real result
rather than a verbal assurance) and how risk is enforced (position
sizing and a drawdown limit set before go-live, soft-lock on breach).

**Separately, site-wide:** `whatsappUrl` in `site-config.ts` now carries
a prefilled `?text=` message ("Hi, I found you through your website.")
via wa.me's own prefill support, so every WhatsApp link and the floating
button across the whole site identifies the lead source, with the one
shared constant change reaching all 14 files that import it.

Verified: `npx tsc --noEmit` clean. Confirmed in the local preview that
the WhatsApp link's href actually carries the encoded prefilled text.

## 44. Real navigation added to the site-wide Footer — 25 Sep 2026

Zaheen asked for a footer on every page. Checked first: every public
page.tsx already renders `<Footer />` (only `/admin` and `/admin/login`
skip it, intentionally, they're a private dashboard not a page a visitor
lands on). What was actually missing, confirmed from his screenshot, was
real navigation. The footer had contact info, a collapsed "About
Patchbay" extraction block, and a copyright line, but no links out to
services, the blog, or the two location pages, nothing a typical site
footer would have.

Added a 4-column grid above the existing About block, unchanged
otherwise: a brand/blurb column, Services (all 7 service pages plus
trading-bots), Company (About, Projects, Blog, FAQ, both location pages),
and Get in touch (email, WhatsApp with the section-43 source prefill,
Instagram/LinkedIn/GitHub). One component change reaches every page that
imports Footer.

Verified: `npx tsc --noEmit` clean. Confirmed via `document.querySelectorAll('footer a')`
in the local preview that all 19 links render with correct hrefs (the
browser tool's screenshot came back solid black for an unrelated
rendering reason, so this JS-based check was used instead).

## 45. Real LLM behind the voice demo and chat widget — 26 Sep 2026

Both `VoiceDemo.tsx` (the "Zaheen's Assistant" widget) and `ChatWidget.tsx`
used to be entirely scripted: keyword regex intents plus a deterministic
FAQ keyword matcher (`faq-search.ts`), explicitly documented as "not a live
AI conversation." The browser's own speech synthesis and speech recognition
already provided real, free voice I/O; the only missing piece was a real
model generating the replies. Zaheen provided a free Gemini API key
directly in chat and it was stored in `.env.local` (gitignored, never
committed) and added to all three Vercel environments via
`vercel env add`, not entered into any web form.

Architecture, deliberately hybrid rather than a full LLM takeover:

- `src/lib/assistant-context.ts` builds a compact system prompt from the
  real `services.ts` data (not the full 200+ question FAQ library verbatim)
  plus hard rules: never invent a price, client count, or capability; keep
  replies short since they're often spoken aloud; if unsure, hand off to
  Zaheen directly. Same no-fabrication rule as every other page on this
  site, just enforced via prompt instead of hand-written copy.
- `src/app/api/assistant/route.ts`: server route, same per-IP in-memory
  rate limit pattern as `/api/leads` (20 requests / 10 min), calls Gemini's
  `gemini-flash-latest` alias (not a pinned version, so a model deprecation
  doesn't hard-break this later). One retry on a 503 ("high demand... 
  usually temporary" is Gemini's own wording), 12s upstream timeout.
- `src/lib/ask-assistant.ts`: shared client helper both widgets call.
  Returns `null` on any failure (not configured, rate limited, timed out,
  empty reply) rather than throwing, so callers always have a fallback path.
- **VoiceDemo.tsx**: the existing scripted intents (human handoff, booking,
  hours, leads, pricing keywords) and the FAQ matcher stay first and
  unchanged, since they're free and guaranteed accurate. Only a message
  matching none of them goes to the LLM. If that fails, falls back to the
  old generic scripted reply. Added a "Thinking" status state so the UI
  says something while the request is in flight.
- **ChatWidget.tsx**: same principle, narrower scope. The lead-capture flow
  (interest/name/contact/budget) is untouched. Only the existing
  "does this look like a question, and does it match a known FAQ" path
  gained a third step: if it looks like a question and doesn't match a
  known FAQ, ask the LLM before falling through to the step-based flow.

Two real bugs found and fixed during verification, both worth remembering
if this pattern gets reused elsewhere:

1. Gemini's flash models spend part of `maxOutputTokens` on internal
   "thinking" tokens by default, which was silently truncating short
   replies mid-sentence even though nothing here needs multi-step
   reasoning. Fixed with `generationConfig.thinkingConfig.thinkingBudget: 0`.
2. Even with thinking disabled, Gemini sometimes splits one reply across
   multiple `parts` in the response (a visible parts[0], then a trailing
   clause in parts[1] carrying its own `thoughtSignature`), with
   `finishReason: "STOP"` on the whole thing, i.e. it was never actually
   truncated. Reading only `parts[0].text` cut replies off. Fixed by
   joining every part's text.

Verified live in the browser preview: asked the voice widget an
off-script, non-FAQ question ("I run a small dental clinic in Lahore,
could an assistant like you actually help me specifically?") and got a
real, grounded, clinic-specific answer, spoken aloud, not a scripted
fallback. Also confirmed the fallback path itself works: a genuine 503
from Gemini during testing correctly produced the old scripted reply
instead of the widget going silent.

## 46. Solo-vs-agency positioning: denial language softened to the
established "backed by a team" pattern — 29 Sep 2026

While checking Sortlist/TechBehemoths/Clutch listings (all three carry
the same solo/freelancer-framed bio and "Freelancer" team size, verified
live via the Chrome extension since TechBehemoths blocks automated
fetches with a Cloudflare challenge), flagged the mismatch against this
file's section-0 "team-framed" positioning to Zaheen. His answer: "I want
results for both, best agency as well as best solo developer" — do not
pick one, make the site work for both search intents.

This is not new policy, it is what sections 33 and the single-developer
FAQs already do (`home-faqs.ts`, one per service in `services.ts`,
`trading-bots/page.tsx`): "Yes, Zaheen is the one point of contact ...
backed by a small team" rather than flat "I work alone" OR flat denial of
solo/freelance framing. Two spots had drifted from that established
pattern into outright denial, which actively worked against solo-developer
search intent instead of serving it:

- `about/page.tsx` hero subtext said "not a solo freelancer" — reworded to
  lead with the true freelance-style value (direct access to Zaheen, no
  account-manager layer) before the team-depth point, instead of denying
  the label.
- `all-faqs.ts`'s "Is this a solo operation with 'team' as a marketing
  word?" FAQ answered "No." — reworded to "You do work directly with one
  person ... that part is real, not marketing spin," then the specialist
  depth, matching the same "yes, and" pattern as the FAQs in section 33.

Directory listings were left alone on purpose: "Freelancer" as an
org-size field on Sortlist/TechBehemoths/Clutch actually helps surface
Patchbay to solo-developer/freelancer searches on those platforms, it
is not something to correct. Updated this file's own section-0 guidance
comment in `all-faqs.ts` (top of file) so a future session does not
reintroduce flat denial language, the same way section 33 warns against
reintroducing "I work alone."

## 47. AI receptionist industry pages for US buyers — 14 Oct 2026

Search Console (28 days, 14 Oct): 19 clicks / 355 impressions, almost all
brand or case-study queries (tryvoicely, ab juris). No money-term queries
yet; the domain is young with no off-site links, so the plan is winnable
long-tail buyer pages plus backlinks.

Built a hub `/ai-receptionist-for` and 28 industry pages
`/ai-receptionist-for/[niche]` (healthcare 8, home services 10,
professional and local 10), each answering "AI receptionist / voice agent /
calling agent for X". Copy lives in `src/lib/voice-niches/*` (per-niche call
types, outbound uses, intake, handoff, systems, one caution, FAQs). One
template at `src/app/ai-receptionist-for/[niche]/page.tsx`, with a LeadForm
tagged `form:ai-receptionist-<slug>`. Added to `sitemap.ts` (date key
`voiceNiches`) and linked from the Footer. `/ai-voice-agent-real-estate`
stays its own page and is linked from the hub.

Rules kept: no invented clients, stats or prices; outbound calling only to
consented leads (US TCPA treats AI voices as artificial); regulated niches
(health, law, insurance, lending) are intake and scheduling only, no advice,
no HIPAA claim. Zaheen asked for the "we have not yet deployed a voice agent
for a {niche}" disclaimer to be removed, so the build section now just links
the construction lead-calling case study and the service page. Do not
re-add it. Stay under ~30 niche pages until Search Console shows which ones
Google picks up (thin-content risk). Do not add a niche without writing every
field for real.

Indexing requested in Search Console for the hub, dentists and plumbers.
HVAC, law-firms and personal-injury-lawyers were not submitted (the GSC tab
froze); they are in the sitemap.

## 48. Backlinks and indexing push (2026-10-18/19)

Search Console (28 days to 18 Oct): 19 clicks, 324 impressions, avg position
14.6. Impressions are mostly Tryvoicely and client-brand queries, not buyers.
The 3 "Page with redirect" URLs are just http/www homepage variants (correct).
Indexing requested for hvac, law-firms, personal-injury-lawyers and the
calculator; sitemap resubmitted (72 URLs read on 18 Oct).

Added /missed-call-calculator (src/components/MissedCallCalculator.tsx), a
free tool that uses only the visitor's own numbers. No invented averages;
keep it that way. Linked from the /ai-receptionist-for hub. Commit 41c585d.

Zaheen's goal: leads from overseas (US first) and local, for AI calling agents
(inbound and consented outbound), websites, trading bots, automation.

Accounts Zaheen created: Product Hunt (@zaheen_zuberi), Indie Hackers
(zaheenzuberi), Qwoted (on the journalist onboarding path by mistake; needs the
expert/source path). Bios updated to the four-service line. Indie Hackers
blocks posting until the account has commented. Tryvoicely already has a
Product Hunt listing, so a "Patchbay AI Receptionists" draft launch was
created instead; it is NOT scheduled. Tryvoicely facts verified live: 31 base
languages, 39 locales, 7 preview-only; some bios still say 22 (Himalayas,
Fiverr), fix them. Outreach plan: ../backlink-plan.md (nothing sent).

## 49. UAE pages: /uae, /uae/dubai, /uae/abu-dhabi (2026-10-21)

Zaheen wants Dubai and Abu Dhabi traffic. Built as ONE data file
(src/lib/uae/cities.ts) and one template (src/app/uae/[city]/page.tsx), plus a
small hub. Commit 67b7953. Linked from the footer and /international-clients,
added to the sitemap.

Written per city on purpose: sectors, regulators (Dubai: RERA, DHA, VARA;
Abu Dhabi: ADREC, Department of Health, ADGM), call patterns, rules and FAQs
all differ. The old /locations/lahore and /locations/karachi were removed as
doorway pages (section 38 and the 2026-09-27 audits), so do not add a third
city by copying one of these, and do not add more than a handful of cities.

Rules baked into the copy: no UAE office claimed (Islamabad, one hour ahead of
UAE time); no UAE clients, prices or results; no Arabic claim until the voice
is tested in Arabic (currently "scoped as its own piece of work"); outbound
calling consented-only; telephony goes through a licensed UAE carrier, stated
as "confirmed while scoping"; regulators are named but always paired with
"confirm with your own adviser". Local build note: `npm run build` failed
locally on a stale .next shared with another session's dev server (font
module error, not our code); tsc was clean and Vercel built fine.
Indexing requests for the three URLs were NOT submitted yet.

UAE indexing: Search Console rejected the Dubai request with "Blocked by
robots.txt". Cause: robots.txt had `Disallow: /u` (prefix match) which also
blocked /uae. Fixed to `Disallow: /u/` (commit after 9557c37, live 2026-10-21).
Google caches robots.txt for up to ~24h, so a retry right after the fix was
still rejected. Re-request indexing for /uae, /uae/dubai and /uae/abu-dhabi
from 2026-10-22. Lesson: robots rules are prefix matches; keep trailing slashes.

## 50. Voice widget is back (floating, lazy, server-capped) — 31 Oct 2026

**Why it came back.** `196ec6e` (8 Oct) removed only the floating widget and the in-page demos, after `f6ee444` had removed the whole voice offering and was reverted as "removed far more than intended" (`c1bbee4`). No commit or HANDOFF note records *why* the widget went. Zaheen's reason for restoring it: he is selling AI voice agents again and the site is the showcase. The service pages (`/services/ai-voice-agents`, `/ai-voice-agent-real-estate`, `/ai-receptionist-for/*`) were never removed, so nothing was re-added.

**Engine (revised 31 Oct, supersedes the "Option A, Web Speech" design first shipped the same day).** The Web Speech version chained recognise, then a Gemini text call, then speak, and was visibly slow. Zaheen pointed at the Habro Estate assistant (`habro-site/components/liveVoice.ts`), which streams the microphone to **Gemini Live** and plays the answer as it is produced. That engine is ported here, English only: `src/lib/liveVoice.ts` (a copy; keep the two in step if one is fixed), `src/components/VoicePanel.tsx`, and `src/app/api/assistant/live/route.ts`, which mints a one-use token (`v1alpha/auth_tokens`, model `gemini-3.1-flash-live-preview`, voice Kore) with model, voice, system prompt and expiry locked inside, so the browser never holds a key. Hands-free with talk-over interruption, one mute button, transcript on screen.
- **One brain.** The locked system prompt is `buildAssistantSystemPrompt("voice")`, the same builder as the text chat with spoken-delivery rules (1 to 2 sentences, never read a URL or email, never name a client or claim a deployed voice agent, never call itself a phone agent). The text route and the Live route share it.
- **Measured on production:** token mint 200, connection setup about 1.7 s once per conversation, **first audio 0.63 s after the question**, asked "did you build a voice agent for AD Real Estate and how much does it cost": it declined to confirm the project, said cost depends on scope, offered a call. No invented price or client.
- **Cost (Google's pricing page, 31 Oct, paid tier, for the 3.1 Flash Live group):** audio in $0.005/min, audio out $0.018/min, so at most about $0.023/min with both running, and the 3-minute session cap bounds one conversation to about $0.07 worst case (about PKR 19 at 278). A realistic conversation, where the assistant talks perhaps 40% of the time, is nearer $0.012/min (about PKR 3.3/min). Input is billed for the whole open line, including silence. **Free tier is free but "used to improve our products: yes"**: visitor voice is then used by Google. The widget footer says the voice goes to Gemini.
- **Caps, server-side:** the token expires 3 minutes after minting (`VOICE_MAX_SESSION_MS`) and Google closes the connection; `uses: 1`; the token must be used within 60 s; 4 new sessions per IP per hour (`rate-limit.ts`, in-memory per instance, a speed bump, not a global ceiling; the real backstop is the key's quota and billing limit). **Turns per session can no longer be capped server-side**, because audio goes browser to Google; time is the cap. A client timer shows and speaks the limit message at 3 minutes. The old signed-session-token module and the voice branch of `/api/assistant` were deleted.
- **UI.** `VoiceLauncher` (tiny, in `layout.tsx`, skips `/admin` and `/u/`) is the only thing in the main bundle; `VoicePanel` is `next/dynamic` `ssr:false`, fetched on hover, focus or tap. Right-hand column, bottom to top: WhatsApp, chat, voice. Chat and voice never open together (`src/lib/dock.ts`). The mic is requested only when the visitor taps **Start talking** inside the panel (which also unlocks audio on iOS). A refusal shows a plain message. Dialog and log roles, focus rings, Escape closes, `motion-safe:` on the one animation, theme tokens only.
- **Not carried over from Habro:** Urdu, the lead form before talking, the pre-recorded greeting (the first thing spoken is the model's answer to the first question), the standard-voice fallback.

**API keys now live in the admin panel (31 Oct).** New "API Keys" tab (`ApiKeysPanel.tsx`, `/api/admin/secrets`, `src/lib/secrets.ts`). Saved keys are AES-256-GCM encrypted in a `secrets` table (auto-created), key derived from `SESSION_SECRET` or `DATABASE_URL`, so rotating either one makes stored keys read as "not set" and they must be re-entered. Write-only: the API returns only source (panel, env or none) and the last four characters. A new key is tested against Google (a free models call) before it is saved, so a typo can never replace a working key. `/api/assistant` takes the panel key first, then the `GEMINI_API_KEY` env var, and now sends it in the `x-goog-api-key` header rather than the URL. Registry of manageable keys is `MANAGED_KEYS` in `secrets.ts`; add new ones there.

**Why this existed: the old Gemini key was dead.** `GEMINI_API_KEY` in `.env.local` began `AQ.`, not `AIza`, and Google answered 401 `ACCESS_TOKEN_TYPE_UNSUPPORTED` however it was sent. Production `/api/assistant` was returning 502, so the text chat had been on its scripted fallback. Until a working key is saved in the panel the voice widget answers every question with "I could not reach the assistant".

**Added later the same day (31 Oct).**
- **CSP.** `next.config.ts` had `connect-src 'self'`, which silently blocked the Live WebSocket ("connection dropped" in a real browser; scripts in Node never hit it). It now allows `wss://generativelanguage.googleapis.com`. Any new browser-to-third-party call needs its origin added there.
- **Urdu.** Language switch in the panel (English / اردو). The token route takes `lang` and locks an Urdu rule into the prompt (`URDU_RULES` in `assistant-context.ts`; same facts, same hard rules). Live writes Urdu transcripts in Devanagari, so `/api/assistant/script` rewrites them into Urdu script for the screen after the speech has started. Panel UI strings and the three limit messages exist in Urdu (written by Claude, **not reviewed by a native reader**: have Zaheen read them). Browser TTS reads the limit message in Urdu only if the device has an Urdu voice. Roman Urdu is not offered (Habro has it).
- **Greeting.** `public/media/voice/greet-en.wav` and `greet-ur.wav` (about 350 and 430 KB), recorded by having the same Kore voice say the exact greeting through a production token. They play the instant Start is tapped and hold the microphone shut until they end. To change the words, change `T.en.greeting` / `T.ur.greeting` in `VoicePanel.tsx` and record again; the text on screen must match the audio. Both files are preloaded when the panel opens.
- **Key pool.** Each name in `MANAGED_KEYS` now holds a list (one encrypted JSON array; the first version's single string is still read). The panel takes several keys at once (spaces, commas or new lines), tests each, adds the valid ones, removes one by id. Max 10. The env var is one more key in the pool. `src/lib/gemini.ts` runs the text calls (`/api/assistant`, `/api/assistant/script`) with failover: random key order, a key Google rejects is skipped for 10 minutes, and `gemini-flash-lite-latest` answers when `gemini-flash-latest` returns 429/503 or is slow; a 400 is retried without `thinkingConfig`. The Live token route tries each key until one mints.
- **Found on the day:** the pool held one panel key (earlier pastes each replaced the last, before the list existed) plus a dead environment key (`AQ.`, 401). The panel key was returning 429 and 503 on `gemini-flash-latest` (free-tier quota and overload). Adding more keys is the real fix for that. Delete the stale `GEMINI_API_KEY` from Vercel env; it is skipped now but pointless.

**Verified.** Panel API: 401 without a session, a bad key is refused by Google (422), unknown names 400, listing never leaks a value, encrypt/decrypt round-trips and rejects tampering and a wrong secret. Live path against production: token mint, WebSocket setup and a spoken reply with the latency above (driven by a script sending the question as text, not a real microphone). Panel opens at 375 px on the live site. **Not verified:** a real microphone and a real phone end to end (hands-free talk-over and echo behaviour are the parts most likely to need tuning), the admin keys tab visually, light theme of the new panel. Local `next build` fails on `next/font/google` on an untouched tree too (this machine).

## 51. Search Console audit (2026-10-31, domain property, 90 days)

Totals: 40 clicks, 693 impressions, CTR 5.8%, avg position 17.6. Pakistan is
37 clicks / 443 impressions. United States 68 impressions, 0 clicks, avg
position 35. UAE 8 impressions, position 48. India 81 impressions.

Clicks come from the homepage (26, mostly the query "patchbay") and
/work/tryvoicely, /trading-bots, /services/web-development. Top impressions
are brand or client-name queries (tryvoicely 59, ab juris 42, voicely urdu text
to speech 18). Buyer queries seen so far, all at position 36-90 with 2-14
impressions: "ai receptionist for car dealerships" (84), "ai receptionist
dubai" (79), "ai voice agents for real estate" (36), "website development
price in pakistan" (84), "ai chatbot development pakistan" (77).

Index coverage: 69 indexed, 13 not. Page with redirect 3 (http/www variants,
correct), Not found 2 (/locations/lahore and /locations/karachi, removed on
purpose), Crawled-not-indexed 2 (opengraph-image URLs, harmless), Discovered-
not-indexed 6: ai-receptionist-for/immigration-lawyers, salons,
solar-installers, blog/ai-voice-agent-vs-answering-service,
services/custom-bots, services/software-development. All six are linked from
the hub or homepage, so this is crawl priority on a young domain, not a link
or robots problem. /uae and /uae/dubai have impressions, so they are indexed.

Production check: robots.txt correct (Disallow /u/), sitemap 75 URLs incl. /uae
pages, canonicals self-referencing, titles and descriptions present, no noindex.
No code-level blocker found, so no site code was changed.

Product Hunt: "Patchbay AI Receptionists" is live (about 11 days old on
31 Oct), 1 point, 1 maker comment, no other activity. Backlink outreach in
../backlink-plan.md still unsent. The binding constraint is authority and
links, not on-page SEO.

## 52. Directory profiles and listings (2026-10-31)

Accounts created by Zaheen: AlternativeTo (Zaheen-Zuberi), SaaSHub (zaheenzuberi),
dev.to (zaheenzuberi), There's An AI For That, Indie Hackers. Profiles filled
with the all-services bio (AI calling agents and voice receptionists, websites,
trading bots, automation). Listings are voice agent only, named "Patchbay AI
Receptionists", pointing at /ai-receptionist-for.

- SaaSHub: submitted on the free tier, awaiting approval (1 to 12 weeks).
  SaaSHub says it rejects software development agencies, so a decline is
  possible. Competitors ticked: AI Answering, Attendly AI, Callnfy,
  getmainst.ai, Slang AI.
- AlternativeTo: submitted (free queue, no priority fee). Icon /icon.png,
  screenshot is the site's opengraph-image. Alternatives suggested: Smith.ai and
  CallPark (the final save was not confirmed). An existing company called
  "Patchbay's" was not used, a new "Patchbay" company entry was created.
- There's An AI For That: terms accepted, but listing costs $49 minimum.
  Not paid. Zaheen decides.
- Still to do: dev.to technical post with canonical to the site, Indie Hackers
  comments to unlock posting, Qwoted expert path, Clutch reviewer asks.

## 53. Habro Estate case study (2026-11-14)

New case study `/work/habro-estate` (case-studies.ts, session 0011, client,
live link habroestate.com), added to the contract test PAGES list and linked as
a proof card from /ai-voice-agent-real-estate, whose FAQ now names it. Copy is
claim-free: no plot counts, prices, leads or response times. It says the voice
assistant is on the website (English, Urdu, Roman Urdu), not the phone, and
that the inventory file is read on a 15 minute timer. The pipeline's own end-to-end test
(change a price, read it on the site) is still unrun per Habro's handover doc,
so the page does not promise a specific latency.

The homepage Projects list is database rows, not code, so the matching row is
added in /admin > Projects (name must contain "Habro Estate" so the "Read the
case study" link attaches). Added 2026-11-14 as session 0010 via the admin panel.

## 54. Search Console recheck, 14 Nov 2026 (28 days)

Totals: 10 clicks, 435 impressions, CTR 2.3%, avg position 26.6. Pakistan 7
clicks / 225 imp; United States 2 clicks / 65 imp (pos 41); UAE 0 clicks / 42
imp (pos 69, was 8 imp on 31 Oct). New UAE queries are showing at pos 14 to
92 ("chat bot agency dubai", "custom call answering solutions uae", "ai call
transcription dubai", one Arabic query at 14). /uae, /uae/dubai and
/uae/abu-dhabi are all indexed.

Index: 72 indexed (was 69), 18 not (was 13). The jump is 10 "Crawled, not
indexed" URLs that are only image files (opengraph-image, favicon), harmless.
Real pages not indexed: ai-receptionist-for/immigration-lawyers, solar-installers
and blog/ai-voice-agent-vs-answering-service, never crawled (last crawl N/A).
Salons, custom-bots and software-development got indexed since 31 Oct.
Sitemap last read 6 Nov (75 URLs). Manual actions, security issues, HTTPS (0
non-HTTPS) and breadcrumbs (19 valid) all clean. Core Web Vitals: not enough
field data yet.

Links report: 128 external links, all to the homepage, 123 from Zaheen's own
client sites (adrealestate.pk 57, habroestate.com 46, pakengine.com 20), 2
from sortlist, 1 from github. None to any /ai-receptionist-for page. This is
the real ceiling: no independent editorial links yet.

Fixes shipped: footer now links the calculator, real estate voice agent page,
immigration-lawyers, solar-installers, the answering-service post, and the two
pages that had zero inlinks (hire-nextjs-developer-pakistan,
ai-agency-vs-traditional-marketing-agency). Indexing requested for the three
stuck pages. Earlier the same day: og:image added to 13 page types, llms.txt
updated, three long meta descriptions trimmed, en dash removed.

Left alone on purpose: titles over 60 characters on /work/* and a few blog
pages (they carry ranking terms, e.g. Voicely at pos 6), descriptions over
165 on /work/*.

## 56. Inbound pass (2026-11-14)

Shipped and verified live: schema areaServed now includes United States, United
Arab Emirates, Dubai and Abu Dhabi (remote service area, not an office claim);
dev.to, Indie Hackers and Product Hunt added to Person sameAs, the Product Hunt
product page to the business sameAs (SaaSHub and AlternativeTo left out until
approved); a side-by-side table (src/lib/articles.ts `table`, rendered in
blog/[slug]) and question headings on the voice agent vs answering service post;
question headings on the industry template; a six-question FAQ with FAQPage
schema on /missed-call-calculator; per-city UAE FAQ entries on custom call
answering and call recordings or transcripts (aimed at the two queries at
position 47 and 48); a "How does it work for a UAE business" section on /uae.
All copy restates existing site facts, no new numbers, prices or claims.

Conversion path check: POST /api/leads validates (400 on empty), form, WhatsApp,
email and voice demo present on the industry and UAE pages, Vercel Analytics
installed (page views only).

OPEN PROBLEM: `RESEND_API_KEY` is not set in Vercel production (checked with
`vercel env ls production`), so `src/lib/notify.ts` no-ops and lead alerts are
off. A lead lands in the database and waits until someone opens /admin. Setting
the key activates alerts with no code change. Needs Zaheen to create the Resend
account, since account creation cannot be delegated.

## 57. Google Business Profile cleanup (2026-11-19)

Why LLMs could not see it: the Patchbay profile lives on Google Maps, which
other AI crawlers cannot read, and its content described the old marketing
agency (primary category Marketing agency, description about "brand, content,
and social", keyword-stuffed services). Only Google's own AI uses it directly.

Edited in Business Profile Manager, all showing "pending, up to 10 minutes":
- Primary category: Marketing agency to Software company. Additional:
  Telephone answering service, Web Designer, Computer consultant. Removed
  Internet marketing service and the duplicate Software company entry.
- Description rewritten (532 of 750 characters, no em dashes): AI voice agents
  and receptionists, chatbots, automation, trading bots, Next.js websites,
  Islamabad and Rawalpindi, remote UAE and US projects, written quote.
- Service area: added Rawalpindi next to Islamabad Capital Territory. Kept it
  inside driving distance on purpose. Adding Dubai or the US risks a
  suspension, so UAE and US local intent stays with the site pages.

Not done, and why:
- Services list: still the old marketing list (30+ items) attached to the
  Marketing agency category. It includes two keyword-stuffed entries ("top
  digital marketing agency in rawalpindi / islamabad") that should be deleted,
  plus Telemarketing. Edit after Google approves the category change, then add
  AI Receptionist, Trading Bots and Custom Bot Development under the new
  categories.
- Hours: profile says Open 24 hours Mon to Sat. The team is remote and async,
  and the site schema deliberately has no hours block. Left alone, needs
  Zaheen to confirm real hours.
- Bing Places, Apple Business Connect, Foursquare: not signed in, and account
  creation is Zaheen's. Bing Places can import from this profile once signed in.
- The other profile in the same account, HABRO Real Estate, is a client's.
  Not touched.

Profile shows 5.0 from 5 Google reviews. Site schema left as is (still links
the same profile URL).

Update 2026-11-19 (same day): the first description went live, so it was
re-edited to mirror the seven services on the site (adds custom bots, custom
software, and brand, content and social). 621 of 750 characters, pending
review. The category change was still pending at the last check, and Google
showed a "cannot make significant changes to your business identity" notice
once, so it may be rejected. Services list is to be cut down to the site's
seven (AI Voice & Calling Agents, AI Chatbots & Conversational AI, Automation
& Workflows, Full-Stack Website Development, Brand Content & Social, Custom
Software & SaaS Development, Custom Bot Development) once the category settles.

Bing Places (2026-11-19): signed in. "Import from Google" failed ("Unable to
start Google authentication", the Google popup is not reachable from the
automation). Started the manual listing (name Patchbay, primary Software
development, additional Web designer) but step 2 requires a street address,
which Zaheen has not given and the Google profile hides. Not submitted. Needs
either an address Bing can verify or Zaheen finishing the Google import
himself in his own browser.

Personal name: Person schema jobTitle changed to "Founder and Lead Full-Stack
Engineer". Person and business were already linked both ways (worksFor and
founder), and Person sameAs already carries LinkedIn, GitHub, Himalayas, Fiverr,
Upwork, dev.to, Indie Hackers and Product Hunt.

Categories (2026-11-19): Google flipped the category edit between "pending" and
"Not approved" (primary change from Marketing agency to Software company reads
as a significant identity change on a verified profile). Current live set:
Marketing agency (primary), Web Designer, Internet marketing service, Software
company. Retry with additional categories only, keeping Marketing agency as
primary, and add AI-related ones (Google had no "artificial intelligence"
match; try Business management consultant, Computer consultant, Telephone
answering service, Social media agency). Max is 9 additional.
Bing Places form (unsubmitted, stops at the required street address): primary
Software development, additional Web designer, Marketing agency, Business
consulting, Information technology company. Bing has no telephone answering or
AI category.

Bing Places listing created (2026-11-19) for Patchbay with the business phone
and website. Street address was entered in the form but is deliberately not
recorded here. Status "Needs verification": the only method offered is a PIN
by mail (5 to 6 business days), not requested yet, because it posts a card to
Zaheen's address and delivery in Pakistan is unreliable. Until verified Bing
says the listing is not published and edits may not stick. After verification:
hide the street address (service-area business) and add services.

Bing Places PIN requested 2026-11-19 (arrives by mail in 5 to 6 business days).
Listing shows "Verification in progress". When the card arrives, enter the PIN
on the listing page in Bing Places, then re-add the description (it did not
save before verification), hide the street address, and add services. Expect
possible non-delivery in Pakistan; if nothing by about 2 Dec 2026, request
another.

GBP fill-in pass 2026-11-20: primary category is now Software company
(approved). Pending review: additional categories Web Designer, Computer
consultant, Telephone answering service, Marketing agency, Internet marketing
service, Business management consultant (no AI category exists; "Social media
agency" has no match). LinkedIn (Zaheen's profile) added to Social profiles,
pending. Still open: the Services editor (business.google.com services, 30+
legacy marketing items) froze the Chrome renderer on scroll/open, so it was not
trimmed; hours still say Open 24 hours Mon-Sat and need Zaheen's real hours.
Note: a plain "Patchbay" Google search is dominated by the music patchbay
results, so brand queries should carry "Zaheen Zuberi" or "Islamabad".

## 58. Page speed pass (2026-12-14)

Measured with Lighthouse (mobile, simulated throttling) because the public
PageSpeed API was out of quota. Baseline on production: home 65, dentists 73,
voice agents service 83, Voicely case study 82. After: home 80 to 89, the rest
85 to 94; 16 page templates sampled, 82 to 95. Total bytes per page fell from
about 600 KiB to about 390 KiB. Full contract suite against production: 104
pass, 0 fail.

What was wrong, in order of cost:
- The whole animation library (framer/motion, ~42 KiB gzip) loaded and ran on
  every page. Now every component uses `m.*` under `MotionProvider`
  (`LazyMotion`, `strict`), and the features load in a separate chunk after
  first paint. Do not import `motion` from `motion/react` in a component, only
  `m`; strict mode will throw.
- `Reveal` rendered every block hidden from the server, so the hero copy (the
  LCP on most landing pages) waited for JavaScript. It now renders visible from
  the server, and below-the-fold blocks are hidden and animated in by writing
  styles straight onto the element. Do NOT put this back on React state: a
  state update per block re-rendered 100+ blocks right after hydration and cost
  about a second of blocking time.
- The brand intro was a full-screen overlay on every landing page for ~2.3 s
  and left Lighthouse nothing to measure. It is now CSS only and plays on the
  home page only; landing anywhere still marks the session as started, so it
  does not play later. `THEME_INIT_SCRIPT` adds `intro-seen` to <html> for a
  session that already saw it.
- `blur-3xl` / `blur-[90px]` on the section and hero glows, and a permanent
  `filter: blur(0px)` on every revealed block, were removed. The radial
  gradients already fade out.
- FAQ items no longer use the animation library (CSS transitions instead).

Not changed, worth knowing: the Three.js wireframe background only loads on
desktop and is not the cost on mobile. Local simulated LCP is not comparable to
production (localhost observed paint is 355 to 650 ms but simulates 3+ s), so
judge LCP on the live site. `next build` here logs "could not load reviews
... Aborted()" from PGlite during static generation; that is the local
database, not the code.


SEO pass 2026-12-17 (section 59): see seo-audit/. Homepage is ISR 5 min (admin routes revalidate). IndexNow ping sent for the homepage and four niche pages (HTTP 200). Rich Results Test: service page valid, homepage valid on retest after one transient invalid run. GBP hours decided 24/7 (Sunday still says Closed until the zaheenzuberi2 account is signed in on Chrome). Bing Webmaster reported done by Zaheen.

GBP update 2026-12-17: hours saved as 24/7 including Sunday (pending review); all 7 categories live. Services list trim still open (editor does not scroll under automation). Use Chrome 'Browser 1' (the user's own Chrome, signed in as zaheenzuberi2); Browser 2 is a different profile.
