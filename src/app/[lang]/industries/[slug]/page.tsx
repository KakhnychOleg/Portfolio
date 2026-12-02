import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, LinkCards, NumberedCards } from "@/components/page/Blocks";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import {
  type IndustrySlug,
  industrySlugs,
  industryWorks,
  serviceMeta,
  serviceSlugs,
} from "@/content/catalog";
import { works } from "@/content/works";
import { locales } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { localizeWorks } from "@/i18n/sections";

type Props = PageProps<"/[lang]/industries/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => industrySlugs.map((slug) => ({ lang, slug })));
}

const isSlug = (s: string): s is IndustrySlug => (industrySlugs as readonly string[]).includes(s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale, industries } = await contentFor(params);
  if (!isSlug(slug)) notFound();
  return pageMetadata({
    locale,
    path: `/industries/${slug}`,
    title: industries[slug].title,
    description: industries[slug].metaDescription,
  });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const content = await contentFor(params);
  if (!isSlug(slug)) notFound();
  const { t, href } = content;
  const ind = content.industries[slug];
  const p = t.pages.industry;
  const delivered = localizeWorks(
    content,
    industryWorks[slug].map((name) => works.find((w) => w.name === name)!),
  );
  // Services whose related work categories overlap with the projects delivered here.
  const cats = new Set(delivered.map((w) => w.category));
  const fit = serviceSlugs
    .filter((s) => serviceMeta[s].works.some((c) => cats.has(c)))
    .slice(0, 6)
    .map((s) => ({
      href: href(`/services/${s}`),
      name: content.services[s].name,
      short: content.services[s].short,
    }));

  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.industries, href: href("/industries") },
          { name: ind.name, href: href(`/industries/${slug}`) },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.pages.industries.label}
        title={ind.title}
        lead={ind.lead}
        cta={{ primary: t.ui.freeEstimate, secondary: { label: t.ui.seeCases, href: "#cases" } }}
      />
      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="needs-title">
        <Head label={p.needsLabel} title={p.needsTitle} id="needs-title" />
        <NumberedCards items={ind.needs} />
      </section>
      <section
        className="sec wrap"
        id="cases"
        style={{ paddingTop: 0 }}
        aria-labelledby="cases-title"
      >
        <Head label={p.worksLabel} title={p.worksTitle} id="cases-title" />
        <WorkCards works={delivered} categories={t.categories} visit={t.ui.visitSite} />
      </section>
      <CtaBand title={t.mega.featuredTitle} button={t.mega.featuredCta} />
      <section className="sec wrap" aria-labelledby="fit-title">
        <Head label={t.nav.services} title={p.servicesTitle} id="fit-title" />
        <LinkCards items={fit} />
      </section>
      <Contact content={content} />
    </main>
  );
}
