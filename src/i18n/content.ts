import { notFound } from "next/navigation";
import { type ExpertiseSlug, expertiseSlugs } from "@/content/expertise";
import { type Dictionary, en } from "@/content/en/dictionary";
import { expertise as enExpertise } from "@/content/en/expertise";
import type { ExpertiseCopy, Work } from "@/content/types";
import { uk } from "@/content/uk/dictionary";
import { expertise as ukExpertise } from "@/content/uk/expertise";
import { workSummaries as ukWorks } from "@/content/uk/works";
import { type Locale, isLocale, localePath } from "./config";

export interface Content {
  locale: Locale;
  t: Dictionary;
  expertise: Record<ExpertiseSlug, ExpertiseCopy>;
  /** Localized summary for a project, falling back to the English one. */
  workSummary: (work: Work) => string;
  /** Path in this locale: href("/work") → "/ua/work" for Ukrainian. */
  href: (path?: string) => string;
}

const summaries: Record<Locale, Record<string, string>> = { en: {}, uk: ukWorks };

export function getContent(locale: Locale): Content {
  return {
    locale,
    t: locale === "uk" ? uk : en,
    expertise: locale === "uk" ? ukExpertise : enExpertise,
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

/** Expertise areas for menus, the hub page and the footer. */
export function expertiseList(c: Content) {
  return expertiseSlugs.map((slug) => ({
    slug,
    href: c.href(`/expertise/${slug}`),
    name: c.expertise[slug].name,
    short: c.expertise[slug].short,
  }));
}

export type ExpertiseList = ReturnType<typeof expertiseList>;
