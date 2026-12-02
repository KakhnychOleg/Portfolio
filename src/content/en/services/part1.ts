import type { ServiceSlug } from "../../catalog";
import type { ServiceCopy } from "../../types";

type Part1Slug =
  | "corporate-websites"
  | "landing-pages"
  | "multilingual-websites"
  | "figma-to-code"
  | "frontend-development"
  | "web-applications"
  | "saas-development"
  | "progressive-web-apps"
  | "api-integrations"
  | "ai-integration"
  | "ecommerce-development"
  | "woocommerce-development"
  | "payment-integration"
  | "wordpress-development"
  | "headless-cms"
  | "cms-migration";

// Service pages, part 1: web, apps, commerce and CMS. Facts only from sections.ts, faq.ts and works.ts.
export const servicesPart1 = {
  "corporate-websites": {
    name: "Corporate websites",
    short: "Company websites that build trust and bring in qualified leads",
    title: "Corporate website development that wins trust",
    lead: "A fast, clear company website that explains what you do, earns trust quickly and turns visitors into inquiries. Built on Next.js, Astro or WordPress, with SEO in place from launch.",
    metaDescription:
      "Corporate website development on Next.js, Astro or WordPress. Fast, SEO built in, multilingual-ready. Fixed written estimate and milestones you review.",
    pains: [
      "Your current site looks dated and makes the company seem smaller than it is",
      "Prospects read a page or two and leave without getting in touch",
      "Every text change needs a developer, so the site is always out of date",
    ],
    included: [
      {
        title: "Structure and messaging",
        text: "Pages built around your services and the questions buyers ask before they call.",
      },
      {
        title: "Your design, built to spec",
        text: "Responsive layouts from your Figma files, tested on phones, tablets and desktops.",
      },
      {
        title: "Editable content",
        text: "A CMS with reusable blocks, so your team adds pages and updates texts without a developer.",
      },
      {
        title: "Speed and technical SEO",
        text: "Lighthouse 90+ as the target, structured data, clean URLs and a sitemap from day one.",
      },
      {
        title: "Forms and analytics",
        text: "Contact forms connected to your email or CRM, plus analytics that show which pages bring leads.",
      },
      {
        title: "Launch and handover",
        text: "Deployment, a short guide for editors and documentation for whoever maintains the site next.",
      },
    ],
    outcomes: [
      "A site that presents the company at its real level, on every screen",
      "Clear paths from every page to a call, a form or a message",
      "Content your team updates without waiting for a developer",
    ],
    faq: [
      {
        q: "Can you work with our existing brand and design?",
        a: "Yes. We implement your Figma designs or follow your brand guidelines. We focus on development, so if you have no design yet, we can work with a designer of your choice.",
      },
      {
        q: "Next.js or WordPress for a corporate site?",
        a: "WordPress suits teams that want a familiar editor and a wide choice of plugins. Next.js or Astro suits sites where speed, security and custom features matter most. We recommend one in the estimate and explain why.",
      },
      {
        q: "Can we update the website ourselves after launch?",
        a: "Yes. Content lives in a CMS with blocks your team can reuse on new pages. You get a short guide for editors, so routine changes never wait for a developer.",
      },
    ],
  },
  "landing-pages": {
    name: "Landing pages",
    short: "Fast landing pages built to turn paid traffic into leads",
    title: "Landing page development for campaigns that convert",
    lead: "A focused page for one offer: quick to load, clear to read and wired to your analytics and CRM. Typical delivery takes 1–2 weeks, so your campaign starts on schedule.",
    metaDescription:
      "Landing page development on Astro, Next.js or WordPress. Fast loading, conversion tracking, A/B tests and CRM forms. Typical delivery in 1–2 weeks.",
    pains: [
      "You pay for ads, but the traffic lands on a slow page that doesn't convert",
      "A campaign launches soon and your site has no page for the offer",
      "You can't tell which headline, form or channel actually brings leads",
    ],
    included: [
      {
        title: "Build from your design",
        text: "Accurate implementation of your Figma layout, responsive on every screen size.",
      },
      {
        title: "Speed for paid traffic",
        text: "Lightweight pages that load fast on mobile networks, so you don't pay for visitors who leave early.",
      },
      {
        title: "Forms and CRM",
        text: "Lead forms connected to your CRM or email, with validation and spam protection.",
      },
      {
        title: "Conversion tracking",
        text: "Events in Plausible or Google Analytics for every form and button that matters.",
      },
      {
        title: "A/B tests",
        text: "Variants of headlines, offers or sections, set up so you compare results on real data.",
      },
      {
        title: "Consent and age gates",
        text: "Cookie consent on every page and age gates where your market requires them.",
      },
    ],
    outcomes: [
      "A live page ready for your campaign start date",
      "Every lead tracked back to its source",
      "A page you can copy for the next offer without starting over",
    ],
    faq: [
      {
        q: "Can you build several landing pages from one template?",
        a: "Yes. We build the page from reusable sections, so new variants for other offers, markets or languages take far less time than the first one.",
      },
      {
        q: "Can the landing page live on our existing domain?",
        a: "Yes. It can sit on a subdomain, inside your current site or on a separate domain. We agree the option in the estimate and set up tracking and forms either way.",
      },
      {
        q: "Do you build pages for iGaming campaigns?",
        a: "Yes. We have built iGaming and lead-generation promo pages with age gates and cookie consent. You define the legal requirements for your markets, and we implement them exactly.",
      },
    ],
  },
  "multilingual-websites": {
    name: "Multilingual websites",
    short: "Websites in several languages, set up correctly for search",
    title: "Multilingual website development for new markets",
    lead: "One website, several languages, each indexed properly and easy for your team to edit. We set up hreflang, localized URLs and a translation workflow, so every market gets a page search engines can find.",
    metaDescription:
      "Multilingual website development on Next.js or Astro: hreflang, localized URLs, translation workflow and SEO per language. Built for international markets.",
    pains: [
      "Your site is in one language, but your buyers are in several countries",
      "Translated pages exist, but Google shows the wrong language version",
      "Adding a language means copying pages by hand and keeping them in sync",
    ],
    included: [
      {
        title: "Language structure",
        text: "Localized URLs per language or market, chosen to fit your SEO plans and how your team works.",
      },
      {
        title: "hreflang and sitemaps",
        text: "Correct hreflang tags and per-language sitemaps, so search engines show the right version.",
      },
      {
        title: "Translation workflow",
        text: "A CMS setup where translators edit their language without touching the layout or other locales.",
      },
      {
        title: "Localized details",
        text: "Dates, currencies, forms and legal pages adapted per market, not only translated text.",
      },
      {
        title: "Smart language switcher",
        text: "Visitors switch language and stay on the same page, instead of landing on the homepage.",
      },
      {
        title: "Speed in every locale",
        text: "Static or cached pages for each language, so every market gets the same fast experience.",
      },
    ],
    outcomes: [
      "Each language version indexed and shown to the right audience",
      "A simple, documented process for adding the next language",
      "One codebase and one design for all your markets",
    ],
    faq: [
      {
        q: "Do you translate the content?",
        a: "Translation stays with you or your translators. We build the structure and workflow and load the texts. We have shipped sites in English, Polish, Dutch, French, Hungarian and Turkish, so layouts are tested on real languages.",
      },
      {
        q: "Separate domains or one domain with language folders?",
        a: "Both work. Folders on one domain are simpler to run and build authority in one place. Country domains make sense for strong local brands. We recommend one based on your markets and explain the trade-offs.",
      },
      {
        q: "Can you add languages to our existing site?",
        a: "Usually, yes. We review how the current site is built and propose the least disruptive route: adding locales to the current setup, or rebuilding templates where that is cheaper in the long run.",
      },
    ],
  },
  "figma-to-code": {
    name: "Figma to code",
    short: "Your Figma designs built as fast, responsive, reusable code",
    title: "Figma to code: pixel-perfect, responsive builds",
    lead: "You have the design. We turn it into clean, accessible components that look right on every screen and are easy to extend. What your designer approved is what goes live.",
    metaDescription:
      "Figma to code: pixel-perfect, responsive builds in React, Next.js or WordPress with reusable components, accessibility and Lighthouse 90+ as the target.",
    pains: [
      "Your designer finished the mockups and you need a developer who respects them",
      "A previous build drifted from the design and broke on smaller screens",
      "Each new page takes as long as the first because nothing is reusable",
    ],
    included: [
      {
        title: "Design file review",
        text: "We check the Figma file before starting and flag missing states, breakpoints or edge cases.",
      },
      {
        title: "Component library",
        text: "Buttons, cards and sections built once as reusable components, then used across all pages.",
      },
      {
        title: "Responsive layouts",
        text: "Layouts that hold up between breakpoints too, tested on phones, tablets and desktops.",
      },
      {
        title: "Accessibility basics",
        text: "Semantic markup, keyboard navigation and contrast checks built into each component.",
      },
      {
        title: "Animation and interactions",
        text: "Hover states, transitions and scroll animations as designed, without slowing the page.",
      },
      {
        title: "The stack you need",
        text: "React, Next.js, Tailwind CSS or a WordPress theme, depending on where the code will live.",
      },
    ],
    outcomes: [
      "A build that matches the approved design on every screen",
      "Reusable components that make the next page faster to ship",
      "Clean code your team or the next developer can extend",
    ],
    faq: [
      {
        q: "What if the design has no mobile version?",
        a: "We adapt the desktop design for mobile using its own components and spacing, then show you the result before we continue. For complex pages we recommend your designer reviews the mobile layout.",
      },
      {
        q: "Do you design websites too?",
        a: "Our focus is implementation. We work from your Figma files or alongside your designer. Small gaps, such as missing states or empty screens, we solve in the existing style and show you for approval.",
      },
      {
        q: "Do you work with design studios and freelancers?",
        a: "Yes. We implement designs for studios and freelance designers, under NDA if needed, and talk only to you or directly to your client, as you prefer.",
      },
    ],
  },
  "frontend-development": {
    name: "Frontend development",
    short: "React and Next.js frontends that stay fast as the product grows",
    title: "React and Next.js frontend development",
    lead: "Interfaces for products that grow: typed, tested and organized so new features don't slow down the team or the app. We have led the frontend of a Swiss SaaS product since 2024.",
    metaDescription:
      "Frontend development with React, Next.js and TypeScript: scalable architecture, automated tests, accessibility and fast Core Web Vitals for SaaS products.",
    pains: [
      "Your frontend grew fast and every new feature now breaks something else",
      "The app feels slow, and users notice it before your team does",
      "You need senior React skills now, but hiring takes months",
    ],
    included: [
      {
        title: "Architecture review",
        text: "An audit of structure, state and dependencies, with a plan of what to fix first and why.",
      },
      {
        title: "Typed components",
        text: "TypeScript and reusable components that make changes safer and code review faster.",
      },
      {
        title: "Automated tests",
        text: "Tests for the logic and flows that matter most, so releases stop causing regressions.",
      },
      {
        title: "Performance work",
        text: "Bundle size, rendering and loading tuned against Core Web Vitals, not guesswork.",
      },
      {
        title: "API data layer",
        text: "Clean data handling over your REST APIs, with loading, error and empty states covered.",
      },
      {
        title: "Accessibility",
        text: "Keyboard support, semantic markup and screen-reader checks on the key flows.",
      },
    ],
    outcomes: [
      "A frontend that ships new features without breaking old ones",
      "Faster pages and interactions your users can feel",
      "Code and docs another engineer can pick up quickly",
    ],
    faq: [
      {
        q: "Can you join our existing codebase?",
        a: "Yes. We work in your repository, follow your conventions and review process, and start with small tasks to learn the code before taking on larger ones.",
      },
      {
        q: "Do you work on the backend too?",
        a: "We build Node.js and REST API layers that serve the frontend. For larger backend systems we work alongside your backend team and agree on the API contract early.",
      },
      {
        q: "Next.js or a single-page React app?",
        a: "Next.js fits products with public pages that need SEO and fast first loads. A single-page app fits tools behind a login. Many products use both, and we recommend what suits yours.",
      },
    ],
  },
  "web-applications": {
    name: "Web applications",
    short: "Custom web apps, dashboards and portals that replace manual work",
    title: "Custom web application development",
    lead: "Dashboards, client portals and internal tools built around how your business actually works. React and TypeScript on the frontend, Node.js and REST APIs behind it, delivered in milestones you review.",
    metaDescription:
      "Custom web application development with React, TypeScript and Node.js: dashboards, client portals, configurators and internal tools. Fixed estimate.",
    pains: [
      "Your team runs key processes in spreadsheets and email threads",
      "Off-the-shelf tools almost fit, and your team patches the gaps by hand",
      "Clients ask for a portal to see their data instead of calling you",
    ],
    included: [
      {
        title: "Scope and milestones",
        text: "A written scope split into milestones, each one a working piece you can test.",
      },
      {
        title: "Interface and logic",
        text: "Forms, tables, filters and configurators built in React with TypeScript.",
      },
      {
        title: "Backend and APIs",
        text: "Node.js services and REST APIs for your data, user roles and business rules.",
      },
      {
        title: "Integrations",
        text: "Connections to payments, CRMs, document generators and other services you use.",
      },
      {
        title: "Roles and access",
        text: "User accounts, permissions and admin controls for the people who run the app.",
      },
      {
        title: "Testing and handover",
        text: "Automated tests on key flows, deployment and documentation of the code.",
      },
    ],
    outcomes: [
      "A working tool that removes manual steps from your process",
      "A documented codebase ready for further development",
      "A clear plan for the next features",
    ],
    faq: [
      {
        q: "What kind of web apps have you built?",
        a: "Among others: a configurator in React with an API integration that generates PDF documents for LedgerPeek, and an online school with payments, discounts and subscription-based course access for NovaSnap.",
      },
      {
        q: "Can we start with a small first version?",
        a: "Yes, and we usually recommend it. We agree the smallest version that solves the main problem, launch it, and add features based on real use.",
      },
      {
        q: "How do you handle changes in scope?",
        a: "Changes are normal. We estimate each one in writing before doing it, so you decide what goes in now and what waits for the next milestone.",
      },
    ],
  },
  "saas-development": {
    name: "SaaS development",
    short: "SaaS products built to launch, take payments and grow",
    title: "SaaS development from first version to growth",
    lead: "From first version to a product with paying users: accounts, subscriptions, dashboards and a marketing site that brings sign-ups. Built by an engineer who works on a live SaaS product every day.",
    metaDescription:
      "SaaS development with React, Next.js, TypeScript and Stripe: MVPs, subscriptions, user accounts, dashboards and marketing sites. Fixed scope.",
    pains: [
      "You have a SaaS idea and need a first version in front of users soon",
      "Billing, onboarding and roles in your product are held together by workarounds",
      "The product grew and new features now take far longer than they should",
    ],
    included: [
      {
        title: "MVP scope",
        text: "We cut the idea down to the features users will pay for first and fix them in the estimate.",
      },
      {
        title: "Accounts and roles",
        text: "Sign-up, login, teams and permissions, built so you can add plans and roles later.",
      },
      {
        title: "Subscriptions and billing",
        text: "Stripe subscriptions, trials, plan changes and invoices, kept in sync through webhooks.",
      },
      {
        title: "Product interface",
        text: "The core screens of your product in React and TypeScript, with tests on the key flows.",
      },
      {
        title: "Marketing site",
        text: "A fast, multilingual-ready site with technical SEO, so people find the product and sign up.",
      },
      {
        title: "Development after launch",
        text: "Monthly work on features and fixes, or a dedicated engineer inside your team.",
      },
    ],
    outcomes: [
      "A working product with real users and real billing",
      "A codebase ready for the next features, not a throwaway prototype",
      "A marketing site that turns search traffic into sign-ups",
    ],
    faq: [
      {
        q: "Have you worked on SaaS products before?",
        a: "Yes. We lead the frontend of a SaaS product with 3,000+ monthly active users and worked on the multilingual SoloDesk website. On Admintech we built new integrations, reworked user logic and added automated tests.",
      },
      {
        q: "How long does a SaaS first version take?",
        a: "Most first versions take from 2–3 months, depending on scope. We agree the feature list and milestones in writing before starting, so you know what launches when.",
      },
      {
        q: "Do you handle hosting and deployment?",
        a: "Yes. We set up deployment and monitoring on hosting that fits your product and document it, so your team can release without depending on us.",
      },
    ],
  },
  "progressive-web-apps": {
    name: "Progressive web apps",
    short: "Web apps that install on phones and feel like native apps",
    title: "Progressive web app development for mobile users",
    lead: "One app that runs in the browser, installs to the home screen and stays usable on weak connections. You reach iPhone and Android users without paying for two native apps.",
    metaDescription:
      "Progressive web app (PWA) development with React: installable, mobile-first, offline-ready where it matters. iPhone and Android users, one codebase.",
    pains: [
      "Most of your users are on phones, but your web app feels like a desktop site",
      "Two native apps would cost more than your budget or timeline allows",
      "Users lose their work or see errors when the connection drops",
    ],
    included: [
      {
        title: "Mobile-first interface",
        text: "Touch-friendly layouts, large tap targets and navigation that works with one hand.",
      },
      {
        title: "Install to home screen",
        text: "A web app manifest, icons and install prompts, so users add it like any other app.",
      },
      {
        title: "Offline support",
        text: "Service workers that cache key screens and data, so core features work on bad connections.",
      },
      {
        title: "Fast loading",
        text: "Small bundles and smart caching, so the app opens quickly even on mid-range phones.",
      },
      {
        title: "Updates without app stores",
        text: "New versions go live as soon as you deploy, with no store review in between.",
      },
    ],
    outcomes: [
      "One app for phones, tablets and desktops",
      "An app on the home screen without app store releases",
      "Core features that keep working on weak connections",
    ],
    faq: [
      {
        q: "What can't a PWA do?",
        a: "Some device features are limited, especially on iPhone: certain background tasks, some sensors and a listing in app stores. We check your feature list against these limits before the estimate, so there are no surprises later.",
      },
      {
        q: "Can you turn our existing web app into a PWA?",
        a: "Often, yes. We add the manifest, service worker and offline handling to your current app and fix mobile layout issues along the way. A short audit shows how much work that takes.",
      },
    ],
  },
  "api-integrations": {
    name: "API integrations",
    short: "Connect your site to CRMs, payments and the services you use",
    title: "API integration services for websites and apps",
    lead: "Your website, CRM, payments and internal tools sharing data automatically. We build integrations with REST APIs and webhooks, with logging and error handling, so nothing gets lost quietly.",
    metaDescription:
      "API integration services: REST APIs, webhooks and Node.js middleware connecting your website or app to CRMs, payment systems and document generators.",
    pains: [
      "Your team copies data between the website, the CRM and spreadsheets by hand",
      "An integration fails silently and you find out when a customer complains",
      "A partner offers an API, but nobody on your side has time to connect it",
    ],
    included: [
      {
        title: "Integration plan",
        text: "We map which data moves where, when, and what happens if a service is down.",
      },
      {
        title: "REST APIs and webhooks",
        text: "Connections to third-party services, built in Node.js with retries and validation.",
      },
      {
        title: "Your own API",
        text: "Endpoints for your app or partners, documented so other developers can use them.",
      },
      {
        title: "Data sync",
        text: "Orders, leads, users or documents kept in sync between systems on schedule or in real time.",
      },
      {
        title: "Monitoring and logs",
        text: "Errors are logged and reported, so failures get fixed before they cost you customers.",
      },
    ],
    outcomes: [
      "Fewer manual steps between your systems",
      "Integrations that report errors instead of failing silently",
      "Documentation of every connection and how to change it",
    ],
    faq: [
      {
        q: "Which services can you integrate?",
        a: "Anything with a documented API: CRMs, payment providers, email and marketing tools, Google services, document generators. For LedgerPeek we built an API integration that generates PDF documents.",
      },
      {
        q: "What if the service has no API?",
        a: "We look for alternatives: webhooks, data exports or an official connector. If none is reliable, we tell you before you pay for an integration that would keep breaking.",
      },
    ],
  },
  "ai-integration": {
    name: "AI integration",
    short: "OpenAI-powered search, summaries and assistants in your product",
    title: "OpenAI integration for search, content and assistants",
    lead: "Add AI where it saves your users time: search that understands questions, automatic summaries and assistants that answer from your own content. Built on the OpenAI API, inside the product you already have.",
    metaDescription:
      "AI integration with the OpenAI API: semantic search over documents, content processing and summaries, and assistants inside your web app or website.",
    pains: [
      "Users can't find answers in your documents because search only matches exact words",
      "Your team spends hours sorting, tagging or summarizing content by hand",
      "You want AI in your product, not a demo that breaks on real data",
    ],
    included: [
      {
        title: "Use case check",
        text: "We pick the feature where AI clearly saves time and test it on your real data first.",
      },
      {
        title: "Semantic search",
        text: "Embeddings over your documents, so users find answers by meaning, not exact keywords.",
      },
      {
        title: "Content processing",
        text: "Summaries, classification and data extraction for documents, articles or user input.",
      },
      {
        title: "In-app assistants",
        text: "Assistants that answer from your content and show their sources, inside your interface.",
      },
      {
        title: "Cost and data controls",
        text: "Limits, caching and clear rules on what data goes to the API and what is stored.",
      },
      {
        title: "Answer quality checks",
        text: "A set of real questions to check answers before launch and after every change.",
      },
    ],
    outcomes: [
      "An AI feature working inside your product, on your data",
      "Predictable API costs and documented data handling",
      "A setup you can extend to the next use case",
    ],
    faq: [
      {
        q: "Have you built AI features for real products?",
        a: "Yes. We have shipped OpenAI-powered features in a production product, including intelligent document search and content processing.",
      },
      {
        q: "What data is sent to OpenAI?",
        a: "Only what the feature needs. We agree in writing which data goes to the API, strip what isn't required and document it, so you can answer your clients' questions with confidence.",
      },
      {
        q: "Can the AI give wrong answers?",
        a: "Yes, language models can be wrong. We reduce this by answering from your own content, showing sources and testing on real questions. Where decisions matter, a person stays in the loop.",
      },
    ],
  },
  "ecommerce-development": {
    name: "E-commerce development",
    short: "Online stores with fast checkout, payments and customer accounts",
    title: "E-commerce development for stores that sell",
    lead: "An online store your customers buy from quickly and your team runs without a developer. WooCommerce or a custom Next.js storefront, with Stripe or WayForPay payments and customer accounts built in.",
    metaDescription:
      "E-commerce development with WooCommerce or Next.js: product catalog, fast checkout, Stripe and WayForPay payments, subscriptions and customer accounts.",
    pains: [
      "Customers drop off at checkout and you don't know where or why",
      "Your store is slow on phones, and mobile shoppers leave before buying",
      "Orders, stock and discounts take too much manual work every day",
    ],
    included: [
      {
        title: "Catalog and filters",
        text: "Product pages, categories and filters that help buyers find the right item quickly.",
      },
      {
        title: "Checkout and payments",
        text: "A short checkout with Stripe, WayForPay or the provider your market needs.",
      },
      {
        title: "Customer accounts",
        text: "Order history, saved details and subscriptions in a clear personal account.",
      },
      {
        title: "Store management",
        text: "An admin your team uses for products, orders, discounts and content.",
      },
      {
        title: "Speed and SEO",
        text: "Fast product and category pages with structured data for search results.",
      },
      {
        title: "Sales analytics",
        text: "Tracking of views, carts and purchases, so you see where buyers drop off.",
      },
    ],
    outcomes: [
      "A store that is quick to buy from on any device",
      "Payments, orders and accounts that run without manual work",
      "Clear data on what sells and where buyers drop off",
    ],
    faq: [
      {
        q: "WooCommerce or a custom store?",
        a: "WooCommerce suits most catalogs and teams that already know WordPress. A custom Next.js storefront makes sense when you need unusual logic, top speed or a headless setup. We compare both for your case in the estimate.",
      },
      {
        q: "Can you redesign our existing store?",
        a: "Yes. For Polding Group we redesigned a WooCommerce store and added a customer account area. We keep products, orders and URLs in place and set up redirects wherever a page moves.",
      },
      {
        q: "Do you build subscriptions and paid access?",
        a: "Yes. For NovaSnap, an online school, we built payment systems, discounts and subscription-based access to courses.",
      },
    ],
  },
  "woocommerce-development": {
    name: "WooCommerce development",
    short: "WooCommerce stores, redesigns and custom features on WordPress",
    title: "WooCommerce development and custom store features",
    lead: "New WooCommerce stores, redesigns and custom features built on clean WordPress code. Fast pages, a checkout that works and an admin your team already knows.",
    metaDescription:
      "WooCommerce development: new stores, redesigns, customer accounts, custom checkout features and payment integrations, built on clean, fast WordPress code.",
    pains: [
      "Your WooCommerce store is slow and weighed down by too many plugins",
      "You need a feature that no plugin does quite right",
      "The store looks dated next to your competitors",
    ],
    included: [
      {
        title: "New store or redesign",
        text: "A new store or a redesign of your current one, keeping products, orders and customers.",
      },
      {
        title: "Custom theme",
        text: "A lightweight theme built for your catalog, with Gutenberg blocks and ACF for content.",
      },
      {
        title: "Custom features",
        text: "Product options, pricing rules, account areas and checkout changes coded in PHP.",
      },
      {
        title: "Payments and delivery",
        text: "Stripe, WayForPay and delivery options set up and tested end to end.",
      },
      {
        title: "Plugin cleanup",
        text: "Heavy or overlapping plugins replaced with lean code where it pays off.",
      },
      {
        title: "Speed tuning",
        text: "Caching, image optimization and query fixes for faster product and cart pages.",
      },
    ],
    outcomes: [
      "A faster store with fewer plugins to update",
      "Features that match how you sell, not how a plugin works",
      "An admin your team runs day to day without help",
    ],
    faq: [
      {
        q: "Can you add a customer account area?",
        a: "Yes. For Polding Group we redesigned the WooCommerce store and added a customer account area. We build account pages around what your customers need to see and do.",
      },
      {
        q: "Will the work interrupt our sales?",
        a: "No. We work on a staging copy, keep URLs and product data, and move changes to the live store in a planned window. Your store keeps taking orders while we work.",
      },
    ],
  },
  "payment-integration": {
    name: "Payment integration",
    short: "Stripe and WayForPay payments, subscriptions and webhooks",
    title: "Payment integration with Stripe and WayForPay",
    lead: "Payments that work on every device and stay in sync with your app: one-off purchases, subscriptions, discounts and access that turns on the moment a payment succeeds.",
    metaDescription:
      "Payment integration with Stripe and WayForPay: checkout, subscriptions, discounts, webhooks and access control for websites, online stores and web apps.",
    pains: [
      "Customers pay, but orders or access don't update without manual work",
      "You want subscriptions, but your setup only handles one-off payments",
      "You sell in Ukraine and abroad and need the right provider for each market",
    ],
    included: [
      {
        title: "Provider choice",
        text: "Stripe, WayForPay or both, chosen for your markets, currencies and business model.",
      },
      {
        title: "Checkout",
        text: "Hosted or embedded payment forms, tested on desktop and mobile.",
      },
      {
        title: "Subscriptions",
        text: "Plans, trials, upgrades, cancellations and handling of failed payments.",
      },
      {
        title: "Discounts and promo codes",
        text: "Coupons and discounts applied correctly to one-off and recurring payments.",
      },
      {
        title: "Webhooks and access",
        text: "Payment events update orders, accounts and access rights automatically.",
      },
      {
        title: "Testing and logs",
        text: "Test payments for every scenario and a log of every event, so support is easy.",
      },
    ],
    outcomes: [
      "Payments that update orders and access automatically",
      "Subscriptions with renewals, upgrades and cancellations handled",
      "A clear log of every payment event for support and accounting",
    ],
    faq: [
      {
        q: "Have you built subscription payments before?",
        a: "Yes. For NovaSnap we built payment systems, discounts and subscription-based access to courses. For MyTravelGirls we worked on subscriptions, access levels and payment systems.",
      },
      {
        q: "Will our site store card data?",
        a: "No. Card details go directly to the payment provider. Your site only receives the payment status and references, so card security stays on the provider's side.",
      },
      {
        q: "Can you add payments to an existing site or app?",
        a: "Yes. We connect the provider to your current checkout or app, add webhooks and test every scenario on a staging copy before going live.",
      },
    ],
  },
  "wordpress-development": {
    name: "WordPress development",
    short: "Custom WordPress sites your team can edit with ease",
    title: "Custom WordPress development without plugin bloat",
    lead: "WordPress sites with custom themes and Gutenberg blocks, built so your team edits content easily and the site stays fast. No page-builder bloat and no pile of plugins to babysit.",
    metaDescription:
      "Custom WordPress development: lightweight themes, Gutenberg blocks and ACF, fast loading and technical SEO. New sites, redesigns and support.",
    pains: [
      "Your WordPress site is slow and every update risks breaking something",
      "Editing a page means fighting a page builder or calling a developer",
      "The site runs on a theme that no longer fits your brand or needs",
    ],
    included: [
      {
        title: "Custom theme",
        text: "A lightweight theme coded for your design, without unused features slowing it down.",
      },
      {
        title: "Gutenberg blocks",
        text: "Reusable blocks for your sections, so editors build pages from approved pieces.",
      },
      {
        title: "ACF content models",
        text: "Structured fields for services, team, news or cases: easy to fill and hard to break.",
      },
      {
        title: "Speed and SEO",
        text: "Optimized images, caching and structured data, with Lighthouse 90+ as the target.",
      },
      {
        title: "Forms and integrations",
        text: "Forms, maps, CRM and analytics connected and tested before launch.",
      },
      {
        title: "Editor guide",
        text: "A short guide and handover, so your team is confident editing from launch day.",
      },
    ],
    outcomes: [
      "A fast WordPress site with few plugins to maintain",
      "Pages your team builds from ready-made blocks",
      "A theme you own and can extend",
    ],
    faq: [
      {
        q: "Do you use page builders like Elementor?",
        a: "We prefer custom Gutenberg blocks: they load faster and keep layouts consistent. If your team relies on a builder, we discuss the trade-offs and find a setup that stays lean.",
      },
      {
        q: "Can you build on a ready-made theme?",
        a: "Yes, when it fits. For Vyturio Progimnazija we refined a ready-made theme, filled in content and optimized it for search. For most business sites a custom theme pays off in speed and flexibility.",
      },
    ],
  },
  "headless-cms": {
    name: "Headless CMS",
    short: "Payload CMS with Next.js: easy editing, fast frontends",
    title: "Headless CMS development with Payload and Next.js",
    lead: "Your content in a clean, structured CMS and your site on a fast Next.js frontend. Editors get a simple admin, developers get typed content and visitors get speed.",
    metaDescription:
      "Headless CMS development with Payload CMS and Next.js: structured content models, reusable blocks, multilingual content and fast, SEO-ready frontends.",
    pains: [
      "Your content is locked in a CMS that slows the site and limits the design",
      "You publish to a website, an app and other channels from separate places",
      "Editors break layouts because the CMS has no structure",
    ],
    included: [
      {
        title: "Content modeling",
        text: "Collections and fields designed around your content, not around page layouts.",
      },
      {
        title: "Payload CMS setup",
        text: "A self-hosted admin with roles, drafts and media, on infrastructure you control.",
      },
      {
        title: "Next.js frontend",
        text: "Static and server-rendered pages for speed and SEO, fed by the CMS.",
      },
      {
        title: "Reusable blocks",
        text: "Page sections editors combine freely, while the design stays consistent.",
      },
      {
        title: "Multilingual content",
        text: "Localized fields and per-language publishing if you work in several markets.",
      },
      {
        title: "Content migration",
        text: "Your existing pages and media moved into the new structure.",
      },
    ],
    outcomes: [
      "An admin your editors find simple",
      "A fast frontend that is fully under your control",
      "Content you can reuse on the site, in apps and in other channels",
    ],
    faq: [
      {
        q: "Why Payload CMS?",
        a: "Payload is open source, written in TypeScript and self-hosted, so there are no per-seat fees and your content stays on your infrastructure. It fits naturally with Next.js. If another CMS suits you better, we'll say so.",
      },
      {
        q: "Is headless worth it for a small site?",
        a: "Not always. For a simple site, WordPress may be cheaper to run. Headless pays off when you need a custom design, top speed, several channels or several languages.",
      },
    ],
  },
  "cms-migration": {
    name: "CMS migration",
    short: "Move from Wix or an old CMS to WordPress without losing SEO",
    title: "CMS migration without losing content or traffic",
    lead: "Move from Wix or an outdated CMS to WordPress or a headless setup, with content, URLs and SEO data carried over. Your current site keeps working until the switch.",
    metaDescription:
      "CMS migration from Wix and other platforms to WordPress or headless: content moved, URLs mapped with 301 redirects, SEO data kept and design refreshed.",
    pains: [
      "You have outgrown Wix: it limits your design, speed and SEO",
      "You fear a move will cost you the search traffic you worked hard to get",
      "Content sits in an old CMS that nobody on the team wants to touch",
    ],
    included: [
      {
        title: "Migration audit",
        text: "An inventory of pages, media, forms and search traffic worth protecting, before anything moves.",
      },
      {
        title: "Content transfer",
        text: "Pages, posts, images and metadata moved accurately, not retyped by hand.",
      },
      {
        title: "URL mapping",
        text: "Every old URL mapped to its new address with 301 redirects.",
      },
      {
        title: "SEO carried over",
        text: "Titles, descriptions, headings and structured data kept or improved.",
      },
      {
        title: "Design update",
        text: "An exact copy of your current look or a refresh, done in the same project.",
      },
      {
        title: "Launch checks",
        text: "Redirects, forms and Search Console checked right after the switch.",
      },
    ],
    outcomes: [
      "Your site on a platform you control and can extend",
      "Old links and search visitors sent to the right new pages",
      "Reusable elements that make new pages quick to add",
    ],
    faq: [
      {
        q: "Have you migrated sites from Wix before?",
        a: "Yes. Brillant Dental moved from Wix to WordPress with new pages and global reusable elements. Venus Med Clinic got an exact Wix-to-WordPress migration with SEO content preserved and a design update.",
      },
      {
        q: "Will we lose rankings after the migration?",
        a: "Some movement right after a migration is normal. We keep content, URLs and metadata, set 301 redirects and check Search Console after launch, which removes the usual technical causes of lost traffic.",
      },
      {
        q: "Will the site stay online during the migration?",
        a: "Yes. We build the new site on a staging copy and switch over when you approve it. Visitors see the old site until then.",
      },
    ],
  },
} satisfies Pick<Record<ServiceSlug, ServiceCopy>, Part1Slug>;
