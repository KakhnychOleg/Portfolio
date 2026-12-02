import type { Faq } from "@/content/types";

const CONTEXT = "https://schema.org";

export interface PersonInput {
  /** Site origin, e.g. "https://example.com"; the person's @id hangs off it. */
  url: string;
  name: string;
  jobTitle: string;
  description: string;
  /** Absolute URL of the photo. */
  image: string;
  email: string;
  telephone: string;
  sameAs: readonly string[];
  knowsAbout: readonly string[];
  worksFor: string;
  alumniOf: string;
}

/** Stable @id of the person, so every page can point at the same entity. */
export const personId = (origin: string) => `${origin}/#person`;

export function person(p: PersonInput) {
  return {
    "@context": CONTEXT,
    "@type": "Person",
    "@id": personId(p.url),
    name: p.name,
    url: p.url,
    jobTitle: p.jobTitle,
    description: p.description,
    image: p.image,
    email: `mailto:${p.email}`,
    telephone: p.telephone,
    sameAs: [...p.sameAs],
    knowsAbout: [...p.knowsAbout],
    worksFor: { "@type": "Organization", name: p.worksFor },
    alumniOf: { "@type": "CollegeOrUniversity", name: p.alumniOf },
  };
}

export function webSite(s: { url: string; name: string; description: string; inLanguage: string }) {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": `${s.url}/#website`,
    url: s.url,
    name: s.name,
    description: s.description,
    inLanguage: s.inLanguage,
    author: { "@id": personId(s.url) },
  };
}

/** An inner page about the person's work, e.g. an expertise page. */
export function webPage(p: {
  url: string;
  name: string;
  description: string;
  inLanguage: string;
  origin: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": "WebPage",
    url: p.url,
    name: p.name,
    description: p.description,
    inLanguage: p.inLanguage,
    isPartOf: { "@id": `${p.origin}/#website` },
    about: { "@id": personId(p.origin) },
  };
}

/** A project page: the live site as a CreativeWork made by the person. */
export function creativeWork(w: {
  name: string;
  description: string;
  /** The live project. */
  url: string;
  /** The case page on this site. */
  page: string;
  image: string;
  keywords: readonly string[];
  inLanguage: string;
  origin: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": "CreativeWork",
    name: w.name,
    description: w.description,
    url: w.url,
    mainEntityOfPage: w.page,
    image: w.image,
    keywords: w.keywords.join(", "),
    inLanguage: w.inLanguage,
    creator: { "@id": personId(w.origin) },
  };
}

export function faqPage(items: Faq[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so content can't close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
