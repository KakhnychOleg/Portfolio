import type { ExpertiseSlug } from "../expertise";
import type { ExpertiseCopy } from "../types";

// Expertise pages in English, first person. Facts only from the resume and works.ts.
export const expertise: Record<ExpertiseSlug, ExpertiseCopy> = {
  "frontend-architecture": {
    name: "Frontend architecture",
    short: "React and TypeScript frontends planned to grow with the product",
    title: "Frontend architecture for React and TypeScript products",
    lead: "I design frontend architecture from scratch, align it with the team and implement it end to end. At Business Innovation Group I own the frontend of a React and TypeScript product used by 3,000+ people a month.",
    metaDescription:
      "Frontend architecture for React and TypeScript products: structure, reusable component libraries and delivery end to end, aligned with the team.",
    helps: [
      "A new product needs a frontend structure that still makes sense a year from now",
      "Features are built one-off, so every change touches too many files",
      "A small team needs one engineer who owns the frontend from decisions to delivery",
    ],
    included: [
      {
        title: "An architecture proposal",
        text: "Folders, data flow, routing and shared components, written down and agreed with the tech lead and the designer before the build.",
      },
      {
        title: "Reusable component libraries",
        text: "Typed components that pages are assembled from, so a new screen reuses what already works.",
      },
      {
        title: "Implementation end to end",
        text: "I build what we agreed, from the first component to production, and keep it consistent as the product grows.",
      },
      {
        title: "Performance by design",
        text: "Code splitting, lazy loading, caching and bundle optimization are part of the structure, not a later fix.",
      },
    ],
    outcomes: [
      "A frontend the whole team understands and can extend",
      "Shared components instead of copy-pasted pages",
      "A codebase that stays fast as features are added",
    ],
    faq: [
      {
        q: "Do you work alone or in a team?",
        a: "Both. At Business Innovation Group I work in a core team with a tech lead and a designer: I proposed the frontend architecture, aligned it with them and implemented it. I also support other developers on the company's subsidiary websites.",
      },
      {
        q: "Which frontend stack do you prefer?",
        a: "React and TypeScript as the base, Next.js or Astro depending on the product, Tailwind CSS or plain CSS for styling, and a headless CMS such as Payload where content needs editing.",
      },
    ],
  },
  "react-nextjs-apps": {
    name: "React & Next.js apps",
    short: "Interactive web apps in React, Next.js and TypeScript",
    title: "React and Next.js developer for interactive web apps",
    lead: "I build interactive interfaces in React, Next.js and TypeScript: configurators, dashboards and product UI connected to REST APIs, from Figma designs to production.",
    metaDescription:
      "React and Next.js developer with 5+ years of experience: TypeScript web apps, REST API integrations, reusable UI components and accessible interfaces.",
    helps: [
      "Your product needs complex interactive logic, not just static pages",
      "Designs are ready in Figma and need to become reusable, typed components",
      "The frontend has to talk to your backend and third-party APIs reliably",
    ],
    included: [
      {
        title: "Interactive UI logic",
        text: "Stateful components for configurators, forms, filters and dashboards, like the React configurator on LedgerPeek that generates PDF documents through an API.",
      },
      {
        title: "REST API integration",
        text: "Data fetching with loading and error states, wired to your backend and worked out together with backend developers.",
      },
      {
        title: "Components from Figma",
        text: "Responsive, reusable components built from your designs and consistent across screens.",
      },
      {
        title: "Code quality",
        text: "TypeScript, ESLint and Prettier, code reviews and refactoring of legacy code. This portfolio also runs Vitest and Playwright tests in CI.",
      },
    ],
    outcomes: [
      "A typed React codebase that new developers can read",
      "Interfaces that match the design on every screen size",
      "Features wired to real APIs, with loading and error states handled",
    ],
    faq: [
      {
        q: "Do you use the Next.js App Router?",
        a: "Yes. This portfolio is built on Next.js with the App Router, Server Components and strict TypeScript. I choose between Next.js, Astro and a plain React app based on what the product needs.",
      },
      {
        q: "Which state management libraries do you know?",
        a: "React state and context cover the interfaces I have shipped so far. I'm learning TanStack Query, Zustand and Redux Toolkit right now, and I keep that separate from my production experience.",
      },
    ],
  },
  "astro-marketing-sites": {
    name: "Astro & marketing sites",
    short: "Fast, multilingual marketing websites that bring in leads",
    title: "Astro developer for fast, multilingual marketing websites",
    lead: "I build marketing websites that load fast, rank and convert. For SoloDesk, a Swiss accounting SaaS, I built the multilingual marketing website with React, Astro and TypeScript.",
    metaDescription:
      "Astro and React developer for marketing websites: multilingual builds, landing pages, technical SEO and PageSpeed 90+, with live projects to see.",
    helps: [
      "The marketing site is slow and every update waits for a developer",
      "You sell in several countries and need proper multilingual pages",
      "Landing pages need conversion tracking and A/B tests, not guesswork",
    ],
    included: [
      {
        title: "Astro and React builds",
        text: "Static-first pages with interactive React islands only where they are needed, so pages stay light.",
      },
      {
        title: "Multilingual structure",
        text: "Clean URLs per language, hreflang and translated metadata, as on the SoloDesk website.",
      },
      {
        title: "Landing and promo pages",
        text: "Pages built for conversion, with A/B tests, conversion tracking and page-speed work, including iGaming marketing sites.",
      },
      {
        title: "Marketing integrations",
        text: "CRM and analytics such as Mautic and Plausible, and dashboards that collect key metrics for the marketing team.",
      },
    ],
    outcomes: [
      "A marketing site that loads fast on phones",
      "Pages the marketing team can measure",
      "A structure ready for new languages and new pages",
    ],
    faq: [
      {
        q: "Why Astro for a marketing website?",
        a: "Astro ships HTML by default and adds JavaScript only to the components that need it. That keeps marketing pages fast, while React components still handle the interactive parts.",
      },
      {
        q: "Have you built iGaming marketing sites?",
        a: "Yes. At WildWeb, and as a freelancer in 2025–2026, I built iGaming landing and promo pages: multilingual WordPress builds with age gates, cookie consent, A/B tests, conversion tracking and responsive QA.",
      },
    ],
  },
  "headless-cms": {
    name: "Headless CMS (Payload)",
    short: "Payload CMS and Astro platforms with reusable content blocks",
    title: "Headless CMS development with Payload CMS and Astro",
    lead: "I build headless CMS platforms on Payload CMS and Astro with reusable component libraries, so the marketing team publishes pages without waiting for a developer.",
    metaDescription:
      "Headless CMS developer: Payload CMS and Astro platforms with reusable blocks and clean content models, plus WordPress builds with ACF and Gutenberg.",
    helps: [
      "Every new page needs a developer, so content falls behind",
      "The same content has to appear on several sites or in several languages",
      "The current CMS is hard to edit and slows the site down",
    ],
    included: [
      {
        title: "Content models",
        text: "Collections and fields that match how your team actually writes and publishes.",
      },
      {
        title: "Reusable blocks",
        text: "A frontend component library mapped to CMS blocks, so editors assemble pages from tested parts.",
      },
      {
        title: "Payload CMS and Astro",
        text: "A headless setup where Payload holds the content and Astro renders fast pages from it.",
      },
      {
        title: "A classic CMS when it fits",
        text: "WordPress with custom themes, ACF and Gutenberg blocks, and migrations such as Wix to WordPress.",
      },
    ],
    outcomes: [
      "Editors publish pages on their own",
      "One content model behind consistent pages",
      "Fast pages, because rendering is separate from editing",
    ],
    faq: [
      {
        q: "Payload or WordPress?",
        a: "It depends on the team. Payload with Astro suits products where developers own the stack and want typed content. WordPress suits teams that already know its editor. I have built both.",
      },
      {
        q: "Can you migrate content from another CMS?",
        a: "Yes. I have moved sites from Wix to WordPress, including an exact migration for Venus Med Clinic that preserved its SEO content.",
      },
    ],
  },
  "wordpress-development": {
    name: "WordPress development",
    short: "Custom themes, plugins, Gutenberg blocks and WooCommerce",
    title: "WordPress developer for custom themes, plugins and blocks",
    lead: "I build custom WordPress themes and plugins with React-powered Gutenberg blocks, WooCommerce stores, subscription platforms and multilingual sites, with PHP and MySQL behind them.",
    metaDescription:
      "WordPress developer: custom themes and plugins, React Gutenberg blocks, WooCommerce, Stripe and WayForPay payments, and multilingual builds.",
    helps: [
      "The site runs on WordPress and needs a custom feature, not another plugin",
      "You need payments, subscriptions or role-based access",
      "A Wix or page-builder site should move to a cleaner WordPress build",
    ],
    included: [
      {
        title: "Custom themes and plugins",
        text: "Themes built from designs and plugins written for the job, with PHP and MySQL behind them.",
      },
      {
        title: "React Gutenberg blocks",
        text: "Editor blocks and interactive widgets built in React, so content stays editable.",
      },
      {
        title: "Payments and access",
        text: "An e-learning platform with subscriptions, role-based access and payments via WayForPay and Stripe, and WooCommerce stores with customer accounts.",
      },
      {
        title: "Multilingual and compliant",
        text: "Multilingual builds with age gates and cookie consent, checked on phones, tablets and desktops.",
      },
    ],
    outcomes: [
      "A WordPress site that does what the business needs",
      "Content your team edits in the block editor",
      "Payments and access rules that work",
    ],
    faq: [
      {
        q: "Do you still work with WordPress?",
        a: "Yes. Many of my live projects run on WordPress, and I built freelance marketing sites on it in 2025–2026. I choose it when the team already uses it or wants a familiar editor.",
      },
      {
        q: "Can you build a custom plugin?",
        a: "Yes. At WildWeb I wrote custom WordPress themes and plugins, including React-powered Gutenberg blocks, and integrated Google services, payment gateways and third-party APIs.",
      },
    ],
  },
  "performance-core-web-vitals": {
    name: "Speed & Core Web Vitals",
    short: "Lighthouse and PageSpeed 90+ through real fixes in the code",
    title: "Website speed optimization and Core Web Vitals",
    lead: "I raise Lighthouse and PageSpeed scores to 90+ with code splitting, lazy loading, caching and bundle optimization. The home page of this site shows its own LCP, measured in your browser.",
    metaDescription:
      "Core Web Vitals and speed optimization: Lighthouse and PageSpeed 90+ through code splitting, lazy loading, caching, image and bundle optimization.",
    helps: [
      "Pages feel slow on phones and PageSpeed shows red numbers",
      "The JavaScript bundle has grown with every feature",
      "Speed was never measured, so nobody knows what to fix first",
    ],
    included: [
      {
        title: "Measure first",
        text: "Lighthouse, PageSpeed Insights and Core Web Vitals data to find what actually slows the page.",
      },
      {
        title: "Code and bundles",
        text: "Code splitting, lazy loading and bundle optimization, so pages ship less JavaScript.",
      },
      {
        title: "Images, fonts and caching",
        text: "Modern image formats, careful font loading and caching rules that cut repeat work.",
      },
      {
        title: "Keep it fast",
        text: "Budgets in CI, like the Lighthouse CI check on this portfolio, so speed does not slip back.",
      },
    ],
    outcomes: [
      "Lighthouse and PageSpeed scores of 90+",
      "Core Web Vitals in the green",
      "A budget that catches regressions",
    ],
    faq: [
      {
        q: "Which scores do you aim for?",
        a: "90+ in Lighthouse and PageSpeed is what I raise sites to at work. This portfolio runs Lighthouse CI with a 95+ budget in every category.",
      },
      {
        q: "Does speed affect search?",
        a: "Core Web Vitals are part of how Google evaluates page experience, and faster pages keep more visitors. I treat speed and technical SEO as one job.",
      },
    ],
  },
  "technical-seo-ai-search": {
    name: "Technical SEO & AI search",
    short: "Structured data, semantic markup and AI search readiness",
    title: "Technical SEO and AI search optimization",
    lead: "I handle technical SEO and AI/LLM search optimization: structured data, semantic markup and content architecture. At Business Innovation Group this work contributes to 10+ inbound leads a week.",
    metaDescription:
      "Technical SEO and AI search optimization from a developer: structured data, semantic HTML, hreflang, sitemaps and content architecture.",
    helps: [
      "Good content does not rank because of technical problems",
      "AI assistants and LLM search describe your product poorly or not at all",
      "Pages in different languages compete with each other in search",
    ],
    included: [
      {
        title: "Structured data",
        text: "Schema.org JSON-LD for organizations, people, FAQs, breadcrumbs and pages, generated from the same data the page shows.",
      },
      {
        title: "Semantic markup",
        text: "A clean heading hierarchy, landmarks and accessible HTML that search engines and assistants can parse.",
      },
      {
        title: "Content architecture",
        text: "Pages, internal links and URLs organized around real search intent.",
      },
      {
        title: "Multilingual SEO",
        text: "hreflang, x-default, canonical URLs and sitemaps that list every language.",
      },
    ],
    outcomes: [
      "No technical blockers to ranking",
      "Content that search engines and AI assistants can read and cite",
      "A structure that supports inbound leads",
    ],
    faq: [
      {
        q: "What is AI search optimization?",
        a: "Making a site easy for LLM-based assistants to read and cite: structured data, semantic markup, clear content architecture and plain answers to real questions.",
      },
      {
        q: "Can you guarantee rankings?",
        a: "Nobody honestly can. I remove the technical reasons a site does not rank and structure the content so search engines and assistants understand it.",
      },
    ],
  },
  "ai-features-openai": {
    name: "AI features (OpenAI)",
    short: "OpenAI-powered search and content processing inside a product",
    title: "AI feature development with the OpenAI API",
    lead: "I develop AI-powered features with the OpenAI API inside a production product, including intelligent document search and content processing.",
    metaDescription:
      "AI features with the OpenAI API: intelligent document search and content processing, built into a React and TypeScript product by a full-stack engineer.",
    helps: [
      "Users cannot find the right document with keyword search",
      "Content needs to be processed or summarized as part of a workflow",
      "You want an AI feature that fits the product, not a demo",
    ],
    included: [
      {
        title: "Intelligent document search",
        text: "Search that finds documents by meaning, not only by matching keywords.",
      },
      {
        title: "Content processing",
        text: "OpenAI-powered processing of text and documents inside the product's own workflow.",
      },
      {
        title: "Product integration",
        text: "AI features built into the existing React frontend and Node.js backend, with clear loading and error states.",
      },
      {
        title: "AI in my daily work",
        text: "I use GitHub Copilot, Cursor, ChatGPT and other assistants, and review everything they produce.",
      },
    ],
    outcomes: [
      "An AI feature that solves a real user task",
      "An integration that fits the product's interface and backend",
      "A clear view of what AI can and cannot do for the product",
    ],
    faq: [
      {
        q: "Which AI features have you shipped?",
        a: "At Business Innovation Group I develop AI-powered features with the OpenAI API, including intelligent document search and content processing.",
      },
      {
        q: "Do you use AI tools when you code?",
        a: "Yes: GitHub Copilot, Cursor, ChatGPT and other assistants. They speed up routine work, and I stay responsible for reviewing and understanding the code they suggest.",
      },
    ],
  },
};
