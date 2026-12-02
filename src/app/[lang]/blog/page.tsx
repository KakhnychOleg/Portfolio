import type { Metadata } from "next";
import { CategoryNav } from "@/components/blog/CategoryNav";
import { PostCard, PostGrid } from "@/components/blog/PostCard";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { Contact } from "@/components/sections/Contact";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { postCard } from "@/i18n/blog";
import { localePath } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/blog">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  const meta = pageMetadata({
    locale,
    path: "/blog",
    title: t.blog.metaTitle,
    description: t.blog.lead,
  });
  return {
    ...meta,
    alternates: {
      ...meta.alternates,
      types: { "application/rss+xml": localePath(locale, "/blog/feed.xml") },
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const content = await contentFor(params);
  const { t, href } = content;
  const cards = posts.map((p) => postCard(content, p));
  const [first, ...rest] = cards;
  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.blog, href: href("/blog") },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.blog.label}
        title={t.blog.title}
        lead={t.blog.lead}
      />
      <section className="wrap blog-list" aria-label={t.blog.all}>
        <CategoryNav content={content} />
        {first && <PostCard post={first} featured />}
        <PostGrid posts={rest} />
      </section>
      <CtaBand
        title={t.blog.ctaTitle}
        button={t.ui.freeEstimate}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />
      <Contact content={content} />
    </main>
  );
}
