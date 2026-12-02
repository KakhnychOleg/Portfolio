import { site } from "@/content/site";
import { person, webSite } from "@/lib/json-ld";
import type { Content } from "./content";

export const absolute = (path: string) => `${site.url}${path === "/" ? "" : path}` || site.url;

/** Oleh as a Person, in the page's language. */
export function personSchema(content: Content) {
  return person({
    url: site.url,
    name: site.person.name,
    jobTitle: site.person.jobTitle,
    description: content.t.meta.description,
    image: absolute(site.person.photo),
    email: site.email,
    telephone: site.phone,
    sameAs: [site.linkedin, site.github, `https://t.me/${site.telegram}`],
    knowsAbout: site.person.knowsAbout,
    worksFor: site.person.worksFor,
    alumniOf: site.person.alumniOf,
  });
}

export function webSiteSchema(content: Content) {
  return webSite({
    url: site.url,
    name: site.name,
    description: content.t.meta.description,
    inLanguage: content.locale,
  });
}
