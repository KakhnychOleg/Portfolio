export type Category = "saas" | "platform" | "ecommerce" | "corporate" | "care" | "freelance";

export interface Work {
  name: string;
  url: string;
  category: Category;
  summary: string;
  tags: string[];
  /** Screenshot slug: /images/shots/<shot>-desktop.webp and -mobile.webp. */
  shot?: string;
  /** Brand colour of the site, used for the glow behind the devices. */
  glow?: string;
  featured?: boolean;
  /** The site is down, parked or the domain lapsed: no link, no screenshot. */
  offline?: boolean;
  /** One row standing for several sites. */
  count?: number;
}

export interface Service {
  name: string;
  text: string;
  list: string[];
  tags: string[];
  /** Caption under the visual. */
  cap: string;
  /** Screenshot slug for the visual; services without one show a code card. */
  shot?: string;
}

export interface Channel {
  id: "tg" | "wa" | "vb" | "ph" | "ml";
  name: string;
  value: string;
  href: string;
}

export interface Step {
  name: string;
  text: string;
  list: string[];
}

export interface EngagementModel {
  badge: string;
  popular?: boolean;
  name: string;
  text: string;
  list: string[];
  cta: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Review {
  text: string;
  name: string;
  role: string;
  /** LinkedIn URL of the recommendation's author. */
  url: string;
}

export interface Figure {
  title: string;
  value: string;
  note: string;
  /** Rendered by the browser: the page's own Largest Contentful Paint. */
  live?: boolean;
}

export interface TitledText {
  title: string;
  text: string;
}

/** Copy for one service page. Structure (group, stack, related works) lives in catalog.ts. */
export interface ServiceCopy {
  /** Menu label, 1–4 words. */
  name: string;
  /** One line for menus and cards, ≤ 70 characters. */
  short: string;
  /** H1 of the service page. */
  title: string;
  /** 1–2 sentences under the H1. */
  lead: string;
  /** ≤ 155 characters. */
  metaDescription: string;
  /** Exactly 3 situations the client is in when they need this service. */
  pains: string[];
  /** 4–6 items: what the work includes. */
  included: TitledText[];
  /** Exactly 3 concrete things the client has at the end. */
  outcomes: string[];
  /** 2–3 questions specific to this service. */
  faq: Faq[];
}

export interface ServiceGroupCopy {
  name: string;
  /** One sentence for the services hub. */
  text: string;
}

export interface IndustryCopy {
  name: string;
  /** One line for menus and cards, ≤ 70 characters. */
  short: string;
  title: string;
  lead: string;
  metaDescription: string;
  /** 3–4 needs typical for the industry and how we meet them. */
  needs: TitledText[];
}

export type BlogCategory = "development" | "performance-seo" | "cms-ecommerce" | "business";

/** One language version of a blog post. */
export interface PostCopy {
  /** H1 and <title>, ≤ 70 characters. */
  title: string;
  /** Meta description, ≤ 155 characters. */
  description: string;
  /** Card text on the blog index, ≤ 220 characters. */
  excerpt: string;
  /**
   * Markdown. Use ## and ### headings (they build the table of contents), paragraphs, - lists,
   * 1. lists, **bold**, `code`, fenced code blocks, > quotes and links. Internal links are
   * locale-neutral paths such as /services/technical-seo; the renderer adds the language prefix.
   */
  body: string;
}

export interface Post {
  slug: string;
  category: BlogCategory;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  /** Service pages this post supports; the post is linked from them and links back. */
  services: import("./catalog").ServiceSlug[];
  en: PostCopy;
  uk: PostCopy;
}
