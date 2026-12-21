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
  /** A phone screenshot exists: /images/shots/<shot>-mobile.webp. */
  mobileShot?: boolean;
  /** Where the work was done, when the resume states it (an employer). */
  via?: string;
  /** Name of the main project this site is an affiliate of; shown folded into that row. */
  partOf?: string;
}

/** One row of the expertise accordion on the home page. */
export interface ExpertiseItem {
  name: string;
  text: string;
  list: string[];
  tags: string[];
  href: string;
  /** Caption under the visual. */
  cap: string;
  /** Screenshot slug for the visual; items without one show a code card. */
  shot?: string;
  code?: CodeCardKind;
}

export type CodeCardKind = "arch" | "cms" | "ai";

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
  /** Square portrait in /public/images/people, only with the person's consent. Initials until then. */
  photo?: string;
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

/** Copy for one expertise page. Structure (stack, related works, visual) lives in expertise.ts. */
export interface ExpertiseCopy {
  /** Menu label, 1–4 words. */
  name: string;
  /** One line for menus and cards, ≤ 70 characters. */
  short: string;
  /** H1 of the expertise page. */
  title: string;
  /** 1–2 sentences under the H1. */
  lead: string;
  /** ≤ 155 characters. */
  metaDescription: string;
  /** Exactly 3 situations where this expertise helps a team. */
  helps: string[];
  /** 4 items: what I do in this area. */
  included: TitledText[];
  /** Exactly 3 things a team has at the end. */
  outcomes: string[];
  /** 2 questions specific to this area. */
  faq: Faq[];
}
