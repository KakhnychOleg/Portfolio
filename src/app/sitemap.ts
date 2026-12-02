import type { MetadataRoute } from "next";
import { blogCategories, posts } from "@/content/blog";
import { industrySlugs, serviceSlugs } from "@/content/catalog";
import { site } from "@/content/site";
import { localePath, locales } from "@/i18n/config";

const pages: { path: string; priority: number; lastModified?: string }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  ...serviceSlugs.map((s) => ({ path: `/services/${s}`, priority: 0.8 })),
  { path: "/industries", priority: 0.7 },
  ...industrySlugs.map((s) => ({ path: `/industries/${s}`, priority: 0.6 })),
  { path: "/work", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/process", priority: 0.6 },
  { path: "/faq", priority: 0.5 },
  { path: "/contact", priority: 0.7 },
  { path: "/blog", priority: 0.7 },
  ...blogCategories
    .filter((c) => posts.some((p) => p.category === c))
    .map((c) => ({ path: `/blog/category/${c}`, priority: 0.4 })),
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: 0.6,
    lastModified: p.updated ?? p.date,
  })),
];

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** Every page in every locale, each with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority, lastModified }) =>
    locales.map((locale) => ({
      url: abs(localePath(locale, path)) || site.url,
      changeFrequency: "monthly" as const,
      ...(lastModified ? { lastModified } : {}),
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, abs(localePath(l, path))])),
      },
    })),
  );
}
