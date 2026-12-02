import type { MetadataRoute } from "next";
import { expertiseSlugs } from "@/content/expertise";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { localePath, locales } from "@/i18n/config";
import { caseWorks, workSlug } from "@/lib/works";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.9 },
  { path: "/work", priority: 0.9 },
  ...caseWorks(works).map((w) => ({ path: `/work/${workSlug(w)}`, priority: 0.6 })),
  { path: "/expertise", priority: 0.8 },
  ...expertiseSlugs.map((s) => ({ path: `/expertise/${s}`, priority: 0.7 })),
  { path: "/process", priority: 0.5 },
  { path: "/faq", priority: 0.5 },
  { path: "/contact", priority: 0.8 },
];

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** Every page in every locale, each with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: abs(localePath(locale, path)) || site.url,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, abs(localePath(l, path))])),
      },
    })),
  );
}
