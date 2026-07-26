// ─────────────────────────────────────────────────────────────
// Stack & Signal — single source of truth.
// JSX never hardcodes copy, prices, links, or image paths.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Stack & Signal",
  legalName: "Stack & Signal LLC",
  domain: "stackandsignal.agency",
  // www is the host that serves 200; apex 308-redirects here. Canonical,
  // sitemap, og:url, and schema @id all derive from this — keep it www so
  // the declared canonical never points at a redirect.
  url: "https://www.stackandsignal.agency",
  email: "nick@stackandsignal.agency",
  tagline: "Build the stack. Send the signal.",
  title: "Stack & Signal — Websites That Win You Customers",
  description:
    "Custom websites for small businesses — live in 10 business days, fixed pricing from $1,200, built by the person you actually talk to. See real builds, then send your brief.",
  founder: "Nick Hoats",
  // TODO: add LinkedIn / X once the accounts exist, then restore the
  // footer social icons + schema.ts sameAs.
} as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Why Us", href: "/#compare" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const HERO = {
  eyebrow: "Web design & build studio",
  // Buyer-first headline from the brand headline bank — not the brand riddle
  h1Top: "Your website should be",
  h1Accent: "your best salesperson.",
  sub: "We build affordable custom websites for small businesses nationwide that turn visitors into customers — live in 10 business days, at a fixed price, built by the person you actually talk to.",
  ctaPrimary: { label: "Get a fixed quote", href: "#contact" },
  ctaSecondary: { label: "See the work", href: "#work" },
  trust: [
    { icon: "Clock", label: "Live in 10 business days" },
    { icon: "Lock", label: "Fixed price — no hourly billing" },
    { icon: "UserCheck", label: "Direct access to the builder" },
    { icon: "FileText", label: "No discovery call required" },
  ],
} as const;

export const STATS = [
  { figure: "10", unit: "days", label: "Average build time, brief to live" },
  { figure: "$1.2K", unit: "starting", label: "Fixed-price builds, quoted up front" },
  { figure: "100%", unit: "direct", label: "You talk to the person who builds it" },
  { figure: "0", unit: "middlemen", label: "No account managers. No handoffs." },
] as const;

// Real, live, deployed builds. Screenshots captured from production URLs.
export const WORK = [
  {
    slug: "nags-head-shop",
    name: "The Nags Head Shop",
    industry: "Retail + Espresso Bar · Duck, NC",
    summary:
      "Coastal-editorial site for the beach's oldest espresso bar — full online shop with Stripe checkout, persistent cart, and a visit-us funnel for foot traffic.",
    outcome: "E-commerce + foot traffic",
    url: "https://nags-head-shop.vercel.app",
    image: "/work/nags-head-shop.png",
    tags: ["E-commerce", "Stripe", "Next.js"],
    featured: true,
  },
  {
    slug: "wisecarver-lawnscapes",
    name: "Wisecarver Lawnscapes",
    industry: "Landscaping · Outer Banks, NC",
    summary:
      "Editorial landing page built to convert estimate requests on mobile — click-to-call nav, numbered service ladder, lead form.",
    outcome: "Lead capture",
    url: "https://wisecarver-lawnscapes.vercel.app",
    image: "/work/wisecarver-lawnscapes.png",
    tags: ["Lead gen", "Local SEO", "Next.js"],
    featured: false,
  },
  {
    slug: "ritchie-pools-and-spas",
    name: "Ritchie Pools & Spas",
    industry: "Pools & Spas · Kill Devil Hills, NC",
    summary:
      "Luxury coastal redesign — multi-page site with quote requests, gallery, and service pages that finally match the quality of the work.",
    outcome: "Redesign + quote funnel",
    url: "https://ritchie-pools-and-spas.vercel.app",
    image: "/work/ritchie-pools-and-spas.png",
    tags: ["Redesign", "Multi-page", "Gallery"],
    featured: false,
  },
  {
    slug: "summit-lawn-construction",
    name: "Summit Lawn Construction",
    industry: "Hardscape Contractor · Allentown, PA",
    summary:
      "Rugged heritage build for a hardscape contractor — estimate funnel, service grid, and trust signals front and center.",
    outcome: "Estimate funnel",
    url: "https://summit-lawn-bedrock.vercel.app",
    image: "/work/summit-lawn-construction.png",
    tags: ["Lead gen", "Trust signals", "Next.js"],
    featured: false,
  },
  {
    slug: "ams-law",
    name: "Allen McDonald Swartz LLP",
    industry: "Corporate Law Firm · Toronto, ON",
    summary:
      "Boutique corporate law firm — an editorial, heritage-grade build with practice-area ladder, partner gallery, and award credentials. Proof we handle premium professional brands, not just trades.",
    outcome: "Authority + lead capture",
    url: "https://amsbizlaw.vercel.app",
    image: "/work/ams-law.png",
    tags: ["Professional Services", "Editorial", "Next.js"],
    featured: false,
  },
] as const;

export const COMPARE = {
  eyebrow: "// Why owners pick us",
  title: "The agency math never made sense.",
  sub: "Traditional agencies are built to bill. We're built to ship. Here's the difference, line by line.",
  rows: [
    { dim: "Timeline", them: "2–4 months, if nothing slips", us: "Live in 10 business days" },
    { dim: "Price", them: "$8K–$25K, quoted hourly", us: "Fixed quote from $1,200 — before we start" },
    { dim: "Who you talk to", them: "Account manager → PM → maybe a dev", us: "The person building your site. That's it." },
    { dim: "Getting started", them: "Discovery calls, decks, proposals", us: "Send a brief. Fixed quote within 24 hours." },
    { dim: "Scope", them: "Change orders and hourly overruns", us: "Fixed scope in writing. No surprises." },
    { dim: "After launch", them: "Maintenance retainer required", us: "30–60 days of direct support, included" },
  ],
  them: "Traditional agency",
  us: "Stack & Signal",
} as const;

export const PROCESS = {
  eyebrow: "// How it works",
  title: "No guesswork. No surprises.",
  sub: "Three steps. Fixed pricing. You know exactly what you're getting and when.",
  steps: [
    {
      num: "01",
      phase: "Day 1",
      title: "Scope.",
      desc: "Send a brief. We audit your current digital presence, define exact deliverables, and give you a fixed price and timeline. No hourly surprises. No scope creep.",
    },
    {
      num: "02",
      phase: "Days 2–9",
      title: "Build.",
      desc: "We execute with a modern, battle-tested stack. You get milestone check-ins, not radio silence. Every build is mobile-first, performance-optimized, and ready to rank.",
    },
    {
      num: "03",
      phase: "Day 10",
      title: "Signal.",
      desc: "Launch day. Your site goes live, leads start moving, and you have 30 days of direct post-launch support. You talk to the builder — not an account manager.",
    },
  ],
} as const;

// Founder note — names the human (E-E-A-T trust + entity anchor) and reads
// as a self-contained citable passage for AI search. First person, on-brand.
export const FOUNDER_NOTE = {
  name: "Nick Hoats",
  role: "Founder",
  lead: "I'm Nick Hoats.",
  body: "I build every Stack & Signal site myself, from the Outer Banks — no team, no handoffs, no account managers. When you send a brief, I'm the one who reads it, scopes it, and replies. You work directly with the person writing your code, start to finish.",
} as const;

export const PRICING = {
  eyebrow: "// Investment",
  title: "Fixed pricing. Zero surprises.",
  sub: "Affordable, professional agency results at 40–60% below what a traditional agency charges. Every quote is fixed-cost — no hourly billing, no scope ambiguity.",
  footnote: "All builds: 50% deposit on kick-off · 50% on delivery · Fixed scope · No hidden fees",
  tiers: [
    {
      tier: "Starter",
      name: "Web Build",
      price: "$1,200",
      note: "starting from · up to $2,200",
      features: [
        "Up to 8 pages, fully responsive",
        "Mobile-first, performance optimized",
        "Contact form + basic integrations",
        "On-page SEO foundations",
        "10-business-day delivery",
        "30 days post-launch support",
      ],
      featured: false,
    },
    {
      tier: "Business",
      name: "Custom Build",
      price: "$2,500",
      note: "starting from · up to $5,000",
      features: [
        "Custom design system + brand identity",
        "CMS integration (Sanity, Contentful, or custom)",
        "Advanced animations + interactions",
        "Third-party API integrations",
        "2 rounds of revisions included",
        "SEO setup + analytics",
        "30 days post-launch support",
      ],
      featured: true,
      badge: "Most popular",
    },
    {
      tier: "Enterprise",
      name: "Web App / SaaS",
      price: "$4,500",
      note: "starting from · up to $12,000",
      features: [
        "Full-stack application architecture",
        "User auth, roles + permissions",
        "Custom database + API layer",
        "Admin dashboard + reporting",
        "Payment processing (Stripe)",
        "Deployment + CI/CD pipeline",
        "60 days post-launch support",
      ],
      featured: false,
    },
  ],
} as const;

export const FAQ = {
  eyebrow: "// Straight answers",
  title: "Questions owners actually ask.",
  items: [
    {
      q: "How can you be this much cheaper than other agencies?",
      a: "No office, no account managers, no sales team — and a modern AI-assisted build process that cuts traditional build time by 60–70%. You're paying for the build, not the overhead. The quality bar is the work itself: every site in our portfolio is live, click through them.",
    },
    {
      q: "Is 10 business days real?",
      a: "Yes — for standard web builds, measured from kickoff (brief approved, deposit paid, content in hand) to live. Larger custom builds and web apps get their own timeline in the fixed quote, and that date is in writing.",
    },
    {
      q: "Do I own the website?",
      a: "Completely. Code, domain, content, accounts — all in your name from day one. No proprietary platform, no hostage fees, no lock-in. If you ever leave, you take everything with you.",
    },
    {
      q: "What do you need from me to start?",
      a: "A brief — what you do, who you serve, what success looks like — plus your logo and any photos you have. Real photos of your work beat stock every time, even phone shots. We handle everything else.",
    },
    {
      q: "What happens after launch?",
      a: "Every build includes 30–60 days of direct post-launch support — fixes, tweaks, and questions answered by the person who built it. After that, you can manage it yourself or keep us on call. No forced maintenance retainer.",
    },
    {
      q: "Will my site show up on Google?",
      a: "Every build ships with on-page SEO foundations: semantic structure, local-business schema, fast load times, mobile-first layout, and metadata done right. SEO is a long game, but your site starts it on the right foot instead of needing a rescue later.",
    },
    {
      q: "Do you only work with local businesses?",
      a: "No — we work with small businesses nationwide. The whole process is remote: the brief, milestone check-ins, and launch all happen online, so where you're based doesn't matter. Much of our portfolio is Outer Banks, NC because that's home, but the work is fully remote and the pricing is the same anywhere.",
    },
  ],
} as const;

export const CONTACT = {
  eyebrow: "// Send the brief",
  titleTop: "Tell us what you're building.",
  titleAccent: "Get a fixed quote in 24 hours.",
  sub: "No discovery calls. No sales pressure. Send your brief and you'll get a clear scope and a fixed price within one business day — from the person who'd build it.",
  meta: [
    {
      icon: "Clock",
      title: "24-hour response",
      desc: "Every brief gets a reply within one business day.",
    },
    {
      icon: "UserCheck",
      title: "Direct founder access",
      desc: "You talk to the builder — not a junior PM.",
    },
    {
      icon: "ShieldCheck",
      title: "Fixed quote, in writing",
      desc: "Scope, price, and timeline before any money moves.",
    },
  ],
  services: [
    { value: "new-site", label: "New website" },
    { value: "redesign", label: "Redesign my current site" },
    { value: "ecommerce", label: "Online store / e-commerce" },
    { value: "app", label: "Web app / SaaS" },
    { value: "other", label: "Something else" },
  ],
} as const;
