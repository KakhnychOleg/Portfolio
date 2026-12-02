import type { Metadata } from "next";
import { site } from "@/content/site";
import { type Locale, localeNames, localePath, locales } from "./config";

interface PageMeta {
  locale: Locale;
  /** Path without the locale prefix, e.g. "/expertise/headless-cms". */
  path: string;
  title?: string;
  description: string;
  /** Use the title as is, without the "| Oleh Kakhnych" template. */
  absoluteTitle?: boolean;
}

/** Canonical, hreflang alternates and Open Graph for one page in one locale. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle,
}: PageMeta): Metadata {
  const url = localePath(locale, path);
  const languages = Object.fromEntries(locales.map((l) => [l, localePath(l, path)]));
  return {
    ...(title ? { title: absoluteTitle ? { absolute: title } : title } : {}),
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: title ?? site.name,
      description,
      locale: localeNames[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeNames[l].og),
    },
    twitter: { card: "summary_large_image", title: title ?? site.name, description },
  };
}
