import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { rssFeed } from "@/lib/rss";
import type { Locale } from "./config";
import { getContent } from "./content";

export function feedResponse(locale: Locale) {
  const c = getContent(locale);
  const abs = (p: string) => `${site.url}${p}`;
  const xml = rssFeed({
    title: c.t.blog.feedTitle,
    description: c.t.blog.lead,
    url: abs(c.href("/blog")),
    self: abs(c.href("/blog/feed.xml")),
    language: locale,
    items: posts.map((p) => ({
      title: p[locale].title,
      description: p[locale].description,
      url: abs(c.href(`/blog/${p.slug}`)),
      date: p.updated ?? p.date,
      category: c.t.blog.categories[p.category],
    })),
  });
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
