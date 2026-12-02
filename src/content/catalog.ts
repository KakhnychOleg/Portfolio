import type { Category } from "./types";

// Locale-neutral structure of the service catalogue and industries. Copy lives in content/<locale>/.

export const serviceGroups = ["web", "apps", "commerce", "growth", "support"] as const;
export type ServiceGroup = (typeof serviceGroups)[number];

export const serviceSlugs = [
  // Web development
  "corporate-websites",
  "landing-pages",
  "multilingual-websites",
  "figma-to-code",
  "frontend-development",
  // Web apps & SaaS
  "web-applications",
  "saas-development",
  "progressive-web-apps",
  "api-integrations",
  "ai-integration",
  // E-commerce & CMS
  "ecommerce-development",
  "woocommerce-development",
  "payment-integration",
  "wordpress-development",
  "headless-cms",
  "cms-migration",
  // Speed, SEO & growth
  "speed-optimization",
  "technical-seo",
  "ai-search-optimization",
  "web-accessibility",
  "analytics-and-tracking",
  // Support
  "website-maintenance",
  "bug-fixing",
  "project-takeover",
  "security-updates",
  "dedicated-developer",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export interface ServiceMeta {
  group: ServiceGroup;
  /** Technologies shown as pills; names are not translated. */
  stack: string[];
  /** Work categories whose projects are shown as related cases. */
  works: Category[];
  /** Screenshot slug for the hero of the service page. */
  shot?: string;
}

export const serviceMeta: Record<ServiceSlug, ServiceMeta> = {
  "corporate-websites": {
    group: "web",
    stack: ["Next.js", "Astro", "WordPress", "TypeScript"],
    works: ["corporate"],
    shot: "ezblockchain",
  },
  "landing-pages": {
    group: "web",
    stack: ["Astro", "Next.js", "WordPress", "A/B tests"],
    works: ["corporate", "freelance"],
    shot: "saunazeder",
  },
  "multilingual-websites": {
    group: "web",
    stack: ["Next.js", "Astro", "i18n", "hreflang"],
    works: ["saas", "corporate"],
    shot: "solodesk",
  },
  "figma-to-code": {
    group: "web",
    stack: ["Figma", "React", "Tailwind CSS", "CSS"],
    works: ["corporate"],
    shot: "ezblockchain",
  },
  "frontend-development": {
    group: "web",
    stack: ["React", "Next.js", "TypeScript", "Testing"],
    works: ["saas"],
    shot: "solodesk",
  },
  "web-applications": {
    group: "apps",
    stack: ["React", "TypeScript", "Node.js", "REST APIs"],
    works: ["saas", "platform"],
    shot: "ledgerpeek",
  },
  "saas-development": {
    group: "apps",
    stack: ["React", "Next.js", "TypeScript", "Stripe"],
    works: ["saas"],
    shot: "solodesk",
  },
  "progressive-web-apps": {
    group: "apps",
    stack: ["PWA", "React", "Service Workers", "Responsive"],
    works: ["platform"],
    shot: "novasnap",
  },
  "api-integrations": {
    group: "apps",
    stack: ["Node.js", "REST APIs", "Webhooks", "Express"],
    works: ["saas", "platform"],
    shot: "ledgerpeek",
  },
  "ai-integration": {
    group: "apps",
    stack: ["OpenAI API", "Node.js", "Embeddings", "TypeScript"],
    works: ["saas"],
  },
  "ecommerce-development": {
    group: "commerce",
    stack: ["WooCommerce", "Next.js", "Stripe", "WayForPay"],
    works: ["ecommerce", "platform"],
    shot: "poldingroup",
  },
  "woocommerce-development": {
    group: "commerce",
    stack: ["WooCommerce", "WordPress", "PHP", "ACF"],
    works: ["ecommerce"],
    shot: "poldingroup",
  },
  "payment-integration": {
    group: "commerce",
    stack: ["Stripe", "WayForPay", "Subscriptions", "Webhooks"],
    works: ["platform", "ecommerce"],
    shot: "novasnap",
  },
  "wordpress-development": {
    group: "commerce",
    stack: ["WordPress", "Gutenberg", "ACF", "PHP"],
    works: ["corporate", "care"],
    shot: "brillant",
  },
  "headless-cms": {
    group: "commerce",
    stack: ["Payload CMS", "Next.js", "TypeScript", "MongoDB"],
    works: ["saas"],
    shot: "solodesk",
  },
  "cms-migration": {
    group: "commerce",
    stack: ["Wix", "WordPress", "301 redirects", "SEO"],
    works: ["care"],
    shot: "brillant",
  },
  "speed-optimization": {
    group: "growth",
    stack: ["Core Web Vitals", "Lighthouse", "Image CDN", "Caching"],
    works: ["care", "saas"],
    shot: "nvatransportation",
  },
  "technical-seo": {
    group: "growth",
    stack: ["Schema.org", "Sitemaps", "hreflang", "Search Console"],
    works: ["care", "saas"],
    shot: "nvatransportation",
  },
  "ai-search-optimization": {
    group: "growth",
    stack: ["Structured data", "llms.txt", "Content architecture", "Schema.org"],
    works: ["saas"],
    shot: "solodesk",
  },
  "web-accessibility": {
    group: "growth",
    stack: ["WCAG 2.2", "axe-core", "ARIA", "Screen readers"],
    works: ["saas", "corporate"],
  },
  "analytics-and-tracking": {
    group: "growth",
    stack: ["Plausible", "Google Analytics", "Mautic", "Tag Manager"],
    works: ["saas", "corporate"],
  },
  "website-maintenance": {
    group: "support",
    stack: ["Monitoring", "Backups", "Updates", "Uptime"],
    works: ["care"],
    shot: "venusmed",
  },
  "bug-fixing": {
    group: "support",
    stack: ["WordPress", "React", "Next.js", "Debugging"],
    works: ["care"],
    shot: "venusmed",
  },
  "project-takeover": {
    group: "support",
    stack: ["Code audit", "Documentation", "Git", "CI/CD"],
    works: ["care"],
    shot: "nvatransportation",
  },
  "security-updates": {
    group: "support",
    stack: ["Updates", "Backups", "SSL", "Hardening"],
    works: ["care"],
  },
  "dedicated-developer": {
    group: "support",
    stack: ["React", "TypeScript", "Next.js", "Node.js"],
    works: ["saas"],
  },
};

export const industrySlugs = [
  "saas-fintech",
  "logistics",
  "healthcare",
  "energy",
  "education",
  "online-platforms",
  "hospitality",
] as const;
export type IndustrySlug = (typeof industrySlugs)[number];

/** Projects (by `Work.name`) that the founder actually delivered in each industry. */
export const industryWorks: Record<IndustrySlug, string[]> = {
  "saas-fintech": ["SoloDesk", "LedgerPeek", "Admintech", "Sprava Invest"],
  logistics: ["NVA Transportation", "GoAZ Freight", "Clever Transco"],
  healthcare: ["Brillant Dental", "Venus Med Clinic", "Picklinika", "Safarmes"],
  energy: ["Aviaoil", "UCOil", "New Energy"],
  education: ["NovaSnap", "Vyturio Progimnazija", "Overwatch-Clan"],
  "online-platforms": ["Cupidworld", "MyTravelGirls", "AfricaMatches", "LoveTripHub"],
  hospitality: ["Sauna Zeder", "Mirkas"],
};
