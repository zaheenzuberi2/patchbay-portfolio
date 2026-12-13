// Each shipped project gets its own indexable page, same reasoning as
// services.ts: a single "Projects" list competes for nothing in particular,
// while a real case study per project can rank for its own name and for the
// problem it solves, and gives an AI answer engine actual paragraphs to cite
// instead of a one-line blurb. Copy here is claim-free like services.ts: no
// invented client counts, revenue, or results. Where a number is used (31
// languages, 5.0 rating, 3-day trial) it is a real, currently-live fact,
// checked against the product itself, not estimated.

export type CaseStudy = {
  slug: string;
  sessionId: string;
  name: string;
  kind: "Own product" | "Client";
  status: "LIVE" | "ONGOING";
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Omitted for a client with no public site to link (e.g. a phone-only
   *  voice-agent deployment) rather than a made-up or placeholder URL. */
  liveUrl?: string;
  liveLabel?: string;
  intro: string;
  problem: string;
  approach: { title: string; body: string }[];
  outcome: string[];
  stack: string[];
  goodFor: string;
  /** Service slugs this build is real proof for, same convention as
   *  faq-categories.ts's relatedServices: a visitor who just read how a
   *  case study was built is one click from the service page that sells it,
   *  and the link tells a crawler what the case study is evidence of. */
  relatedServices: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tryvoicely",
    sessionId: "0001",
    name: "Voicely",
    kind: "Own product",
    status: "LIVE",
    h1: "A voice platform that started as text to speech for Urdu and Hindi and now covers cloning, transcription, AI receptionists and AI calling agents",
    metaTitle: "Voicely Case Study | Free AI Text to Speech for Urdu & Hindi, Voice Cloning & AI Calling Agents",
    metaDescription:
      "How Voicely (tryvoicely.com) grew from a free Urdu and Hindi text-to-speech tool into a voice platform with an API, voice cloning, speech to text, an AI receptionist and AI calling agents, built end to end by Zaheen Zuberi.",
    keywords: [
      "Voicely case study",
      "Urdu text to speech tool",
      "Hindi AI voice generator",
      "AI product built in Pakistan",
      "Zaheen Zuberi projects",
      "Chirp3-HD text to speech",
      "free TTS for creators",
      "text to speech API",
      "AI voice cloning",
      "speech to text transcription",
      "AI receptionist for website and phone",
      "AI calling agent",
      "AI phone agent SIP",
      "voice AI platform",
    ],
    liveUrl: "https://tryvoicely.com",
    liveLabel: "tryvoicely.com",
    intro:
      "Most text-to-speech tools treat Urdu and Hindi as an English feature bolted on afterward: wrong script, flattened intonation, or missing entirely. Voicely was built the other way around, with South Asian languages as the actual target. It has since grown past the original tool into a small voice platform: a studio, an API, voice cloning, transcription, an AI receptionist and AI calling agents.",
    problem:
      "South Asian creators publishing daily voiceovers, reels, and narration had two bad options: pay for an enterprise TTS API with no Urdu Nastaliq or Hindi Devanagari support worth using, or record everything themselves. Nothing free and fast existed that handled Urdu and Hindi properly, so most creators either skipped voiceover entirely or shipped audio that sounded obviously foreign to the language. Once creators had the voice, they kept asking for the next step: their own voice, transcripts of their recordings, and a way for the same voice to answer and place a business's calls.",
    approach: [
      {
        title: "Started on neural voices, not a generic API wrapper",
        body: "Voicely began on Google Cloud's Chirp3-HD neural voices through Vertex AI, chosen because they render Urdu in proper Nastaliq shaping and Hindi in Devanagari correctly, rather than transliterating into a Latin-script approximation the way older TTS engines do. Language options now vary by model, and the site states 130+ languages across the studio and the API.",
      },
      {
        title: "A studio for the creator workflow",
        body: "Voicely Studio is the paste, generate, export loop for turning a script into a voiceover, with MP3 output that drops straight into CapCut, Premiere, or DaVinci Resolve. It is free to try, with free credits on sign-in, so a creator can hear the result before paying anything.",
      },
      {
        title: "Beyond text to speech",
        body: "The platform now also offers voice cloning with spoken consent and verification, speech to speech conversion into a saved voice, and speech to text that turns an uploaded or recorded file into a TXT transcript. The consent step is deliberate: a clone is only made from the user's own voice.",
      },
      {
        title: "A developer API and an AI receptionist",
        body: "A self-serve text-to-speech API offers buffered HTTP, streaming and WebSocket, with API keys and spending controls. On top of it sits an AI receptionist that answers on a business's website and on its own phone line, plus a connector for n8n and an Android app that shares credits with the web studio.",
      },
      {
        title: "AI calling agents on the web and on a phone line",
        body: "A web calling agent lets visitors talk to a trained agent from a browser on a verified website. A SIP and phone option connects an agent to a business's own SIP trunk or PBX, with a daily spending limit, call history and signed webhooks. Voicely does not sell phone numbers: the business brings its own line.",
      },
      {
        title: "Pay as you go, not a subscription",
        body: "Credits are bought in one-time packs that do not expire, with shorter 30-day passes as a cheaper option. International customers pay by card and Pakistani customers by local transfer. The aim is the same as the first version: a creator should never need a subscription just to voice one script.",
      },
    ],
    outcome: [
      "A live voice platform at tryvoicely.com: studio, text-to-speech API, voice cloning, speech to text and an AI receptionist",
      "130+ languages stated across the studio and API, with Urdu (Nastaliq) and Hindi (Devanagari & Hinglish) as the founding focus rather than an add-on",
      "Voice cloning and speech to speech conversion built around the user's own voice and spoken consent",
      "An AI receptionist that answers on a business's website and its own phone line, with English, Hindi and Urdu greetings",
      "AI calling agents: a browser-based web calling agent, and a SIP option that connects an agent to a business's own phone line or PBX",
      "An n8n integration and an Android app on the same credits as the web studio",
      "Real, unedited user reviews visible on the live site from creators who have actually used it",
      "Running in production at tryvoicely.com under Voicely Studio, Islamabad",
    ],
    stack: ["Next.js", "Voice AI", "Text to Speech API", "Voice Cloning", "Speech to Text", "Calling Agents", "TypeScript"],
    goodFor:
      "Creators, editors, and small studios who need a fast Urdu, Hindi, or English voiceover, and businesses that want a cloned or custom voice, transcripts, an AI receptionist on their website and phone line, or an AI calling agent connected to their own phone system.",
    relatedServices: ["ai-voice-agents", "web-development"],
  },
  {
    slug: "pakengine",
    sessionId: "0006",
    name: "PakEngine Rent Ledger",
    kind: "Own product",
    status: "LIVE",
    h1: "Rent-a-car software that replaces the paper register, built to run with no server at all",
    metaTitle: "PakEngine Case Study | Rent-a-Car Software for Pakistan",
    metaDescription:
      "How PakEngine Rent Ledger (pakengine.com) replaced the paper register for Pakistani rent-a-car showrooms with an offline-first PWA, built end to end by Zaheen Zuberi.",
    keywords: [
      "PakEngine case study",
      "rent a car software Pakistan",
      "car rental showroom software",
      "offline first PWA case study",
      "Zaheen Zuberi projects",
      "rental fleet management app",
    ],
    liveUrl: "https://pakengine.com",
    liveLabel: "pakengine.com",
    intro:
      "Most rent-a-car showrooms in Pakistan still run on a physical register: a notebook for who has which car, a phone photo for pre-existing damage, and a memory for who owes what. PakEngine replaces that notebook with a dashboard that works from any phone at the gate.",
    problem:
      "A paper register has no search, no backup, and no proof. When a car comes back scratched, it is the showroom's word against the renter's, because nothing recorded the vehicle's condition at hand-over. Cloud-based fleet software exists, but it assumes reliable internet at the counter and a subscription cost that does not fit a single-location showroom's margins.",
    approach: [
      {
        title: "Offline-first by design, not as a fallback",
        body: "PakEngine keeps the entire fleet list, rental history, and cash log in the browser's own local storage. After the first load it needs no connection at all, which matters at a gate in a part of the city where signal is not guaranteed.",
      },
      {
        title: "A damage record that actually holds up",
        body: "A nine-panel vehicle diagram lets the operator tap every existing scratch or dent before handing over the keys, one thumb, a few seconds. The same diagram reappears at return for a direct side-by-side comparison, so a dispute has an actual record behind it instead of two conflicting memories.",
      },
      {
        title: "The paperwork writes itself",
        body: "A dispatch slip with the vehicle, plate, rate, dates, and agreed damage notes goes to the renter over WhatsApp in under ten seconds. Return generates a matching receipt with the overtime and total already calculated, so the counter staff never do the arithmetic by hand.",
      },
      {
        title: "A licensing model that matches a client-only app",
        body: "Because there is no server to gate access, activation keys are signed per-showroom with ECDSA and verified offline in the browser on every app open, so a bypassed key is caught and wiped the next time the app runs, without needing a license server to check in with.",
      },
    ],
    outcome: [
      "Full offline-first PWA, installable on Android, iPhone, and desktop, with no cloud database",
      "Nine-panel damage map locked to each rental and re-shown at return for a side-by-side compare",
      "WhatsApp dispatch slips and return receipts generated automatically, with overtime calculated for the counter",
      "One-file backup and restore, so a showroom can move a whole fleet history between a phone and a counter PC",
      "Live at pakengine.com with a 3-day free trial, then Rs 4,000/month or Rs 40,000/year by bank transfer",
    ],
    stack: ["JavaScript", "Tailwind", "Service Worker / PWA", "Web Crypto"],
    goodFor:
      "Single-location and small multi-location rent-a-car showrooms in Pakistan replacing a paper register or a spreadsheet, without needing reliable internet at the counter.",
    relatedServices: ["software-development", "web-development", "business-automation"],
  },
  {
    slug: "ad-real-estate",
    sessionId: "0005",
    name: "AD Real Estate",
    kind: "Client",
    status: "LIVE",
    h1: "A DHA Islamabad property advisory's rebuild, from a static prototype to a real CMS-backed site",
    metaTitle: "AD Real Estate Case Study | Real Estate Website Rebuild, Islamabad",
    metaDescription:
      "How AD Real Estate (adrealestate.pk), a DHA Islamabad property advisory, went from a non-functional HTML prototype to a full Next.js and Sanity CMS website, built end to end by Zaheen Zuberi.",
    keywords: [
      "AD Real Estate case study",
      "real estate website Islamabad",
      "DHA Islamabad property website",
      "Next.js real estate website build",
      "Zaheen Zuberi client work",
      "Sanity CMS real estate site",
    ],
    liveUrl: "https://adrealestate.pk",
    liveLabel: "adrealestate.pk",
    intro:
      "AD Real Estate & Builders, a registered DHA consultancy in Islamabad, came in with a visually polished prototype that could not actually do anything: no working contact form, no CMS, no SEO. The rebuild kept the look the client had already approved and replaced everything underneath it.",
    problem:
      "The prototype was a single HTML file with browser-transpiled JSX loaded from a CDN, a contact form that flipped a local variable and sent nothing anywhere, a scripted fake live chat, and no meta tags or structured data at all. It looked like a real estate site and functioned like a slideshow: nothing submitted reached the agency, and nothing on the page was indexable by Google.",
    approach: [
      {
        title: "Kept the approved design, replaced the engineering",
        body: "The visual direction the client had already signed off on stayed untouched. What changed was everything underneath it: a real Next.js application in place of CDN-transpiled JSX, and real server-side handling in place of client-only state.",
      },
      {
        title: "Sanity CMS from day one",
        body: "Rather than a static content file, listings live in Sanity, with the Studio doubling as the client's own admin panel so new plots and villas go up without a developer touching code. Leads land in that same admin surface, not only an inbox that can get missed.",
      },
      {
        title: "No fields the client had not actually confirmed",
        body: "Several listing fields (final price, exact plot size on unconfirmed units) stayed marked as unverified in the codebase until the client supplied them, rather than filling gaps with plausible-looking placeholder numbers on a live commercial site.",
      },
      {
        title: "Caught in production, not just in dev",
        body: "Two real bugs only surfaced against an actual Vercel production build: a Sanity Studio SSR crash from trying to server-render a client-only SPA, and a hand-rolled in-memory cache that would have quietly served stale listings for the life of the server process, breaking the entire point of a CMS. Both were fixed before launch.",
      },
    ],
    outcome: [
      "Full migration off a non-functional static prototype onto Next.js with Sanity CMS",
      "A working contact form and lead pipeline that actually reaches the agency, replacing one that sent nowhere",
      "Listings editable by the client's own team through Sanity Studio, no developer required for a new plot or villa",
      "Real SEO foundation: meta tags, structured data, and an indexable site where none existed before",
      "Live at adrealestate.pk, covering DHA Phase 5 & 6 and Bahria Town listings for the Islamabad market",
    ],
    stack: ["Next.js", "Sanity CMS", "TypeScript", "Vercel"],
    goodFor:
      "A property agency or advisory that needs listings, leads, and content to work as a real system instead of a static brochure page.",
    relatedServices: ["web-development", "software-development"],
  },
  {
    slug: "lex-justitia",
    sessionId: "0002",
    name: "Lex Justitia",
    kind: "Client",
    status: "LIVE",
    h1: "An Islamabad law practice's website, built multilingual and bookable from day one",
    metaTitle: "Lex Justitia: Law Firm Website, Islamabad",
    metaDescription:
      "Full-stack website for Lex Justitia, an Islamabad law practice: multilingual intake and secure consultation booking, built end to end by Zaheen Zuberi.",
    keywords: [
      "Lex Justitia case study",
      "law firm website developer Islamabad",
      "legal website development Pakistan",
      "law firm web design Pakistan",
      "multilingual law firm website",
      "Zaheen Zuberi client work",
      "consultation booking website",
    ],
    liveUrl: "https://lexjustitia.pk",
    liveLabel: "lexjustitia.pk",
    intro:
      "A law practice's website is often the first contact a prospective client has with the firm, sometimes before they have decided whether to call at all. For an Islamabad practice covering eight areas of law, that first page had to work in more than one language and let someone book a consultation without picking up the phone.",
    problem:
      "Legal sites commonly ship as a single-language brochure: a services list, a phone number, and a contact form that emails a partner who may not see it for days. That loses two kinds of client: the one who is more comfortable reading in Urdu or Roman Urdu than English, and the one who would book a consultation right now if the option existed, but calls a competitor instead of waiting on a callback.",
    approach: [
      {
        title: "Eight practice areas, not one shared services page",
        body: "Each of the firm's practice areas gets its own page, so a search or a click lands on the exact area someone needs rather than a paragraph shared across all eight.",
      },
      {
        title: "Multilingual intake by design",
        body: "Intake runs in Urdu, Roman Urdu, and English, matching how clients in Islamabad actually write, instead of assuming English is the only option and losing the people who would rather explain their case in their own language.",
      },
      {
        title: "Consultation booking, not just a contact form",
        body: "A prospective client books a consultation directly and securely, so the firm gets a scheduled meeting on the calendar instead of an email waiting to be read.",
      },
      {
        title: "Full-stack, frontend to backend",
        body: "Built end to end rather than assembled from a template and a form plugin, so the booking flow, intake handling, and page structure are one coherent system instead of three tools stitched together.",
      },
    ],
    outcome: [
      "Eight dedicated practice-area pages instead of one shared services list",
      "Intake available in Urdu, Roman Urdu, and English",
      "Secure online consultation booking, no phone call required to get on the calendar",
      "Full-stack build: frontend, backend, and booking flow, one system",
      "Live at lexjustitia.pk",
    ],
    stack: ["Next.js", "Full-Stack", "Legal"],
    goodFor:
      "Law firms and legal practices that need real client intake and booking, not just a page listing what they do.",
    relatedServices: ["web-development"],
  },
  {
    slug: "ab-juris",
    sessionId: "0009",
    name: "AB Juris",
    kind: "Client",
    status: "LIVE",
    h1: "A full-service Islamabad law firm's site, with real case-record stats and consultation scheduling",
    metaTitle: "AB Juris: Law Firm Website, Islamabad",
    metaDescription:
      "Full-stack website for AB Juris, an Islamabad law firm: eight practice areas, case-record stats, and consultation scheduling, built by Zaheen Zuberi.",
    keywords: [
      "AB Juris case study",
      "law firm website developer Islamabad",
      "legal website development Pakistan",
      "law firm web design Pakistan",
      "full-service law firm website",
      "Zaheen Zuberi client work",
      "consultation scheduling website",
    ],
    liveUrl: "https://abjuris.pk",
    liveLabel: "abjuris.pk",
    intro:
      "AB Juris is a full-service Islamabad law firm covering eight practice areas. The site had to carry that breadth clearly, back it with real numbers instead of vague claims of experience, and let a prospective client schedule a consultation without a phone call.",
    problem:
      "A firm covering eight practice areas has an organisation problem before it has a design problem: cram everything onto one page and nothing stands out, or split it out properly and give visitors and search engines eight specific, findable answers instead of one crowded one. Most firm sites also assert experience in prose rather than showing it, which reads as marketing copy rather than evidence.",
    approach: [
      {
        title: "Eight practice areas, structured properly",
        body: "Each area of law gets its own page rather than a shared paragraph, so both a visitor and a search engine can land on the specific area they actually need.",
      },
      {
        title: "Case-record stats instead of prose claims",
        body: "Real case-record figures are shown directly rather than described in adjectives, giving a prospective client something concrete to judge the firm by.",
      },
      {
        title: "Consultation scheduling built in",
        body: "A prospective client schedules a consultation directly through the site, so the firm captures the appointment instead of losing the moment someone decided to reach out.",
      },
      {
        title: "Full-stack, end to end",
        body: "Built the whole way down rather than templated, so the scheduling flow and the practice-area structure are one system, not plugins stitched together.",
      },
    ],
    outcome: [
      "Eight dedicated practice-area pages, structured for both visitors and search",
      "Real case-record stats shown directly rather than claimed in prose",
      "Consultation scheduling built into the site itself",
      "Full-stack build: frontend to backend, one system",
      "Live at abjuris.pk",
    ],
    stack: ["Full-Stack", "Web Design", "Legal"],
    goodFor:
      "Law firms and legal practices that need to show real breadth and real numbers, not just a page claiming both.",
    relatedServices: ["web-development"],
  },
  {
    slug: "mezmenu",
    sessionId: "0007",
    name: "MezMenu",
    kind: "Own product",
    status: "LIVE",
    h1: "QR menus that let an owner change a price from their phone instead of reprinting a menu",
    metaTitle: "MezMenu Case Study | QR Menu Software for Restaurants",
    metaDescription:
      "How MezMenu became QR-menu software for Pakistani restaurants, letting an owner edit prices from their phone while diners order straight to WhatsApp, built end to end by Zaheen Zuberi.",
    keywords: [
      "MezMenu case study",
      "QR menu software Pakistan",
      "restaurant menu app Pakistan",
      "WhatsApp ordering system",
      "Zaheen Zuberi projects",
      "QR code menu Pakistan",
    ],
    liveUrl: "https://mezmenu.vercel.app",
    liveLabel: "mezmenu.vercel.app",
    intro:
      "A printed menu is a fixed document in a business that changes daily: a dish sells out by 8pm, a price moves, a Ramadan deal needs to go up for a month and come back down. MezMenu replaces the printed sheet with one editor an owner runs from their own phone.",
    problem:
      "Reprinting a menu for every price change or seasonal deal costs money and takes days, so most restaurants just leave it stale instead. There is also no way to tell a diner mid-service that an item just sold out, short of a server walking to every table, and taking the order itself still means a server writing it down or a diner calling a number that may not be answered.",
    approach: [
      {
        title: "One editor, live everywhere at once",
        body: "The owner edits categories, items, prices, and a deal banner from a phone dashboard, and every table's QR code reflects the change immediately. No reprint, no waiting for a new sheet to come back from the printer.",
      },
      {
        title: "WhatsApp is the order button, not a plugin bolted on",
        body: "A diner's order goes straight to the restaurant's own WhatsApp number. No new app for the diner to install, and no POS integration required before a restaurant can start taking orders this way.",
      },
      {
        title: "A sold-out toggle that actually stops orders",
        body: "Marking an item sold out removes it from ordering in real time across every table's code at once, instead of a server needing to catch and explain it at the table.",
      },
      {
        title: "Per-table QR codes, not one generic code",
        body: "Each table gets its own code encoding the table number, so an order arriving on WhatsApp already says which table it came from, printable as a full sheet in one pass.",
      },
    ],
    outcome: [
      "Full menu editor: categories, items, price, sold-out, popular, and reorder, published from any phone",
      "Diner-facing menu with a cart and one-tap WhatsApp order handoff, no diner app required",
      "Per-table QR codes generated and printable as a full sheet",
      "A deal banner and sold-out toggle that update instantly across every table's code",
      "Live at mezmenu.vercel.app, PKR 3,999/month for text-menu ordering with per-table QR codes",
    ],
    stack: ["Next.js 16", "Supabase", "Postgres", "Tailwind v4"],
    goodFor:
      "Cafes, dhabas, and restaurants replacing a printed menu with something the owner can update themselves, without a developer or a reprint.",
    relatedServices: ["software-development", "web-development"],
  },
  {
    slug: "ours",
    sessionId: "0008",
    name: "Ours",
    kind: "Own product",
    status: "LIVE",
    h1: "A love-story website a couple builds themselves, gated by the database, not just the UI",
    metaTitle: "Ours Case Study | Website Builder for Couples",
    metaDescription:
      "How Ours became a website builder for couples: a shareable love-story timeline or wedding site, plus free relationship games, built end to end by Zaheen Zuberi.",
    keywords: [
      "Ours case study",
      "website for couples",
      "wedding website builder Pakistan",
      "relationship timeline website",
      "digital anniversary gift",
      "Zaheen Zuberi projects",
      "couple website generator",
    ],
    liveUrl: "https://couples-site-psi.vercel.app",
    liveLabel: "Ours",
    intro:
      "A couple's story usually lives scattered across a camera roll and old chat threads, with no single place to actually give it as something. Ours turns it into a permanent page a couple builds themselves and can gift as a link, not a PDF or a slideshow.",
    problem:
      "Generic website builders assume either a business audience or a full wedding-planning workload (guest lists, RSVPs, vendors) that most couples do not need for what is really a two-person gift. Nothing free and simple existed for just the story and the photos, sized to be built in minutes rather than an afternoon.",
    approach: [
      {
        title: "Two modes from one template engine",
        body: "Wedding mode adds an invitation, an event schedule, and RSVPs. Keepsake mode is just the love story and photographs, with no guest management at all. Same engine underneath, built for two different reasons someone opens the site.",
      },
      {
        title: "A paywall enforced by the database, not the UI",
        body: "A couple builds their entire site for free and can share a private preview link with anyone. The public address only resolves once the site is marked paid and published, and that check lives in Postgres row-level security, not application code, so guessing the address is not enough to see a page that has not been paid for.",
      },
      {
        title: "Free games with no signup, as the way in",
        body: "A bucket list, a \"how well do you know us\" quiz, and a \"who's more likely\" game are each free, need no account, and generate a shareable link from just a title, giving people a reason to try Ours before deciding to build a full site.",
      },
      {
        title: "Manual payment today, wired for a real gateway without a rebuild",
        body: "Payment is currently confirmed by hand after a bank, JazzCash, or Easypaisa transfer, flipped in an admin panel. A real payment gateway only needs to call that same server-side action from its webhook when it's added, not a different system.",
      },
    ],
    outcome: [
      "Two site modes, wedding and keepsake, from one template engine",
      "A public/private split enforced in the database itself: free preview link, paid public address",
      "Free bucket list, quiz, and couple-game tools with no signup required",
      "RSVP handling for wedding mode, where a guest can submit a reply but not read anyone else's",
      "Live at couples-site-psi.vercel.app: 15 signups in its first two days live, with 5 couples' websites published",
    ],
    stack: ["Next.js 16", "Supabase", "PostgreSQL", "Row-Level Security"],
    goodFor:
      "Couples who want a permanent, shareable page for their story, a full wedding site or a private keepsake gift, without hiring a designer or running guest management they don't need.",
    relatedServices: ["software-development", "web-development"],
  },
  {
    slug: "construction-lead-calling",
    sessionId: "0010",
    name: "A Construction & Real Estate Firm",
    kind: "Client",
    status: "LIVE",
    h1: "An outbound voice agent that calls a construction firm's own leads, qualifies them, and books the appointment",
    metaTitle:
      "Construction & Real Estate Lead-Calling Case Study | AI Voice Agent",
    metaDescription:
      "How an AI voice agent now calls inbound leads for a construction and real estate firm, qualifies them, and books the appointment directly, built end to end by Zaheen Zuberi.",
    keywords: [
      "AI voice agent case study",
      "outbound calling AI agent",
      "lead qualification voice agent",
      "construction company lead calling",
      "Zaheen Zuberi client work",
      "AI appointment booking agent",
    ],
    intro:
      "This client isn't named here at their own request, but the work is real and ongoing: a construction and real estate firm whose leads used to sit in a spreadsheet until someone had time to call them back.",
    problem:
      "Leads came in faster than they could be called. A lead that sits for a day before a human dials it is already colder, and a small team calling manually could not keep pace with volume without either hiring for it or letting leads go stale.",
    approach: [
      {
        title: "The agent calls out, it doesn't just answer",
        body: "Rather than only picking up inbound calls, the agent dials new leads directly as they come in, so the first contact happens while the lead is still warm instead of whenever a person gets to it.",
      },
      {
        title: "Qualifying questions before anything reaches a human",
        body: "The agent asks the same qualifying questions a team member would (budget, area, project type, timeline) and only escalates the leads that actually match what the business is looking for.",
      },
      {
        title: "Booking happens on the call, not after it",
        body: "A qualified lead gets an appointment booked directly during the call itself, landing on the calendar instead of becoming a callback note someone has to action later.",
      },
      {
        title: "Running alongside a separate mass-email channel",
        body: "The same client also runs monthly marketing sends to roughly 10,000 recipients as a parallel channel, handled separately from the voice agent, for broader outreach rather than one-to-one lead follow-up.",
      },
    ],
    outcome: [
      "Outbound calls placed to the firm's own leads, not just inbound answering",
      "Callers qualified by budget, area, project type, and timeline before escalation",
      "Appointments booked directly on the call",
      "A separate monthly marketing send to about 10,000 recipients running alongside it",
      "Live and in ongoing use; no public site to link to since this is a private phone-based deployment",
    ],
    stack: ["Voice AI", "Telephony", "CRM Integration"],
    goodFor:
      "Construction, real estate, and other lead-driven businesses where leads come in faster than a small team can call them back.",
    relatedServices: ["ai-voice-agents", "business-automation"],
  },
  {
    slug: "habro-estate",
    sessionId: "0011",
    name: "Habro Estate",
    kind: "Client",
    status: "LIVE",
    h1: "A DHA Islamabad plot dealer's website that keeps its own inventory up to date and answers visitors by voice",
    metaTitle: "Habro Estate Case Study | Real Estate Website & AI Voice Assistant, Islamabad",
    metaDescription:
      "How Habro Real Estate & Builders (habroestate.com), a DHA Islamabad plot dealer, got a fast Next.js website with live plot inventory, SEO-ready listing pages and an AI voice assistant in English and Urdu, built by Zaheen Zuberi.",
    keywords: [
      "Habro Estate case study",
      "real estate website with voice assistant",
      "DHA Islamabad plot dealer website",
      "real estate inventory sync website",
      "automatic property inventory update",
      "Urdu voice assistant for real estate",
      "AI voice assistant real estate website",
      "AI receptionist for property dealers",
      "real estate website design Islamabad",
      "property dealer website Pakistan",
      "DHA Islamabad plots website",
      "real estate lead capture voice agent",
      "Next.js real estate website",
      "SEO real estate website Pakistan",
      "Zaheen Zuberi client work",
    ],
    liveUrl: "https://habroestate.com",
    liveLabel: "habroestate.com",
    intro:
      "Habro Real Estate & Builders sells plots in DHA Islamabad. Their stock already lived in one master inventory file that the team keeps current. The website did not read it, so the site and the file drifted apart. The rebuild made that file the single source and added a voice assistant that answers from the same public data.",
    problem:
      "The old site ran on a website builder and showed the plot table as an embedded spreadsheet inside nested frames. Search engines could not read any of the inventory, and the team had no way to put a plot on the site except by hand. The client's one hard requirement was that adding, removing or marking a plot sold in their inventory should show up on the website without anyone touching the site.",
    approach: [
      {
        title: "The inventory stays where the team already keeps it",
        body: "The client's team keeps editing the inventory file they already use. A small private connector reads it and hands the site only an approved list of columns. The agent's name and the concluded price are never sent, so they cannot end up on a page by accident. The build fails on an unexpected column instead of publishing blanks.",
      },
      {
        title: "A static site that republishes itself",
        body: "The site is Next.js exported as plain HTML and hosted on Cloudflare Pages. A timer checks the inventory every 15 minutes and triggers a fresh build, so a change goes live without a developer. Because the inventory is in the page itself, search engines can read every listing, which the old embedded table never allowed.",
      },
      {
        title: "A voice assistant that only knows what the site knows",
        body: "A button on every page opens an assistant that takes a name and number, then talks to the visitor by voice in English, Urdu or Roman Urdu. It answers from the website's own public data and says so when it does not have a fact, offering the office number instead. Replies are fast because it uses a live voice model, with a standard voice as the fallback.",
      },
      {
        title: "An admin panel the client can run",
        body: "Leads from the assistant land in a password-protected admin page, along with the keys the assistant runs on and an on/off switch. Keys are stored encrypted and never shown in full, and repeated wrong passwords lock the address out for a while.",
      },
    ],
    outcome: [
      "Moved from a website builder to a Next.js site on Cloudflare Pages, with its own address pages for every phase, sector and plot size",
      "Plot inventory read from the client's own master file and republished on a 15-minute timer, with no developer step",
      "Sold prices and agent names kept off the public site by design",
      "A website voice assistant in English, Urdu and Roman Urdu that collects a lead and answers from public site data only",
      "A lead and key management panel at /admin for the client's team",
    ],
    stack: ["Next.js", "Voice AI", "Cloudflare Pages", "Automation", "TypeScript"],
    goodFor:
      "Property dealers and agencies whose stock lives in a spreadsheet or back-office file and who want the website to follow it automatically, with a voice assistant to catch visitors who would not fill in a form.",
    relatedServices: ["ai-voice-agents", "web-development", "business-automation"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
