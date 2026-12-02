import type { Faq } from "@/content/types";

export interface Offer {
  name: string;
  description: string;
  url?: string;
}

interface Brand {
  name: string;
  url: string;
  description: string;
  email: string;
  phone: string;
  areaServed: readonly string[];
  founder: { name: string; role: string };
  sameAs: readonly string[];
  /** Language of the page the schema is on, e.g. "en". */
  inLanguage?: string;
}

export function professionalService(brand: Brand, offers: Offer[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${brand.url}/#organization`,
    name: brand.name,
    url: brand.url,
    description: brand.description,
    email: brand.email,
    telephone: brand.phone,
    areaServed: [...brand.areaServed],
    founder: {
      "@type": "Person",
      name: brand.founder.name,
      jobTitle: brand.founder.role,
      sameAs: [...brand.sameAs],
    },
    knowsAbout: [
      "Web development",
      "Web application development",
      "Next.js",
      "React",
      "WordPress",
      "E-commerce",
      "Technical SEO",
      "Core Web Vitals",
      "Website maintenance",
    ],
    ...(brand.inLanguage ? { inLanguage: brand.inLanguage } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web development services",
      itemListElement: offers.map((o) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: o.name,
          description: o.description,
          ...(o.url ? { url: o.url } : {}),
        },
      })),
    },
  };
}

export function faqPage(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** A single service page: the offer and who provides it. */
export function serviceSchema(
  offer: Offer & { url: string },
  providerId: string,
  inLanguage: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offer.name,
    description: offer.description,
    url: offer.url,
    inLanguage,
    provider: { "@id": providerId },
  };
}

/** A blog article, published by the studio, written by the founder. */
export function blogPosting(a: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  inLanguage: string;
  author: { name: string; url: string };
  publisherId: string;
  section: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.headline,
    description: a.description,
    url: a.url,
    mainEntityOfPage: a.url,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: a.inLanguage,
    articleSection: a.section,
    author: { "@type": "Person", name: a.author.name, url: a.author.url },
    publisher: { "@id": a.publisherId },
  };
}

export function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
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
