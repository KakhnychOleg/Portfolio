import type { Review } from "./types";

// Locale-neutral sections. Translated copy lives in content/<locale>/dictionary.ts.

export const stack: Record<string, [name: string, kind: string][]> = {
  Frontend: [
    ["React", "UI"],
    ["Next.js", "Framework"],
    ["TypeScript", "Language"],
    ["JavaScript", "Language"],
    ["Astro", "Framework"],
    ["Tailwind CSS", "Styling"],
    ["Webpack", "Build"],
  ],
  Backend: [
    ["Node.js", "Runtime"],
    ["Express", "API"],
    ["REST APIs", "Integration"],
    ["PHP", "Language"],
    ["MySQL", "Database"],
    ["OpenAI API", "AI"],
  ],
  "CMS & commerce": [
    ["Payload CMS", "Headless"],
    ["WordPress", "CMS"],
    ["WooCommerce", "Commerce"],
    ["Gutenberg", "Blocks"],
    ["Stripe", "Payments"],
    ["WayForPay", "Payments"],
  ],
  "Marketing & data": [
    ["Mautic", "CRM"],
    ["Plausible", "Analytics"],
    ["Google services", "Integration"],
    ["Structured data", "SEO"],
  ],
  Tooling: [
    ["Docker", "Containers"],
    ["Git", "Version control"],
    ["CI/CD", "Delivery"],
    ["Figma", "Design"],
  ],
};

/**
 * Real LinkedIn recommendations only. The section stays hidden while this array is empty.
 * Never invent entries.
 */
export const reviews: Review[] = [];

/** Tools Oleh is learning now (from the resume). Shown only as "learning", never as production experience. */
export const learning = [
  "Vitest",
  "Jest",
  "React Testing Library",
  "Playwright",
  "Zustand",
  "TanStack Query",
  "Redux Toolkit",
];
