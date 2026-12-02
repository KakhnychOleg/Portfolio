import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/blog/PostCard";
import { LinkCards } from "@/components/page/Blocks";
import { CtaBand } from "@/components/page/CtaBand";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { posts } from "@/content/blog";
import { site } from "@/content/site";
import { findPost, formatDate, postCard, relatedPosts } from "@/i18n/blog";
import { locales } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute, organizationId } from "@/i18n/schema";
import { fmt } from "@/lib/format";
import { blogPosting, breadcrumbList } from "@/lib/json-ld";
import { readingTime, renderMarkdown } from "@/lib/markdown";

type Props = PageProps<"/[lang]/blog/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => posts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await contentFor(params);
  const post = findPost(slug);
  if (!post) notFound();
  const copy = post[locale];
  const meta = pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: copy.title,
    description: copy.description,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [site.founder.name],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const content = await contentFor(params);
  const post = findPost(slug);
  if (!post) notFound();
  const { t, href, locale } = content;
  const copy = post[locale];
  const { html, toc } = renderMarkdown(copy.body, href);
  const url = href(`/blog/${slug}`);
  const crumbs = [
    { name: t.ui.home, href: href("/") },
    { name: t.nav.blog, href: href("/blog") },
    { name: copy.title, href: url },
  ];
  const share = encodeURIComponent(absolute(url));
  const services = post.services.map((s) => ({
    href: href(`/services/${s}`),
    name: content.services[s].name,
    short: content.services[s].short,
  }));

  return (
    <main id="top">
      <JsonLd
        data={[
          blogPosting({
            headline: copy.title,
            description: copy.description,
            url: absolute(url),
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            inLanguage: locale,
            author: { name: site.founder.name, url: site.linkedin },
            publisherId: organizationId,
            section: t.blog.categories[post.category],
          }),
          breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absolute(c.href) }))),
        ]}
      />
      <article className="wrap post" aria-labelledby="page-title">
        <header className="post-head">
          <nav className="crumbs" aria-label={t.ui.breadcrumbs}>
            <ol>
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i < crumbs.length - 1 ? (
                    <a href={c.href}>{c.name}</a>
                  ) : (
                    <span aria-current="page">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="post-meta">
            <a className="pill" href={href(`/blog/category/${post.category}`)}>
              {t.blog.categories[post.category]}
            </a>
            <span>
              {t.blog.published} <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            </span>
            {post.updated && (
              <span>
                {t.blog.updated}{" "}
                <time dateTime={post.updated}>{formatDate(post.updated, locale)}</time>
              </span>
            )}
            <span>{fmt(t.blog.minRead, { n: readingTime(copy.body) })}</span>
          </p>
          <h1 className="page-title" id="page-title">
            {copy.title}
          </h1>
          <p className="lead">{copy.excerpt}</p>
          <div className="post-author">
            <Image src={site.founder.photo} alt="" width={48} height={48} sizes="3rem" />
            <div>
              <span>{t.blog.writtenBy}</span>
              <b>{site.founder.name}</b>
            </div>
          </div>
        </header>

        <div className="post-layout">
          {toc.length > 2 && (
            <nav className="post-toc" aria-label={t.blog.toc}>
              <p>{t.blog.toc}</p>
              <ol>
                {toc
                  .filter((x) => x.depth === 2)
                  .map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`}>{x.text}</a>
                    </li>
                  ))}
              </ol>
            </nav>
          )}
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <aside className="post-side">
            <p>{t.blog.share}</p>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`}
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <a
              href={`https://x.com/intent/post?url=${share}&text=${encodeURIComponent(copy.title)}`}
              target="_blank"
              rel="noopener"
            >
              X
            </a>
            <a href={`https://t.me/share/url?url=${share}`} target="_blank" rel="noopener">
              Telegram
            </a>
          </aside>
        </div>

        <footer className="post-bio">
          <Image src={site.founder.photo} alt="" width={72} height={72} sizes="4.5rem" />
          <div>
            <b>{site.founder.name}</b>
            <p>{t.blog.authorBio}</p>
          </div>
        </footer>
      </article>

      <CtaBand
        title={t.blog.ctaTitle}
        button={t.ui.freeEstimate}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />

      {services.length > 0 && (
        <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="post-services">
          <h2 className="title" id="post-services">
            {t.blog.servicesTitle}
          </h2>
          <LinkCards items={services} />
        </section>
      )}

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="related-title">
        <h2 className="title" id="related-title">
          {t.blog.related}
        </h2>
        <PostGrid posts={relatedPosts(post).map((p) => postCard(content, p))} />
      </section>

      <Contact content={content} />
    </main>
  );
}
