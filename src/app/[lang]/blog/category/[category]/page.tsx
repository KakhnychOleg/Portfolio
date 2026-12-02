import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryNav } from "@/components/blog/CategoryNav";
import { PostGrid } from "@/components/blog/PostCard";
import { PageHero } from "@/components/page/PageHero";
import { Contact } from "@/components/sections/Contact";
import { blogCategories, posts } from "@/content/blog";
import { isCategory, postCard } from "@/i18n/blog";
import { locales } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { fmt } from "@/lib/format";

type Props = PageProps<"/[lang]/blog/category/[category]">;

const used = blogCategories.filter((c) => posts.some((p) => p.category === c));

export function generateStaticParams() {
  return locales.flatMap((lang) => used.map((category) => ({ lang, category })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const { locale, t } = await contentFor(params);
  if (!isCategory(category)) notFound();
  return pageMetadata({
    locale,
    path: `/blog/category/${category}`,
    title: fmt(t.blog.categoryTitle, { category: t.blog.categories[category] }),
    description: t.blog.lead,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const content = await contentFor(params);
  if (!isCategory(category)) notFound();
  const list = posts.filter((p) => p.category === category);
  if (list.length === 0) notFound();
  const { t, href } = content;
  const name = t.blog.categories[category];
  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.blog, href: href("/blog") },
          { name, href: href(`/blog/category/${category}`) },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.blog.label}
        title={fmt(t.blog.categoryTitle, { category: name })}
        lead={t.blog.lead}
      />
      <section className="wrap blog-list" aria-label={name}>
        <CategoryNav content={content} current={category} />
        <PostGrid posts={list.map((p) => postCard(content, p))} />
      </section>
      <Contact content={content} />
    </main>
  );
}
