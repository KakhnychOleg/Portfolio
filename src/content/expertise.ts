import type { CodeCardKind } from "./types";

// Locale-neutral structure of the expertise pages. Copy lives in content/<locale>/expertise.ts.

export const expertiseSlugs = [
  "frontend-architecture",
  "react-nextjs-apps",
  "astro-marketing-sites",
  "headless-cms",
  "wordpress-development",
  "performance-core-web-vitals",
  "technical-seo-ai-search",
  "ai-features-openai",
] as const;
export type ExpertiseSlug = (typeof expertiseSlugs)[number];

export interface ExpertiseMeta {
  /** Technologies shown as pills; names are not translated. */
  stack: string[];
  /** Live projects from works.ts shown as related work, by exact name. */
  works: string[];
  /** Screenshot slug for the hero and the home accordion. */
  shot?: string;
  /** Code card shown instead of a screenshot. */
  code?: CodeCardKind;
}

export const expertiseMeta: Record<ExpertiseSlug, ExpertiseMeta> = {
  "frontend-architecture": {
    stack: ["React", "TypeScript", "Astro", "Payload CMS"],
    works: ["SoloDesk", "LedgerPeek"],
    code: "arch",
  },
  "react-nextjs-apps": {
    stack: ["React", "Next.js", "TypeScript", "REST APIs"],
    works: ["LedgerPeek", "SoloDesk"],
    shot: "ledgerpeek",
  },
  "astro-marketing-sites": {
    stack: ["Astro", "React", "TypeScript", "i18n"],
    works: [
      "SoloDesk",
      "EZ Blockchain",
      "NVA Transportation",
      "Sauna Zeder",
      "Buro Creative Lab",
      "Clever Transco",
    ],
    shot: "solodesk",
  },
  "headless-cms": {
    stack: ["Payload CMS", "Astro", "WordPress", "ACF"],
    works: ["Brillant Dental", "Venus Med Clinic", "Philly News"],
    code: "cms",
  },
  "wordpress-development": {
    stack: ["WordPress", "PHP", "MySQL", "WooCommerce"],
    works: [
      "Polding Group",
      "Brillant Dental",
      "Venus Med Clinic",
      "Philly News",
      "Safarmes",
      "Mirkas",
    ],
    shot: "poldingroup",
  },
  "performance-core-web-vitals": {
    stack: ["Lighthouse", "Core Web Vitals", "Webpack", "Caching"],
    works: [
      "NVA Transportation",
      "Clever Transco",
      "Allis Trade",
      "New Energy",
      "Sauna Zeder",
      "Buro Creative Lab",
    ],
    shot: "saunazeder",
  },
  "technical-seo-ai-search": {
    stack: ["Schema.org", "Semantic HTML", "hreflang", "Sitemaps"],
    works: [
      "SoloDesk",
      "NVA Transportation",
      "Venus Med Clinic",
      "Vyturio Progimnazija",
      "Clever Transco",
    ],
    shot: "nvatransportation",
  },
  "ai-features-openai": {
    stack: ["OpenAI API", "Node.js", "React", "TypeScript"],
    works: [],
    code: "ai",
  },
};

export function isExpertiseSlug(value: string): value is ExpertiseSlug {
  return (expertiseSlugs as readonly string[]).includes(value);
}
