import type { ServiceSlug } from "../../catalog";
import type { ServiceCopy } from "../../types";

export const servicesPart2 = {
  "speed-optimization": {
    name: "Speed optimization",
    short: "Faster pages, better Core Web Vitals, fewer visitors lost to waiting",
    title: "Website speed optimization and Core Web Vitals",
    lead: "Slow pages cost you visitors and leads. We find what makes your site slow, fix it in the code and ship to Lighthouse and PageSpeed 90+.",
    metaDescription:
      "Website speed optimization for WordPress, React and Next.js: Core Web Vitals, images, caching and code. We ship to Lighthouse and PageSpeed 90+.",
    pains: [
      "Your pages take seconds to load on a phone and visitors leave first",
      "Search Console flags Core Web Vitals issues you don't know how to fix",
      "Plugins, scripts and heavy images have piled up over the years",
    ],
    included: [
      {
        title: "Speed audit",
        text: "Lighthouse, PageSpeed and Core Web Vitals checks on your key pages, with a list of causes ranked by impact.",
      },
      {
        title: "Images and media",
        text: "Modern formats, correct sizes, lazy loading and an image CDN where it helps.",
      },
      {
        title: "Code and scripts",
        text: "Less JavaScript, fewer render-blocking files, third-party scripts loaded only when needed.",
      },
      {
        title: "Caching and delivery",
        text: "Page, browser and server caching set up so repeat visits and busy days stay fast.",
      },
      {
        title: "Before and after report",
        text: "Scores and metrics measured before and after each change, so you see what the work did.",
      },
    ],
    outcomes: [
      "Key pages that score Lighthouse and PageSpeed 90+",
      "A written list of what was changed and why",
      "Guidance on keeping the site fast as you add content",
    ],
    faq: [
      {
        q: "Do you need to rebuild my site to make it fast?",
        a: "Usually not. Most speed problems come from images, scripts, plugins and caching, which we fix in the existing site. If the platform itself is the limit, we say so in the audit and estimate the options.",
      },
      {
        q: "Will speed work break anything?",
        a: "We work on a copy or staging first, change one thing at a time and test the key pages and forms before anything goes live. A backup is taken before release.",
      },
      {
        q: "Can you keep the site fast after the work is done?",
        a: "Yes. Speed and Core Web Vitals checks are part of our monthly support plan, so new plugins or content don't quietly slow the site down again.",
      },
    ],
  },
  "technical-seo": {
    name: "Technical SEO",
    short: "Remove the technical reasons your site doesn't rank",
    title: "Technical SEO for websites and web apps",
    lead: "Good content can't rank if search engines can't crawl, read or trust your pages. We fix indexing, structure, markup and speed in the code itself.",
    metaDescription:
      "Technical SEO: indexing, sitemaps, structured data, hreflang, redirects and Core Web Vitals, fixed in the code by the engineer who audits your site.",
    pains: [
      "Important pages are missing from Google or show up in the wrong language",
      "Search Console is full of errors and nobody on the team owns them",
      "Your agency writes content, but the site's code works against it",
    ],
    included: [
      {
        title: "Technical audit",
        text: "Crawling, indexing, Search Console errors, duplicates and broken links, with fixes ranked by impact.",
      },
      {
        title: "Sitemaps and robots",
        text: "Clean XML sitemaps, robots rules and canonical tags, so search engines spend time on the pages that matter.",
      },
      {
        title: "Structured data",
        text: "Schema.org markup for your organization, services, articles, products and FAQs, validated before release.",
      },
      {
        title: "Multilingual setup",
        text: "Correct hreflang, language URLs and translated meta tags, so each market sees the right version.",
      },
      {
        title: "Redirects and migrations",
        text: "301 redirect maps when URLs change, so a redesign or move doesn't throw away existing traffic.",
      },
      {
        title: "Speed and semantics",
        text: "Core Web Vitals and semantic HTML fixed alongside SEO, since both affect how pages are ranked.",
      },
    ],
    outcomes: [
      "A site search engines can crawl, index and understand",
      "Fixes done in the code, not left as a list of recommendations",
      "A clean Search Console you can monitor yourself",
    ],
    faq: [
      {
        q: "Do you also write SEO content?",
        a: "Our focus is the technical side: code, markup, structure and speed. We work well alongside your copywriter or SEO agency and make sure their content can actually rank.",
      },
      {
        q: "When will I see results?",
        a: "Fixes go live as soon as they are done, but search engines need time to recrawl and re-evaluate pages. We track progress in Search Console and share what changed and when.",
      },
    ],
  },
  "ai-search-optimization": {
    name: "AI search optimization",
    short: "Help ChatGPT, Perplexity and Google AI understand and cite your site",
    title: "AI search optimization for ChatGPT and Google AI",
    lead: "More buyers now ask AI assistants before they search. We structure your site and content so those assistants can read it, understand it and point to it.",
    metaDescription:
      "AI search optimization: structured data, llms.txt and content architecture so ChatGPT, Perplexity and Google AI Overviews can understand your site.",
    pains: [
      "Prospects ask ChatGPT about your field and your company isn't mentioned",
      "AI assistants describe your product with outdated or wrong details",
      "You don't know whether AI tools can read your site at all",
    ],
    included: [
      {
        title: "AI visibility check",
        text: "How AI assistants describe your company and competitors today, and what on your site they can and can't read.",
      },
      {
        title: "Structured data",
        text: "Schema.org markup that states clearly who you are, what you offer and where, in a format machines read.",
      },
      {
        title: "Content architecture",
        text: "Pages organized around the questions buyers ask, with clear answers, headings and internal links.",
      },
      {
        title: "llms.txt and crawler access",
        text: "An llms.txt file and robots rules that guide AI crawlers to your most useful pages.",
      },
      {
        title: "Technical foundation",
        text: "Fast, server-rendered pages with semantic HTML, so content is visible without running scripts.",
      },
    ],
    outcomes: [
      "A site AI assistants can read and summarize correctly",
      "Clear, structured answers to the questions your buyers ask",
      "A stronger technical base for classic search at the same time",
    ],
    faq: [
      {
        q: "Can you guarantee that ChatGPT will recommend us?",
        a: "No, and nobody honestly can. What we can do is remove the reasons AI tools skip or misread your site. For a Swiss SaaS, our SEO and AI-search work is part of what brings in 10+ inbound leads a week.",
      },
      {
        q: "Is this different from regular SEO?",
        a: "It builds on the same base: speed, clean markup and structured data. The difference is in content architecture, so pages answer specific questions clearly enough for an assistant to quote.",
      },
    ],
  },
  "web-accessibility": {
    name: "Web accessibility",
    short: "WCAG 2.2 AA audits and fixes, so more people can use your site",
    title: "WCAG 2.2 AA accessibility audits and fixes",
    lead: "If people can't use your site with a keyboard or screen reader, you lose customers. We audit against WCAG 2.2 AA and fix the issues in your code.",
    metaDescription:
      "Web accessibility audits and fixes to WCAG 2.2 AA: keyboard navigation, screen readers, contrast, forms and ARIA, done by the engineer who fixes the code.",
    pains: [
      "A client, partner or tender asks whether your site meets WCAG",
      "Forms and menus can't be used with a keyboard or a screen reader",
      "You've had an automated report but nobody to fix what it found",
    ],
    included: [
      {
        title: "WCAG 2.2 AA audit",
        text: "Automated checks with axe-core plus manual testing with keyboard and screen readers on your key pages.",
      },
      {
        title: "Prioritized report",
        text: "Each issue with its WCAG criterion, the affected pages and a recommended fix, ordered by impact.",
      },
      {
        title: "Keyboard and focus",
        text: "Visible focus, logical tab order and menus, dialogs and sliders that work without a mouse.",
      },
      {
        title: "Forms and ARIA",
        text: "Labels, error messages and ARIA attributes that screen readers announce correctly.",
      },
      {
        title: "Contrast and structure",
        text: "Readable color contrast, proper headings, alt text and semantic HTML across templates.",
      },
    ],
    outcomes: [
      "A written WCAG 2.2 AA audit of your key pages",
      "Issues fixed in reusable components, not page by page",
      "Checks you can repeat when you add new pages",
    ],
    faq: [
      {
        q: "Will this make my site legally compliant?",
        a: "We audit and fix against WCAG 2.2 AA, the technical standard most accessibility rules refer to. We don't give legal advice or compliance guarantees; for that, involve your legal advisor.",
      },
      {
        q: "Do you only audit, or also fix?",
        a: "Both. You can order the audit alone and hand it to your team, or we fix the issues ourselves in your codebase, starting with the ones that block the most users.",
      },
    ],
  },
  "analytics-and-tracking": {
    name: "Analytics and tracking",
    short: "See which pages and campaigns bring leads, with tracking you can trust",
    title: "Website analytics, conversion tracking and CRM setup",
    lead: "Marketing decisions need numbers you can trust. We set up analytics, events and conversion tracking so you see where leads come from and what to fix.",
    metaDescription:
      "Analytics and conversion tracking setup: Google Analytics, Plausible, Tag Manager, Mautic, forms and events, with cookie consent built into the site.",
    pains: [
      "You run ads but can't tell which campaign brings actual leads",
      "Analytics shows visits, but form submissions and calls aren't tracked",
      "Tracking scripts slow the site down and nobody knows what each does",
    ],
    included: [
      {
        title: "Tracking plan",
        text: "A short written list of the events and conversions that matter to your business, agreed before setup.",
      },
      {
        title: "Analytics setup",
        text: "Google Analytics or privacy-friendly Plausible, configured with goals that match the plan.",
      },
      {
        title: "Events and conversions",
        text: "Form submissions, clicks, sign-ups and purchases tracked through Tag Manager or directly in code.",
      },
      {
        title: "CRM and marketing automation",
        text: "Leads passed to Mautic or your CRM with source data, so sales sees where each lead came from.",
      },
      {
        title: "Consent and performance",
        text: "Cookie consent wired to your tags, and scripts loaded in a way that doesn't slow pages down.",
      },
    ],
    outcomes: [
      "Clear reports on which pages and campaigns bring leads",
      "A documented tracking setup your marketers can work with",
      "Tags that respect consent choices and keep the site fast",
    ],
    faq: [
      {
        q: "Google Analytics or Plausible?",
        a: "Plausible is simple, lightweight and privacy-friendly. Google Analytics gives deeper reports and ad integrations. We recommend one based on what you need to measure, or set up both.",
      },
      {
        q: "Can you fix our existing tracking instead of starting over?",
        a: "Yes. We audit what is installed, remove duplicates and broken tags, and fill the gaps. You get a written list of what tracks what.",
      },
    ],
  },
  "website-maintenance": {
    name: "Website maintenance",
    short: "A monthly plan that keeps your site updated, backed up and working",
    title: "Website maintenance and support plans",
    lead: "Your site should keep working while you run the business. A monthly plan covers updates, backups, fixes and small improvements, handled by one engineer.",
    metaDescription:
      "Monthly website maintenance for WordPress, React and Next.js: updates, backups, monitoring, bug fixes, speed checks and small improvements.",
    pains: [
      "Nobody updates plugins or dependencies until something breaks",
      "Each small change means finding and briefing a new freelancer",
      "You only learn the site is down when a customer tells you",
    ],
    included: [
      {
        title: "Updates",
        text: "CMS, plugin, theme and dependency updates, tested before they reach the live site.",
      },
      {
        title: "Backups",
        text: "Regular backups stored off the server, with restores tested so they work when needed.",
      },
      {
        title: "Uptime monitoring",
        text: "Monitoring that alerts us when the site goes down or an SSL certificate is about to expire.",
      },
      {
        title: "Bug fixes",
        text: "Broken forms, layouts and features fixed within the response times agreed in the plan.",
      },
      {
        title: "Speed checks",
        text: "Regular Core Web Vitals checks, so the site stays fast as content and plugins are added.",
      },
      {
        title: "Small improvements",
        text: "New sections, content edits and small features each month within the plan's hours.",
      },
    ],
    outcomes: [
      "A site that stays updated, backed up and monitored",
      "One engineer who knows your site and answers for it",
      "A predictable monthly cost instead of emergency invoices",
    ],
    faq: [
      {
        q: "What does a maintenance plan cost?",
        a: "The price depends on the size of the site and how much change you expect each month. After a short look at the site, we send a written monthly plan with the hours, scope and response times.",
      },
      {
        q: "Can you maintain a site someone else built?",
        a: "Yes. We start with a short audit, take backups and access in hand, and fix urgent issues first. You get a summary of the site's state before the plan starts.",
      },
    ],
  },
  "bug-fixing": {
    name: "Bug fixing",
    short: "Broken forms, layouts or features fixed by a senior engineer",
    title: "Bug fixing for WordPress, React and Next.js",
    lead: "A broken form or checkout costs you leads every day it stays broken. We find the cause, fix it properly and check that nothing else broke.",
    metaDescription:
      "Bug fixing for WordPress, React and Next.js websites and apps: forms, layouts, plugins, integrations and errors, fixed at the cause with a written summary.",
    pains: [
      "A form, checkout or page stopped working and you're losing leads",
      "The developer who built the site is no longer available",
      "Fixes keep breaking something else somewhere on the site",
    ],
    included: [
      {
        title: "Diagnosis",
        text: "We reproduce the bug, read the logs and code, and find the cause rather than the symptom.",
      },
      {
        title: "Written estimate",
        text: "For anything beyond a quick fix, you get the cause, the fix and the price in writing first.",
      },
      {
        title: "Safe fix",
        text: "Changes made on staging or a copy, with a backup taken before anything goes live.",
      },
      {
        title: "Regression check",
        text: "Key pages, forms and flows tested after the fix, on desktop and mobile.",
      },
      {
        title: "Summary",
        text: "A short note on what was wrong, what changed and how to avoid it happening again.",
      },
    ],
    outcomes: [
      "The bug fixed at its cause, not hidden",
      "Key pages and forms checked after release",
      "A written note on what changed in your site",
    ],
    faq: [
      {
        q: "How quickly can you start?",
        a: "Send us what broke and how to reproduce it. We reply with questions or a written estimate before any work starts. If urgent fixes are a regular need, response times are agreed in a support plan.",
      },
      {
        q: "What if the bug turns out to be bigger than expected?",
        a: "We stop and tell you before going further. You get the cause, the options and a revised estimate, and you decide how to proceed.",
      },
    ],
  },
  "project-takeover": {
    name: "Project takeover",
    short: "Take over a site or app from another developer without losing momentum",
    title: "Take over a website or web app from another developer",
    lead: "Your developer left, or the agency stopped answering. We audit the code, secure access and backups, document what we find and keep the project moving.",
    metaDescription:
      "Project takeover for WordPress, React and Next.js: code audit, access and backups, documentation and a plan to fix and continue development.",
    pains: [
      "Your developer or agency left and nobody knows how the site works",
      "You don't have all the passwords, repositories or hosting access",
      "Every change is slow because the code has no documentation",
    ],
    included: [
      {
        title: "Access and backups",
        text: "Hosting, domain, repository and service access collected in one place, with a full backup first.",
      },
      {
        title: "Code audit",
        text: "A review of the code, dependencies, security and speed, with risks and quick wins listed in writing.",
      },
      {
        title: "Documentation",
        text: "How the project is built, deployed and configured, written down so it no longer depends on one person.",
      },
      {
        title: "Git and deployment",
        text: "Code in version control and a repeatable deployment process, with CI/CD where it pays off.",
      },
      {
        title: "Plan and estimate",
        text: "A prioritized plan for fixes and next features, with a written estimate or a monthly plan.",
      },
    ],
    outcomes: [
      "Full control of your code, hosting and accounts",
      "Written documentation of how the project works",
      "A clear plan for what to fix first and what it costs",
    ],
    faq: [
      {
        q: "Do you rewrite everything you take over?",
        a: "No. We keep what works and fix what doesn't. A rebuild is recommended only when fixing would cost more over time, and we explain why in the audit.",
      },
      {
        q: "What if the previous developer won't hand over access?",
        a: "We help you recover access through your hosting, domain and service providers, since those accounts usually belong to your company. Backups come first in any case.",
      },
    ],
  },
  "security-updates": {
    name: "Security updates",
    short: "Updates, backups, SSL and hardening to keep your site out of trouble",
    title: "Website security updates, backups and hardening",
    lead: "Most hacked sites run outdated plugins or weak settings. We keep your software updated, take backups, harden the setup and watch for problems.",
    metaDescription:
      "Website security updates for WordPress and JavaScript apps: plugin and dependency updates, backups, SSL, hardening and monitoring on a monthly plan.",
    pains: [
      "Your CMS and plugins haven't been updated in months",
      "You're not sure backups exist or whether they can be restored",
      "The site was hacked or flagged once and you don't want it again",
    ],
    included: [
      {
        title: "Software updates",
        text: "CMS, plugins, themes and npm dependencies updated regularly and tested before going live.",
      },
      {
        title: "Backups",
        text: "Scheduled backups stored off the server, with restores tested.",
      },
      {
        title: "Hardening",
        text: "Unused plugins and accounts removed, file permissions and admin access tightened.",
      },
      {
        title: "SSL and HTTPS",
        text: "Valid certificates, HTTPS everywhere and security headers set correctly.",
      },
      {
        title: "Monitoring",
        text: "Uptime and certificate monitoring, so problems are noticed before your customers notice them.",
      },
    ],
    outcomes: [
      "Up-to-date software with known vulnerabilities patched",
      "Tested backups you can restore from",
      "A hardened setup and a record of what was done",
    ],
    faq: [
      {
        q: "Do you do penetration testing?",
        a: "No. We focus on preventive work: updates, backups, hardening, SSL and monitoring. If you need a penetration test, a specialized security firm is the right choice, and we can fix what they find.",
      },
      {
        q: "Can you help if the site is already hacked?",
        a: "We can restore from a clean backup, update everything, remove unknown accounts and tighten the setup. Without a clean backup, we estimate the cleanup in writing before starting.",
      },
    ],
  },
  "dedicated-developer": {
    name: "Dedicated developer",
    short: "A senior React and TypeScript engineer in your team, month by month",
    title: "Dedicated senior React and TypeScript developer",
    lead: "Need senior frontend capacity without a long hiring process? A senior engineer from our team joins yours on a monthly basis, works in your repo and overlaps with European hours.",
    metaDescription:
      "Hire a dedicated senior React, Next.js and TypeScript developer monthly. Works in your repo and sprints, overlaps with European hours, scales monthly.",
    pains: [
      "Your roadmap is slipping and hiring a senior engineer takes months",
      "You need senior frontend skills, not another junior to train",
      "A full-time hire is too big a commitment for the current workload",
    ],
    included: [
      {
        title: "Senior frontend engineer",
        text: "A senior React and TypeScript engineer from the team that leads the frontend of a 3,000+ MAU SaaS.",
      },
      {
        title: "Works in your tools",
        text: "Your repository, task tracker, code reviews, standups and sprint rituals.",
      },
      {
        title: "European hours",
        text: "Kyiv time overlaps with the whole European working day, so collaboration stays real-time.",
      },
      {
        title: "Full-stack when needed",
        text: "Next.js, Node.js and REST APIs alongside React, so features can be shipped end to end.",
      },
      {
        title: "Monthly terms",
        text: "Agreed monthly scope that can scale up or down, with an NDA signed before you share details.",
      },
    ],
    outcomes: [
      "Senior frontend capacity without a long hiring process",
      "Features shipped in your codebase, to your standards",
      "Code and knowledge that stay with your team",
    ],
    faq: [
      {
        q: "Is this you personally or someone you assign?",
        a: "A senior engineer from our team, with the founder overseeing the engagement. You work directly with the person writing the code, not with a manager passing messages along.",
      },
      {
        q: "How many hours a month can you commit?",
        a: "It depends on current commitments and what your team needs. We agree the monthly capacity in writing before starting and adjust it month by month.",
      },
    ],
  },
} satisfies Pick<
  Record<ServiceSlug, ServiceCopy>,
  | "speed-optimization"
  | "technical-seo"
  | "ai-search-optimization"
  | "web-accessibility"
  | "analytics-and-tracking"
  | "website-maintenance"
  | "bug-fixing"
  | "project-takeover"
  | "security-updates"
  | "dedicated-developer"
>;
