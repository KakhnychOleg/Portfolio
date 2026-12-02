import { serviceSlugs } from "@/content/catalog";
import { site } from "@/content/site";
import { professionalService } from "@/lib/json-ld";
import type { Content } from "./content";

export const organizationId = `${site.url}/#organization`;

/** The studio as a ProfessionalService, with every service page as an offer, in the page's language. */
export function organization(content: Content) {
  return professionalService(
    {
      name: site.name,
      url: site.url,
      description: content.t.meta.description,
      email: site.email,
      phone: site.phone,
      areaServed: site.areaServed,
      founder: site.founder,
      sameAs: [site.linkedin, site.github],
      inLanguage: content.locale,
    },
    serviceSlugs.map((slug) => ({
      name: content.services[slug].name,
      description: content.services[slug].lead,
      url: `${site.url}${content.href(`/services/${slug}`)}`,
    })),
  );
}

export const absolute = (path: string) => `${site.url}${path === "/" ? "" : path}` || site.url;
