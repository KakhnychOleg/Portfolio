import { notFound } from "next/navigation";
import {
  type IndustrySlug,
  type ServiceGroup,
  type ServiceSlug,
  industrySlugs,
  serviceGroups,
  serviceMeta,
  serviceSlugs,
} from "@/content/catalog";
import { type Dictionary, en } from "@/content/en/dictionary";
import { serviceGroupCopy as enGroups } from "@/content/en/groups";
import { industries as enIndustries } from "@/content/en/industries";
import { servicesPart1 as en1 } from "@/content/en/services/part1";
import { servicesPart2 as en2 } from "@/content/en/services/part2";
import type { IndustryCopy, ServiceCopy, ServiceGroupCopy, Work } from "@/content/types";
import { uk } from "@/content/uk/dictionary";
import { serviceGroupCopy as ukGroups } from "@/content/uk/groups";
import { industries as ukIndustries } from "@/content/uk/industries";
import { servicesPart1 as uk1 } from "@/content/uk/services/part1";
import { servicesPart2 as uk2 } from "@/content/uk/services/part2";
import { workSummaries as ukWorks } from "@/content/uk/works";
import { type Locale, isLocale, localePath } from "./config";

export interface Content {
  locale: Locale;
  t: Dictionary;
  services: Record<ServiceSlug, ServiceCopy>;
  groups: Record<ServiceGroup, ServiceGroupCopy>;
  industries: Record<IndustrySlug, IndustryCopy>;
  /** Localized summary for a project, falling back to the English one. */
  workSummary: (work: Work) => string;
  /** Path in this locale: href("/services") → "/ua/services" for Ukrainian. */
  href: (path?: string) => string;
}

const services: Record<Locale, Record<ServiceSlug, ServiceCopy>> = {
  en: { ...en1, ...en2 },
  uk: { ...uk1, ...uk2 },
};

const summaries: Record<Locale, Record<string, string>> = { en: {}, uk: ukWorks };

export function getContent(locale: Locale): Content {
  return {
    locale,
    t: locale === "uk" ? uk : en,
    services: services[locale],
    groups: locale === "uk" ? ukGroups : enGroups,
    industries: locale === "uk" ? ukIndustries : enIndustries,
    workSummary: (work) => summaries[locale][work.name] ?? work.summary,
    href: (path = "/") => localePath(locale, path),
  };
}

/** Resolves the `[lang]` param; unknown values are a 404. */
export async function contentFor(params: Promise<{ lang: string }>): Promise<Content> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return getContent(lang);
}

/** Services grouped for menus, the hub page and the footer. */
export function serviceTree(c: Content) {
  return serviceGroups.map((group) => ({
    group,
    ...c.groups[group],
    items: serviceSlugs
      .filter((slug) => serviceMeta[slug].group === group)
      .map((slug) => ({
        slug,
        href: c.href(`/services/${slug}`),
        name: c.services[slug].name,
        short: c.services[slug].short,
      })),
  }));
}

export function industryList(c: Content) {
  return industrySlugs.map((slug) => ({
    slug,
    href: c.href(`/industries/${slug}`),
    name: c.industries[slug].name,
    short: c.industries[slug].short,
  }));
}

export type ServiceTree = ReturnType<typeof serviceTree>;
export type IndustryList = ReturnType<typeof industryList>;
