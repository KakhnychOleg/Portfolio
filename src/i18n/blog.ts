import { blogCategories, posts } from "@/content/blog";
import type { BlogCategory, Post } from "@/content/types";
import { fmt } from "@/lib/format";
import { readingTime } from "@/lib/markdown";
import type { Locale } from "./config";
import type { Content } from "./content";

export interface PostCardData {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  date: string;
  dateLabel: string;
  minutes: string;
}

export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "uk" ? "uk-UA" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function postCard(c: Content, post: Post): PostCardData {
  const copy = post[c.locale];
  return {
    slug: post.slug,
    href: c.href(`/blog/${post.slug}`),
    title: copy.title,
    excerpt: copy.excerpt,
    category: post.category,
    categoryLabel: c.t.blog.categories[post.category],
    date: post.updated ?? post.date,
    dateLabel: formatDate(post.updated ?? post.date, c.locale),
    minutes: fmt(c.t.blog.minRead, { n: readingTime(copy.body) }),
  };
}

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Same category first, then posts sharing a service, never the post itself. */
export function relatedPosts(post: Post, limit = 3): Post[] {
  const score = (p: Post) =>
    (p.category === post.category ? 2 : 0) +
    p.services.filter((s) => post.services.includes(s)).length;
  return posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.date.localeCompare(a.p.date))
    .slice(0, limit)
    .map((x) => x.p);
}

export const postsForService = (slug: string) =>
  posts.filter((p) => p.services.includes(slug as never));

export const isCategory = (s: string): s is BlogCategory =>
  (blogCategories as string[]).includes(s);
