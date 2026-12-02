import type { Category, EngagementModel, Faq, Figure, Service, Step, TitledText } from "../types";

// Every UI string and every piece of page copy in English. uk/dictionary.ts must match this shape.
// Facts only: never add metrics, clients or claims that are not in works.ts or the founder's resume.

const services: Service[] = [
  {
    name: "Custom website development",
    text: "Fast, accessible websites built with React, Next.js or Astro, designed to rank and convert from day one.",
    list: [
      "Corporate and marketing websites",
      "Multilingual sites with proper hreflang",
      "Pixel-perfect builds from Figma",
    ],
    tags: ["Next.js", "Astro", "React"],
    shot: "solodesk",
    cap: "SoloDesk",
  },
  {
    name: "Web application development",
    text: "SaaS products, dashboards, client portals and internal tools with a frontend architecture that scales.",
    list: ["SaaS and B2B web apps", "Dashboards and admin panels", "REST API integrations"],
    tags: ["React", "TypeScript", "Node.js"],
    shot: "ledgerpeek",
    cap: "LedgerPeek",
  },
  {
    name: "Mobile-first apps & PWA",
    text: "Responsive web apps that feel native on phones and can be installed to the home screen, without the cost of two native apps.",
    list: [
      "Progressive web apps",
      "Mobile-first UI and touch UX",
      "Offline-ready where it matters",
    ],
    tags: ["PWA", "Responsive", "React"],
    shot: "novasnap",
    cap: "NovaSnap",
  },
  {
    name: "E-commerce development",
    text: "Online stores and checkout flows with payments, subscriptions and customer accounts.",
    list: [
      "WooCommerce stores",
      "Stripe and WayForPay payments",
      "Subscriptions and role-based access",
    ],
    tags: ["WooCommerce", "Stripe", "Payments"],
    shot: "poldingroup",
    cap: "Polding Group",
  },
  {
    name: "CMS development",
    text: "Headless and classic CMS setups your team can edit without a developer: reusable blocks, clean content models.",
    list: [
      "Payload CMS (headless)",
      "Custom WordPress themes and Gutenberg blocks",
      "Wix to WordPress migrations",
    ],
    tags: ["Payload CMS", "WordPress", "ACF"],
    shot: "brillant",
    cap: "Brillant Dental",
  },
  {
    name: "Landing pages & marketing sites",
    text: "Landing and promo pages built for conversion, including iGaming and lead-generation campaigns.",
    list: [
      "A/B tests and conversion tracking",
      "CRM and analytics (Mautic, Plausible)",
      "Age gates and cookie consent",
    ],
    tags: ["Conversion", "A/B tests", "Tracking"],
    shot: "saunazeder",
    cap: "Sauna Zeder",
  },
  {
    name: "Speed optimization & technical SEO",
    text: "Core Web Vitals, PageSpeed 90+, structured data and content architecture for Google and AI assistants.",
    list: [
      "Core Web Vitals and Lighthouse audits",
      "Structured data and semantic markup",
      "AI and LLM search optimization",
    ],
    tags: ["Core Web Vitals", "SEO", "Schema.org"],
    shot: "nvatransportation",
    cap: "NVA Transportation",
  },
  {
    name: "Support, maintenance & bug fixing",
    text: "We take over existing websites and apps: fix what's broken, keep plugins and dependencies updated, and stop regressions.",
    list: [
      "Bug fixing for WordPress, React and Next.js",
      "Updates, backups and security",
      "Project takeover from other developers",
    ],
    tags: ["Maintenance", "Bug fixing", "Takeover"],
    shot: "venusmed",
    cap: "Venus Med Clinic",
  },
  {
    name: "AI integration",
    text: "OpenAI-powered features inside real products, such as intelligent document search and content processing.",
    list: [
      "Semantic search over documents",
      "Content processing and summaries",
      "Assistants inside your app",
    ],
    tags: ["OpenAI API", "Node.js"],
    cap: "Production feature",
  },
];

const faq: Faq[] = [
  {
    q: "How much does a website cost?",
    a: "It depends on scope. A landing page, a multilingual corporate site and a SaaS web app are very different jobs. After a short free call we send a written estimate with a fixed price for a defined scope, or a monthly price for ongoing support.",
  },
  {
    q: "How long does development take?",
    a: "Typical timelines: a landing page in 1–2 weeks, a corporate website in 3–6 weeks, a web application from 2–3 months. You get a timeline with milestones in the estimate, before work starts.",
  },
  {
    q: "Can you fix bugs or take over an existing website?",
    a: "Yes. We regularly take over WordPress, React and Next.js projects built by other developers: audit the code, fix what's broken, update dependencies and plugins, and improve speed without a full rebuild.",
  },
  {
    q: "Do you offer website support and maintenance?",
    a: "Yes. A monthly support plan covers bug fixing, security and plugin updates, backups, speed checks and small improvements, so your site keeps working while you run the business.",
  },
  {
    q: "Do you build mobile apps?",
    a: "We build mobile-first web apps and progressive web apps (PWA) that work like apps on phones and can be installed to the home screen. If your idea truly needs a native iOS or Android app, we'll tell you so honestly during the first call.",
  },
  {
    q: "Will my website rank on Google?",
    a: "Technical SEO is part of every build: fast Core Web Vitals, structured data, semantic markup, clean URLs and multilingual setup. Nobody can honestly guarantee positions, but we remove the technical reasons a site doesn't rank.",
  },
  {
    q: "Which technologies do you use?",
    a: "React, Next.js, Astro and TypeScript on the frontend; Node.js and REST APIs on the backend; Payload CMS, WordPress and WooCommerce for content and commerce; OpenAI API for AI features. We pick the stack for your goals, not the other way round.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes. We're happy to sign an NDA before you share details about your product or business.",
  },
  {
    q: "What time zone do you work in and how do we communicate?",
    a: "We work on Kyiv time (UTC+2, UTC+3 in summer), which covers the whole European working day and US East Coast mornings. Communication in English, Ukrainian, Russian or Polish, via email, Telegram, WhatsApp, Viber or video calls.",
  },
  {
    q: "Who will actually work on my project?",
    a: "A senior engineer leads your project from the estimate to launch, and the founder is involved in every engagement. You always have one direct contact who answers for the result.",
  },
  {
    q: "Do you give a warranty on your work?",
    a: "Yes. We stand behind every project we build and every project we take part in: if something we delivered stops working as agreed, we fix it under warranty. The terms are written into the agreement, and a support plan can extend the care after that.",
  },
];

/** `value: "count"` is replaced with the number of delivered sites from works.ts. */
const figures: Figure[] = [
  { title: "Experience", value: "5+", note: "years of professional web engineering" },
  {
    title: "Delivered",
    value: "count",
    note: "websites and web apps built or supported",
  },
  {
    title: "Scale",
    value: "3,000+",
    note: "monthly active users on a SaaS product whose frontend we lead",
  },
  { title: "Speed", value: "90+", note: "Lighthouse and PageSpeed scores we ship to" },
  {
    title: "Leads",
    value: "10+",
    note: "inbound leads a week driven in part by our SEO and AI-search work for a Swiss SaaS",
  },
  {
    title: "This page",
    value: "…",
    note: "Largest Contentful Paint, measured in your browser",
    live: true,
  },
];

const steps: Step[] = [
  {
    name: "Free call & audit",
    text: "A short call about your goals, or a quick audit of the site you already have. You leave with clear next steps either way.",
    list: [
      "Goals, users and constraints",
      "Audit of speed, SEO and bugs",
      "Honest advice on what to fix first",
    ],
  },
  {
    name: "Estimate & plan",
    text: "A written scope, timeline and price before any work starts.",
    list: [
      "Scope and milestones in writing",
      "Fixed price or monthly plan",
      "Risks named up front",
    ],
  },
  {
    name: "Design to code",
    text: "Figma designs become reusable, accessible components, pixel-perfect on every screen.",
    list: [
      "Responsive, pixel-perfect layouts",
      "Keyboard and screen-reader support",
      "Reusable blocks for future pages",
    ],
  },
  {
    name: "Build & integrations",
    text: "Features, payments, CRM and analytics, delivered in small steps you review.",
    list: ["APIs and third-party services", "Payments, CRM and analytics", "Regular demos"],
  },
  {
    name: "Speed, SEO & QA",
    text: "Every release is measured, tuned and tested before it goes live.",
    list: [
      "Lighthouse and Core Web Vitals 90+",
      "Structured data and semantic markup",
      "Cross-browser and device testing",
    ],
  },
  {
    name: "Launch & support",
    text: "A calm launch, then a support plan: fixes, updates and improvements.",
    list: [
      "Deployment and monitoring",
      "Documentation and handover",
      "Monthly support if you need it",
    ],
  },
];

const models: EngagementModel[] = [
  {
    badge: "Project",
    name: "Fixed-scope project",
    text: "A new website, landing page, store or web app with an agreed scope, timeline and price.",
    list: [
      "Written scope and estimate",
      "Milestones you review",
      "Launch, handover and docs",
      "Warranty on delivered work",
    ],
    cta: "Request an estimate",
  },
  {
    badge: "Popular",
    popular: true,
    name: "Support & maintenance",
    text: "A monthly plan for sites and apps that must keep working: fixes, updates, speed and small features.",
    list: [
      "Bug fixing and security updates",
      "Speed and Core Web Vitals checks",
      "Small improvements every month",
    ],
    cta: "Discuss a plan",
  },
  {
    badge: "Team extension",
    name: "Dedicated engineer",
    text: "A senior React and TypeScript engineer inside your team, in your tools and rituals, on a monthly basis.",
    list: [
      "Works in your repo and sprints",
      "Overlaps with European hours",
      "Scales up or down monthly",
    ],
    cta: "Talk about your team",
  },
];

/** The studio's approach: what a client can count on. Short and verifiable. */
const principles: TitledText[] = [
  {
    title: "One accountable team, start to finish",
    text: "The people who estimate your project are the people who build it. No sales layer, no handoffs that lose context.",
  },
  {
    title: "Speed and SEO are part of the job, not extras",
    text: "Every release ships with Lighthouse 90+, clean markup and structured data. You don't pay twice to fix them later.",
  },
  {
    title: "A written scope and an honest no",
    text: "Fixed price for a defined scope, milestones you review, and a clear answer when something isn't worth building.",
  },
  {
    title: "We stand behind our work",
    text: "Support plans, monitoring and a warranty on every project we build or take part in. Launch is where our responsibility starts, not where it ends.",
  },
];

const categories: Record<Category, string> = {
  saas: "SaaS",
  platform: "Platforms",
  ecommerce: "E-commerce",
  corporate: "Corporate",
  freelance: "Freelance",
  care: "Migrations & support",
};

export const en = {
  meta: {
    title: "OK Studio: Web & App Development Agency | React, Next.js, WordPress",
    description:
      "OK Studio is a web development agency for businesses in Europe and the US: custom websites, web applications, e-commerce, CMS, performance optimization, technical SEO, support and bug fixing. 5+ years of engineering, ongoing support and a warranty on our work.",
    ogTitle: "OK Studio: Web & App Development Agency",
    ogDescription:
      "Websites and web apps that load fast, rank and convert. Development, support and bug fixing from a studio that stands behind its work.",
    titleTemplate: "%s | OK Studio",
  },
  ui: {
    skip: "Skip to content",
    home: "Home",
    logoHome: "OK Studio, home",
    menu: "Menu",
    closeMenu: "Close menu",
    back: "Back",
    allIndustries: "All industries",
    mainNav: "Main",
    mobileNav: "Mobile",
    breadcrumbs: "Breadcrumbs",
    language: "Language",
    contactOptions: "Contact options",
    contactChoose: "Choose how to reach us",
    getQuote: "Get a quote",
    freeEstimate: "Get a free estimate",
    bookCall: "Book a call",
    seeCases: "See case studies",
    startProject: "Start a project",
    askQuestion: "Ask a question",
    visitSite: "Visit site",
    allProjects: "All projects",
    all: "All",
    learnMore: "Learn more",
    allServices: "All services",
    viewAll: "View all",
    onLinkedIn: "on LinkedIn",
    backToTop: "Back to top",
    notFoundTitle: "This page doesn't exist",
    notFoundText: "The link may be old or mistyped. The pages below are a good place to continue.",
    more: "Show {n} more ({rest} left)",
  },
  booking: {
    title: "Book a call with Oleh",
    text: "Pick a time that suits you. The confirmation comes to your email.",
    open: "Open in Google Calendar",
    close: "Close",
    loading: "Loading the calendar…",
    frameTitle: "Booking calendar",
  },
  nav: {
    services: "Services",
    industries: "Industries",
    work: "Work",
    process: "Process",
    about: "About",
    faq: "FAQ",
    blog: "Blog",
    contact: "Contact",
  },
  blog: {
    label: "Blog",
    title: "Notes on building fast, findable websites",
    lead: "Practical guides on development, speed, SEO, CMS and running a website, written from our day-to-day project work.",
    metaTitle: "Blog: web development, speed and SEO guides",
    all: "All articles",
    categories: {
      development: "Development",
      "performance-seo": "Speed & SEO",
      "cms-ecommerce": "CMS & e-commerce",
      business: "Planning & budget",
    },
    categoryTitle: "{category}: articles and guides",
    minRead: "{n} min read",
    toc: "On this page",
    writtenBy: "Written by",
    published: "Published",
    updated: "Updated",
    related: "Related articles",
    fromBlog: "From the blog",
    fromBlogTitle: "Guides from our practice",
    readMore: "Read the article",
    share: "Share",
    authorBio:
      "Founder of OK Studio. 5+ years building websites, web apps and e-commerce for clients in Switzerland, the USA and Europe; leads the frontend of a SaaS product.",
    ctaTitle: "Want us to apply this to your website?",
    servicesTitle: "Services mentioned in this article",
    feedTitle: "OK Studio blog",
  },
  mega: {
    servicesLabel: "What we do",
    industriesLabel: "Who we work with",
    featuredLabel: "Free audit",
    featuredTitle: "Is your site slow, broken or not selling?",
    featuredText:
      "Send the link. We reply with the three issues that cost you the most and how to fix them.",
    featuredCta: "Request an audit",
    industriesText:
      "Every industry here is backed by projects we have delivered. Pick yours to see them.",
  },
  channels: {
    tg: "Telegram",
    wa: "WhatsApp",
    vb: "Viber",
    ph: "Call",
    ml: "Email",
  },
  categories,
  hero: {
    label: "Web & app development agency",
    srTitle: "Web development agency: we build, fix and grow websites and web apps",
    lines: ["We build, fix", "and grow websites", "& web apps"],
    lead: "OK Studio is a web development studio with 5+ years of hands-on engineering for companies in Switzerland, the USA and Europe. We build, support and stand behind our work with a warranty. A new product, a slow site or a bug that costs you leads today: tell us, and we'll fix it.",
    stages: ["Design", "Build", "Launch"] as [string, string, string],
    trustLabel: "What you get",
    marqueeLabel: "Projects we have delivered",
  },
  trust: [
    { title: "Development", text: "Websites, web apps, e-commerce and CMS" },
    { title: "Speed & SEO", text: "Lighthouse 90+, technical SEO, AI search" },
    { title: "Support", text: "Bug fixing, updates, monitoring, migrations" },
    { title: "Warranty & support", text: "We stand behind every project we build or join" },
  ],
  services: {
    label: "Services",
    title: "Web development services",
    lead: "From a landing page to a SaaS platform, from a fresh build to rescuing an existing site. Every service includes performance and SEO by default.",
    items: services,
    codeComment: "// search documents by meaning, not keywords",
    codeQuery: "invoices from March over CHF 500",
  },
  why: {
    label: "Why OK Studio",
    title: "A studio built on seasoned engineering",
    paragraphs: [
      "OK Studio brings together more than five years of professional work on SaaS products, marketing websites, e-commerce and platforms for clients in Switzerland, the USA and Ukraine.",
      "You work with the people who plan the architecture, write the code and measure the result, with a direct line to the founder. After launch we stay: support, updates and a warranty on what we built or worked on.",
    ],
    figures,
  },
  founder: {
    label: "Approach",
    title: "We build your website the way we'd build our own business",
    quote:
      "Most projects don't fail on code. They fail between the sales call and the people doing the work, and after launch, when nobody answers. We built OK Studio to close both gaps: one accountable team from estimate to launch, and support that stays.",
    principles,
    photoAlt: "Oleh Kakhnych, founder and CEO of OK Studio",
    cta: "Book a free call",
  },
  reviews: {
    label: "Recommendations",
    title: "What people we've worked with say",
  },
  stack: {
    label: "Technologies",
    title: "Technology stack",
    tabsLabel: "Stack categories",
  },
  cases: {
    label: "Case studies",
    title: "Selected work",
    lead: "Selected projects from more than five years of work: SaaS, platforms, e-commerce and corporate websites.",
    filterLabel: "Filter case studies",
  },
  process: {
    label: "How we work",
    title: "From brief to launch, and after",
    steps,
  },
  engagement: {
    label: "Engagement models",
    title: "Pick how we work together",
    lead: "Every engagement starts with a free call and a written estimate. No surprises in the invoice.",
    models,
  },
  faq: {
    label: "FAQ",
    title: "Questions clients ask before we start",
    lead: "Didn't find yours? Message us in Telegram, WhatsApp or Viber, or send a request through the form.",
    items: faq,
  },
  contact: {
    label: "Contact",
    title: "Tell us what you need.",
    titleAccent: "We'll fix it.",
    ceoNote: "Your request comes straight to me.",
    budgets: [
      "Not sure yet",
      "Under €2,000",
      "€2,000 – €5,000",
      "€5,000 – €15,000",
      "€15,000+",
      "Monthly support plan",
    ],
    form: {
      name: "Your name *",
      email: "Email *",
      phone: "Phone or messenger",
      service: "Service",
      notSure: "Not sure yet",
      budget: "Budget",
      message: "Tell us about the project or the problem *",
      submit: "Send request",
      idle: "Sends from your email app with everything filled in.",
      invalid: "Add your name, a valid email and a few words about the project.",
      sending: "Sending…",
      failed: "Something went wrong. Write to {email}.",
      sent: "Your email app should open now. If not, write to {email}.",
    },
  },
  footer: {
    about:
      "Web development agency. Websites, web apps, e-commerce, support and bug fixing for growing businesses.",
    services: "Services",
    industries: "Industries",
    company: "Company",
    contact: "Contact",
    ctaTitle: "Have a site that's slow, broken or not selling?",
    ctaButton: "Get a free audit",
    copyright: "© {year} {name}. Founded by {founder}.",
    ukraine: "Stand with Ukraine",
    ukraineLabel: "Stand with Ukraine: support Ukraine through United24",
  },
  pages: {
    services: {
      title: "Web development services",
      metaTitle: "Web development services",
      lead: "Twenty-six services in five areas, one standard: fast, accessible, search-ready and maintainable. Pick what you need, or tell us the problem and we'll pick for you.",
      label: "Services",
    },
    service: {
      painsLabel: "Sound familiar?",
      painsTitle: "When clients come to us",
      includedLabel: "Scope",
      includedTitle: "What's included",
      outcomesLabel: "Result",
      outcomesTitle: "What you have at the end",
      stackLabel: "Technologies",
      casesLabel: "Related work",
      casesTitle: "Projects like this",
      faqTitle: "Questions about this service",
      relatedTitle: "Often ordered together",
    },
    industries: {
      title: "Industries we know from the inside",
      metaTitle: "Industries",
      lead: "Each industry here is backed by real projects we delivered. The pattern repeats: what a clinic, a carrier or a SaaS needs from its website is different, and we build for that.",
      label: "Industries",
    },
    industry: {
      needsLabel: "What matters",
      needsTitle: "What this industry needs from a website",
      worksLabel: "Delivered",
      worksTitle: "Projects in this industry",
      servicesTitle: "Services that fit",
    },
    work: {
      metaTitle: "Case studies and projects",
      metaDescription:
        "Websites, SaaS products, platforms and stores delivered by OK Studio for clients in Switzerland, the USA and Europe.",
    },
    about: {
      metaTitle: "About the studio",
      metaDescription:
        "OK Studio is a web development studio. Meet the people and principles behind it: one accountable team, support after launch and a warranty on our work.",
      badgeLabel: "projects delivered",
      badgeNote: "over 5+ years of work",
      pathLabel: "Path",
      pathTitle: "How the studio came together",
      path: [
        {
          year: "5+ years",
          title: "Agencies, product teams and freelance",
          text: "Marketing websites, WordPress builds, e-commerce, migrations and support for clients in Europe and the US.",
        },
        {
          year: "Since 2024",
          title: "Full-stack engineer at a Swiss SaaS",
          text: "Leads the frontend of a React and TypeScript product used by 3,000+ people every month.",
        },
        {
          year: "2026",
          title: "OK Studio",
          text: "A studio built on two promises: one accountable team from the first call to launch, and support with a warranty after it.",
        },
      ],
      compareLabel: "The difference",
      compareTitle: "What a studio like ours changes",
      compareTopic: "Topic",
      compareThem: "Typical agency",
      compareUs: "OK Studio",
      compare: [
        ["Who you talk to", "An account manager", "The people who build your site"],
        ["The estimate", "A range, refined as you go", "A written scope with a fixed price"],
        ["Speed and SEO", "Often a separate project", "Built in, Lighthouse 90+ before launch"],
        ["Handoffs", "Sales, manager, designer, developer", "None: one team from call to launch"],
        ["After launch", "A new contract for each fix", "Support plans and a warranty on our work"],
      ],
      worksLabel: "Proof",
      worksTitle: "Selected projects",
      industriesLabel: "Industries",
      industriesTitle: "Industries we know from the inside",
      faqTitle: "About working with us",
      ctaTitle: "Let's talk about your project. One call is usually enough to see the way forward.",
    },
    process: {
      metaTitle: "How we work and engagement models",
      metaDescription:
        "From a free call and a written estimate to launch and monthly support: how OK Studio runs web projects and the ways to work with us.",
      lead: "Six steps, each ending with something you can see and review. You always know what is happening now, what comes next and what it costs.",
      stepLabel: "Step",
      deliverablesLabel: "Deliverables",
      deliverablesTitle: "What you get at every step",
      deliverables: [
        "Call notes and a short audit with what to fix first",
        "Written scope, timeline, price and milestones",
        "Responsive, accessible components built from your designs",
        "Working features you review in regular demos",
        "Lighthouse and Core Web Vitals results, QA across browsers and devices",
        "Live site, documentation and a handover, plus an optional support plan",
      ],
      dayLabel: "Day to day",
      dayTitle: "What working with us feels like",
      day: [
        {
          title: "One accountable team",
          text: "The people who estimate your project build it and answer for the result, with a direct line to the founder. Nothing gets lost in handoffs.",
        },
        {
          title: "Your working hours covered",
          text: "Kyiv time covers the whole European working day and US East Coast mornings.",
        },
        {
          title: "Channels you already use",
          text: "Email, Telegram, WhatsApp, Viber or video calls, in English, Ukrainian, Russian or Polish.",
        },
        {
          title: "No surprises in the invoice",
          text: "A fixed price for a defined scope, or a monthly plan. Anything new is estimated before it is built.",
        },
      ],
      qualityLabel: "Quality gates",
      qualityTitle: "Nothing goes live until it passes",
      quality: [
        "Lighthouse 90+ before launch",
        "Core Web Vitals in the green",
        "Keyboard and screen-reader checks",
        "Cross-browser and device testing",
        "Structured data and semantic markup",
        "No console errors or broken links",
      ],
      timelineLabel: "Timelines",
      timelineTitle: "How long it usually takes",
      timelineNote: "Your own timeline with milestones is in the estimate, before work starts.",
      timelines: [
        { name: "Landing page", range: "1–2 weeks", weeks: 2 },
        { name: "Corporate website", range: "3–6 weeks", weeks: 6 },
        { name: "Web application", range: "from 2–3 months", weeks: 12 },
      ],
      ctaTitle: "Want to see how this would work for your project?",
    },
    faq: {
      metaTitle: "Frequently asked questions",
      metaDescription:
        "Prices, timelines, support, SEO, NDA and who writes the code: answers to the questions clients ask before starting a web project.",
    },
    contact: {
      metaTitle: "Contact and free estimate",
      metaDescription:
        "Tell us about your website or web app. You get a personal reply and a written estimate, free.",
    },
  },
};

export type Dictionary = typeof en;
