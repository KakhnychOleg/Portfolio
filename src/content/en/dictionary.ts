import type { Category, EngagementModel, Faq, Figure, Step, TitledText } from "../types";

// Every UI string and every piece of page copy in English. uk/dictionary.ts must match this shape.
// Facts only: never add metrics, clients or claims that are not in works.ts or Oleh's resume.

export interface ExperienceItem {
  role: string;
  company: string;
  place: string;
  period: string;
  bullets: string[];
  stack: string[];
}

const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Engineer",
    company: "Business Innovation Group",
    place: "Switzerland · remote",
    period: "Aug 2024 – Present",
    bullets: [
      "Own the entire frontend of a React and TypeScript product used by 3,000+ monthly active users across Switzerland, in a core team with a tech lead and a designer.",
      "Proposed the frontend architecture from scratch, aligned it with the team and implemented it end to end, including headless CMS platforms on Payload CMS and Astro with reusable component libraries.",
      "Built the multilingual marketing website for SoloDesk, a Swiss accounting SaaS, with React, Astro and TypeScript.",
      "Develop AI-powered features with the OpenAI API, including intelligent document search and content processing.",
      "Raise Lighthouse and PageSpeed scores to 90+ with code splitting, lazy loading, caching and bundle optimization.",
      "Technical SEO and AI/LLM search optimization (structured data, semantic markup, content architecture), contributing to 10+ inbound leads per week.",
      "Integrate CRM and marketing platforms (Mautic, Plausible) and build dashboards that collect key metrics for the marketing team.",
      "Support developers on the company's subsidiary websites and run onboarding during project handovers.",
    ],
    stack: ["React", "TypeScript", "Astro", "Payload CMS", "Node.js", "OpenAI API", "Docker"],
  },
  {
    role: "Full-Stack Engineer",
    company: "WildWeb",
    place: "Ukraine · remote",
    period: "Feb 2023 – Jun 2024",
    bullets: [
      "Built custom WordPress themes and plugins with React-powered Gutenberg blocks and interactive widgets.",
      "Built an e-learning platform with subscriptions, role-based access and payments via WayForPay and Stripe.",
      "Developed dating platform features: user matching, chats, notifications and profile management.",
      "Built iGaming marketing websites: landing and promo pages for conversion, A/B tests, conversion tracking and page speed; multilingual WordPress builds with age gates, cookie consent and responsive QA.",
      "Integrated Google services, payment gateways and third-party APIs, with a PHP and MySQL backend.",
      "Worked on Core Web Vitals, PageSpeed Insights 90+ and SEO.",
    ],
    stack: ["WordPress", "React", "PHP", "MySQL", "Stripe", "WayForPay"],
  },
  {
    role: "Frontend Developer",
    company: "Southwest Star Inc.",
    place: "USA · remote",
    period: "Jun 2022 – Jan 2023",
    bullets: [
      "Built React interfaces and REST API integrations together with backend developers.",
      "Created reusable UI components from Figma designs.",
      "Fixed bugs, refactored legacy code, took part in code reviews and sprint planning.",
    ],
    stack: ["React", "JavaScript", "REST APIs", "Figma"],
  },
  {
    role: "Frontend Developer",
    company: "WEZOM",
    place: "Mykolaiv, Ukraine",
    period: "May 2021 – Jun 2022",
    bullets: [
      "Built responsive, pixel-perfect interfaces from Figma (SCSS, BEM) with cross-browser compatibility.",
      "EZ Blockchain: implemented the new design, external service integrations and animations.",
      "NVA Transportation: multilingual corporate website for a U.S. freight carrier.",
    ],
    stack: ["HTML", "SCSS", "JavaScript", "Git", "npm"],
  },
];

const faq: Faq[] = [
  {
    q: "Are you open to a full-time role?",
    a: "Yes. I'm looking for a remote Full-Stack or Frontend role in a product team. I'm also open to contracts and selected projects.",
  },
  {
    q: "What is your main stack?",
    a: "React and TypeScript, with Next.js or Astro. On the backend: Node.js, Express and REST APIs, plus PHP and MySQL on WordPress projects. Payload CMS and WordPress for content, the OpenAI API for AI features, Docker and CI/CD for delivery.",
  },
  {
    q: "How much experience do you have?",
    a: "5+ years of professional web development since 2021: Business Innovation Group (Switzerland), WildWeb (Ukraine), Southwest Star (USA) and WEZOM (Ukraine), plus freelance projects.",
  },
  {
    q: "Do you also work on the backend?",
    a: "Yes, as a full-stack engineer with a frontend focus: Node.js and Express APIs, REST integrations, Payload CMS, and PHP and MySQL behind WordPress platforms with payments and role-based access.",
  },
  {
    q: "What time zone do you work in?",
    a: "Kyiv time (UTC+2, UTC+3 in summer). It covers the whole European working day and the morning on the US East Coast.",
  },
  {
    q: "Which languages do you speak?",
    a: "Ukrainian and Russian natively, English at B2 and Polish at A2. I use English with international teams.",
  },
  {
    q: "How do you test your code?",
    a: "Type checks, linting and code review on every change. I'm deepening my automated testing: this portfolio has unit and component tests in Vitest and React Testing Library, end-to-end and accessibility tests in Playwright with axe, and Lighthouse CI, all in GitHub Actions.",
  },
  {
    q: "Can you take over an existing project?",
    a: "Yes. I have supported and fixed many sites built by other developers, and at Business Innovation Group I support developers on the subsidiary websites and run onboarding during project handovers.",
  },
  {
    q: "Do you use AI tools?",
    a: "Yes: GitHub Copilot, Cursor, ChatGPT and other assistants for routine work, and the OpenAI API for product features. I review and understand every change before it ships.",
  },
  {
    q: "Where can I see your code?",
    a: "This portfolio is open source on GitHub, and the live projects on the Work page can be opened and inspected. Most of my commercial code belongs to employers and clients, so it stays private.",
  },
];

/** `value: "count"` is replaced with site.projectsDelivered. */
const figures: Figure[] = [
  { title: "Experience", value: "5+", note: "years of professional web development" },
  {
    title: "Delivered",
    value: "count",
    note: "projects, including iGaming landing and promo pages",
  },
  {
    title: "Scale",
    value: "3,000+",
    note: "monthly active users on the product whose frontend I own",
  },
  { title: "Speed", value: "90+", note: "Lighthouse and PageSpeed scores I raise sites to" },
  {
    title: "Leads",
    value: "10+",
    note: "inbound leads a week that my SEO and AI-search work contributes to",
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
    name: "Understand the goal",
    text: "I start with the problem: who the users are, what the business needs and what already exists.",
    list: [
      "Goals, users and constraints",
      "A look at the current code and data",
      "Questions asked early, not late",
    ],
  },
  {
    name: "Plan the architecture",
    text: "A short written proposal for structure, data and components, agreed with the team.",
    list: [
      "Structure and data flow",
      "Component inventory from the designs",
      "Risks named up front",
    ],
  },
  {
    name: "Design to components",
    text: "Figma designs become reusable, accessible components that match on every screen.",
    list: [
      "Responsive, pixel-perfect layouts",
      "Keyboard and screen-reader support",
      "Reusable blocks for future pages",
    ],
  },
  {
    name: "Build in small steps",
    text: "Features land in small pull requests that are easy to review and easy to roll back.",
    list: [
      "Small, reviewed pull requests",
      "API and third-party integrations",
      "Regular demos to the team",
    ],
  },
  {
    name: "Test and measure",
    text: "Every change is checked for correctness, accessibility and speed before it ships.",
    list: [
      "Linting, type checks and tests",
      "Lighthouse and Core Web Vitals",
      "Cross-browser and device checks",
    ],
  },
  {
    name: "Ship and hand over",
    text: "A calm release, documentation and onboarding for whoever works on the code next.",
    list: ["Deployment and monitoring", "Docs for the team", "Onboarding during handovers"],
  },
];

const models: EngagementModel[] = [
  {
    badge: "Priority",
    popular: true,
    name: "Full-time remote role",
    text: "A Full-Stack or Frontend position in a product team, working in your tools, repository and rituals.",
    list: [
      "React, TypeScript, Next.js or Astro",
      "Overlap with European working hours",
      "Ownership from architecture to release",
    ],
    cta: "Hire me",
  },
  {
    badge: "Contract",
    name: "Contract work",
    text: "A defined piece of frontend work for your team: a feature, a migration or a performance push.",
    list: ["Scope agreed in writing", "Work in your repository", "Handover and documentation"],
    cta: "Discuss a contract",
  },
  {
    badge: "Projects",
    name: "Selected projects",
    text: "A marketing website, a headless CMS or a speed and SEO fix, when the project is a good fit.",
    list: [
      "Astro, Next.js or WordPress",
      "Speed and technical SEO included",
      "One direct contact: me",
    ],
    cta: "Tell me about it",
  },
];

/** How Oleh works: what a team can count on. Short and verifiable. */
const principles: TitledText[] = [
  {
    title: "Architecture before features",
    text: "I propose a structure, align it with the team, then build. That is how I set up the frontend at Business Innovation Group.",
  },
  {
    title: "Speed and SEO are part of the job",
    text: "Lighthouse 90+, structured data and semantic markup ship with the feature, not in a later ticket.",
  },
  {
    title: "Clear, written communication",
    text: "Decisions written down, questions asked early and a heads-up as soon as something is at risk.",
  },
  {
    title: "The team over heroics",
    text: "I review code, support other developers and run onboarding when a project changes hands.",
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
    title: "Oleh Kakhnych — Full-Stack Web Engineer (React, TypeScript)",
    description:
      "Full-stack developer with 5+ years in React, TypeScript, Next.js and Astro. Open to remote Full-Stack or Frontend roles. Live work, CV, contact.",
    ogTitle: "Oleh Kakhnych — Full-Stack Web Engineer",
    ogDescription:
      "I build fast, findable web products with React and TypeScript. Open to remote Full-Stack and Frontend roles.",
    titleTemplate: "%s | Oleh Kakhnych",
  },
  ui: {
    skip: "Skip to content",
    home: "Home",
    logoHome: "Oleh Kakhnych, home",
    menu: "Menu",
    closeMenu: "Close menu",
    back: "Back",
    mainNav: "Main",
    mobileNav: "Mobile",
    breadcrumbs: "Breadcrumbs",
    language: "Language",
    contactOptions: "Contact options",
    contactChoose: "Choose how to reach me",
    hireMe: "Hire me",
    downloadCv: "Download CV",
    bookCall: "Book a call",
    seeWork: "See my work",
    askQuestion: "Ask a question",
    visitSite: "Visit site",
    projectDetails: "Project details",
    allProjects: "All projects",
    all: "All",
    learnMore: "Learn more",
    allExpertise: "All expertise",
    onLinkedIn: "on LinkedIn",
    onGitHub: "on GitHub",
    backToTop: "Back to top",
    newTab: "opens in a new tab",
    more: "Show {n} more ({rest} left)",
  },
  og: {
    alt: "Oleh Kakhnych, Full-Stack Web Engineer: fast, findable web products with React and TypeScript",
    name: "Oleh Kakhnych",
    role: "Full-Stack Web Engineer",
    lines: ["I build fast,", "findable web products."],
    years: "5+ years",
    sites: "{n} projects",
    speed: "Lighthouse 90+",
    open: "Open to remote Full-Stack & Frontend roles",
  },
  palette: {
    open: "Search the site",
    dialog: "Search pages, projects and actions",
    placeholder: "Search pages, projects, skills or actions…",
    results: "Results",
    empty: "Nothing found. Try “React”, “SEO” or “CV”.",
    hint: "↑ ↓ to move, Enter to open, Esc to close",
    copied: "Email copied: {email}",
    copyFailed: "Couldn't copy. The email is {email}",
    groups: { pages: "Pages", projects: "Projects", expertise: "Expertise", actions: "Actions" },
    actions: {
      copyEmail: "Copy email",
      cv: "Download CV",
      telegram: "Message me on Telegram",
      linkedin: "Open LinkedIn",
      github: "Open GitHub",
      source: "Source code of this site",
      language: "Українська версія",
      releaseBug: "Release a bug",
    },
  },
  okbot: {
    zeroBugs: "0 bugs",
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
    expertise: "Expertise",
    work: "Work",
    process: "Process",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
  },
  mega: {
    expertiseLabel: "What I do",
    featuredLabel: "Open to work",
    featuredTitle: "Hiring a React & TypeScript engineer?",
    featuredText:
      "I'm looking for a remote Full-Stack or Frontend role, and I'm open to selected projects.",
    featuredCta: "Hire me",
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
    label: "Full-Stack Web Engineer · React & TypeScript",
    srTitle:
      "Oleh Kakhnych, full-stack web engineer: I build fast, findable web products with React and TypeScript",
    lines: ["I build fast,", "findable web", "products."],
    lead: "I'm Oleh Kakhnych, a Full-Stack Web Engineer with 5+ years of experience building React and TypeScript apps, headless CMS platforms, and fast, high-converting websites for international teams.",
    stages: ["Design", "Build", "Ship"] as [string, string, string],
    trustLabel: "In short",
    marqueeLabel: "Live projects I have built or supported",
  },
  trust: [
    { title: "Frontend", text: "React, TypeScript, Next.js, Astro" },
    { title: "Full-stack", text: "Node.js, REST APIs, Payload CMS, WordPress" },
    { title: "Speed & SEO", text: "Lighthouse 90+, technical SEO, AI search" },
    { title: "Open to work", text: "Remote Full-Stack or Frontend role" },
  ],
  services: {
    label: "Expertise",
    title: "What I bring to a team",
    lead: "Eight areas from my day-to-day work, from frontend architecture to AI features. Each one links to details and related projects.",
    more: "Read more",
    codeArch: "// one typed component, many pages",
    codeCms: "// a content model the editors own",
    codeAi: "// search documents by meaning, not keywords",
    codeQuery: "invoices from March over CHF 500",
  },
  why: {
    label: "In numbers",
    title: "Five years of shipping for international teams",
    paragraphs: [
      "I'm a Full-Stack Web Engineer with 5+ years of professional experience: React and TypeScript products, headless CMS platforms, WordPress builds and marketing websites for teams in Switzerland, the USA and Ukraine.",
      "Today I own the entire frontend of a Swiss product used by 3,000+ people a month. Before that I built WordPress platforms, e-learning and dating features and iGaming marketing sites at WildWeb, React interfaces for a US company and client websites at WEZOM.",
    ],
    figures,
  },
  founder: {
    label: "About me",
    title: "I care about the code and about what it does for the business",
    quote:
      "I like owning a frontend end to end: proposing the architecture, building it with the team and measuring what it changes. Speed, accessibility and search are part of that job, not extras.",
    principles,
    role: "Full-Stack Web Engineer",
    photoAlt: "Oleh Kakhnych, Full-Stack Web Engineer",
    cta: "Book a call",
  },
  reviews: {
    label: "Recommendations",
    title: "What people I've worked with say",
  },
  stack: {
    label: "Technologies",
    title: "Technology stack",
    tabsLabel: "Stack categories",
  },
  cases: {
    label: "Selected work",
    title: "Projects I've built and supported",
    lead: "Six live projects from more than five years of work: a Swiss SaaS website, a React configurator, an online school, e-commerce and corporate sites.",
    filterLabel: "Filter projects",
  },
  experience: {
    label: "Experience",
    title: "Where I've worked",
    lead: "Product teams, agencies and freelance work for companies in Switzerland, the USA and Ukraine since 2021.",
    stackLabel: "Stack",
    more: "Full experience",
    items: experience,
  },
  process: {
    label: "How I work",
    title: "From the first question to a calm release",
    steps,
  },
  engagement: {
    label: "Ways to work",
    title: "How we can work together",
    lead: "My priority is a full-time remote role. I'm also open to contract work and selected projects.",
    models,
  },
  faq: {
    label: "FAQ",
    title: "Questions recruiters and clients ask",
    lead: "Didn't find yours? Message me on Telegram, WhatsApp or Viber, or send a note through the form.",
    items: faq,
  },
  contact: {
    label: "Contact",
    title: "Hiring, or have a project in mind?",
    titleAccent: "Let's talk.",
    note: "Your message comes straight to me.",
    topics: ["Full-time role", "Contract", "Project", "Something else"],
    form: {
      name: "Your name *",
      email: "Email *",
      phone: "Phone or messenger",
      topic: "Topic",
      company: "Company or project",
      message: "Tell me about the role or the project *",
      submit: "Send message",
      idle: "You will get a confirmation email. I reply within 48 hours — usually sooner.",
      invalid: "Add your name, a valid email and a few words about the role or project.",
      sending: "Sending…",
      failed: "Something went wrong. Write to {email}.",
      sent: "Message sent. Check your inbox for a confirmation — I will reply within 48 hours.",
    },
  },
  footer: {
    about:
      "Full-Stack Web Engineer. React and TypeScript apps, headless CMS platforms and fast websites for international teams.",
    expertise: "Expertise",
    work: "Work",
    pages: "Pages",
    contact: "Contact",
    ctaTitle: "Hiring a React & TypeScript engineer?",
    ctaButton: "Hire me",
    copyright: "© {year} {name}.",
    ukraine: "Stand with Ukraine",
    ukraineLabel: "Stand with Ukraine: support Ukraine through United24",
  },
  pages: {
    expertise: {
      label: "Expertise",
      title: "What I do best, backed by real projects",
      metaTitle: "Expertise: React, Next.js, Astro, CMS and SEO",
      metaDescription:
        "Eight areas I work in as a full-stack web engineer: frontend architecture, React and Next.js, Astro, headless CMS, WordPress, speed, SEO and AI.",
      lead: "Eight areas from five years of work, each grounded in my resume and in live projects. Pick one to see what I do there and where I have done it.",
    },
    expertisePage: {
      helpsLabel: "Where it helps",
      helpsTitle: "When a team needs this",
      includedLabel: "What I do",
      includedTitle: "What the work includes",
      outcomesLabel: "Result",
      outcomesTitle: "What the team has at the end",
      casesLabel: "Related work",
      casesTitle: "Projects in this area",
      faqTitle: "Questions about this area",
      relatedLabel: "More expertise",
      relatedTitle: "Other areas I work in",
      ctaTitle: "Need this in your team? Let's talk about the role or the project.",
    },
    work: {
      label: "Work",
      metaTitle: "Work: websites and web apps I've built",
      metaDescription:
        "Live projects by Oleh Kakhnych: a Swiss SaaS website, React apps, e-learning, e-commerce and multilingual corporate sites, with filters by type.",
      otherLabel: "Archive",
      otherTitle: "Other projects",
      otherLead:
        "Earlier work that is no longer online: retired, parked or on hold. Listed for completeness, without links. About 200 iGaming landing and promo pages are not listed one by one.",
      network: "Cupidworld network",
      networkSummary:
        "Cupidworld and four affiliated sites: website development, SEO, a careers filter, animation and automated page templates.",
      sites: "{n} sites",
    },
    case: {
      label: "Project",
      titleSuffix: "project by Oleh Kakhnych",
      summaryLabel: "Overview",
      factsLabel: "Project facts",
      category: "Category",
      tags: "Focus",
      site: "Live site",
      via: "Built at",
      freelance: "Freelance",
      fitsLabel: "Expertise",
      fitsTitle: "Skills behind this project",
      relatedLabel: "More work",
      relatedTitle: "Related projects",
      ctaTitle: "Want something like this for your team?",
      shotsAlt: "First screen of {name} on a laptop and a phone",
    },
    about: {
      metaTitle: "About Oleh Kakhnych, Full-Stack Web Engineer",
      metaDescription:
        "Oleh Kakhnych: Full-Stack Web Engineer with 5+ years in React, TypeScript, Astro, Payload CMS and WordPress. Experience, education, languages, CV.",
      label: "About",
      title: "Full-Stack Web Engineer, open to remote roles",
      lead: "I build React and TypeScript apps, headless CMS platforms and fast, high-converting websites. Since 2021 I have worked for product teams, agencies and clients in Switzerland, the USA and Ukraine.",
      badgeLabel: "projects delivered",
      badgeNote: "built or supported since 2021",
      educationLabel: "Education",
      educationTitle: "Education and languages",
      degree: "Master's degree, Engineering",
      school: "Mykolaiv National Agrarian University",
      years: "2015–2021",
      languagesLabel: "Languages",
      languages: [
        ["Ukrainian", "Native"],
        ["Russian", "Native"],
        ["English", "B2"],
        ["Polish", "A2"],
      ] as [string, string][],
      learningLabel: "Learning now",
      learningText:
        "I'm adding these to my toolkit and proving them in my own projects. This portfolio already uses Vitest, React Testing Library and Playwright.",
      worksLabel: "Proof",
      worksTitle: "Selected projects",
      faqTitle: "About working with me",
      ctaTitle: "Want the full picture? Download my CV or book a short call.",
    },
    process: {
      metaTitle: "How I work: process and quality gates",
      metaDescription:
        "How Oleh Kakhnych works in a team or on a project: from understanding the goal and planning the architecture to tested, measured releases.",
      lead: "Six steps I follow in a product team or on a project. Each one ends with something the team can see and review.",
      stepLabel: "Step",
      deliverablesLabel: "Output",
      deliverablesTitle: "What each step produces",
      deliverables: [
        "Notes on goals, users and constraints, with open questions listed",
        "A written proposal for structure, data flow and components",
        "Responsive, accessible components built from the designs",
        "Working features in small, reviewed pull requests",
        "Passing checks, tests and Lighthouse results",
        "A release, documentation and onboarding for the next developer",
      ],
      dayLabel: "Day to day",
      dayTitle: "What working with me looks like",
      day: [
        {
          title: "Ownership",
          text: "I take responsibility for the frontend I work on, from decisions to production, and say early when something is at risk.",
        },
        {
          title: "Your working hours covered",
          text: "Kyiv time covers the whole European working day and US East Coast mornings.",
        },
        {
          title: "Clear communication",
          text: "Written updates first, calls when they save time. In English, Ukrainian, Russian or Polish.",
        },
        {
          title: "Support for the team",
          text: "Code reviews, sprint planning and onboarding for developers who join a project.",
        },
      ],
      qualityLabel: "Quality gates",
      qualityTitle: "What a change passes before it ships",
      quality: [
        "Strict TypeScript, no type errors",
        "ESLint and Prettier clean",
        "Tests for real logic",
        "Lighthouse 90+ and Core Web Vitals",
        "Keyboard and screen-reader checks",
        "No console errors or broken links",
      ],
      toolsLabel: "Tooling",
      toolsTitle: "How this portfolio is checked",
      tools: [
        "Vitest and React Testing Library",
        "Playwright end-to-end tests with axe",
        "Lighthouse CI with a 95+ budget",
        "GitHub Actions on every pull request",
        "ESLint, Prettier and strict TypeScript",
        "A WCAG AA contrast script",
      ],
      ctaTitle: "Want to see how I would fit into your team?",
    },
    faq: {
      metaTitle: "FAQ for recruiters and clients",
      metaDescription:
        "Availability, stack, experience, time zone, languages, testing and AI tools: answers to what recruiters and clients ask Oleh Kakhnych.",
    },
    contact: {
      metaTitle: "Contact: hire a remote React & TypeScript engineer",
      metaDescription:
        "Hiring a remote Full-Stack or Frontend engineer, or have a project? Write to Oleh Kakhnych by email, Telegram, WhatsApp or the form.",
    },
  },
};

export type Dictionary = typeof en;
