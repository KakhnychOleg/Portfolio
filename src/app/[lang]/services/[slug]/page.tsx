import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, LinkCards, NumberedCards, StepStrip } from "@/components/page/Blocks";
import { Browser } from "@/components/page/Browser";
import { BlogTeaser } from "@/components/blog/BlogTeaser";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { type ServiceSlug, serviceMeta, serviceSlugs } from "@/content/catalog";
import { works } from "@/content/works";
import { locales } from "@/i18n/config";
import { contentFor, serviceTree } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute, organizationId } from "@/i18n/schema";
import { localizeWorks } from "@/i18n/sections";
import { postCard, postsForService } from "@/i18n/blog";
import { faqPage, serviceSchema } from "@/lib/json-ld";
import { relatedWorks } from "@/lib/works";

type Props = PageProps<"/[lang]/services/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

const isSlug = (s: string): s is ServiceSlug => (serviceSlugs as readonly string[]).includes(s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale, services } = await contentFor(params);
  if (!isSlug(slug)) notFound();
  const s = services[slug];
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: s.title,
    description: s.metaDescription,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const content = await contentFor(params);
  if (!isSlug(slug)) notFound();
  const { t, href, locale } = content;
  const s = content.services[slug];
  const meta = serviceMeta[slug];
  const group = serviceTree(content).find((g) => g.group === meta.group)!;
  const related = localizeWorks(content, relatedWorks(works, meta.works, 6));
  const p = t.pages.service;
  const url = href(`/services/${slug}`);

  return (
    <main id="top">
      <JsonLd
        data={[
          serviceSchema(
            { name: s.name, description: s.metaDescription, url: absolute(url) },
            organizationId,
            locale,
          ),
          faqPage(s.faq),
        ]}
      />
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.services, href: href("/services") },
          { name: s.name, href: url },
        ]}
        label2={t.ui.breadcrumbs}
        label={group.name}
        title={s.title}
        lead={s.lead}
        pills={meta.stack}
        cta={{
          primary: t.ui.freeEstimate,
          secondary: related.length ? { label: t.ui.seeCases, href: "#cases" } : undefined,
        }}
        aside={meta.shot ? <Browser shot={meta.shot} caption={s.name} priority /> : undefined}
      />

      <section className="sec wrap" aria-labelledby="pains-title">
        <Head label={p.painsLabel} title={p.painsTitle} id="pains-title" />
        <NumberedCards items={s.pains} />
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="inc-title">
        <Head label={p.includedLabel} title={p.includedTitle} id="inc-title" />
        <ul className="inc-grid">
          {s.included.map((x) => (
            <li key={x.title}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="dark panel sec" aria-labelledby="out-title">
        <div className="wrap outcomes">
          <div>
            <Head label={p.outcomesLabel} title={p.outcomesTitle} id="out-title" />
          </div>
          <ul>
            {s.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec wrap" id="cases" aria-labelledby="cases-title">
          <Head label={p.casesLabel} title={p.casesTitle} id="cases-title" />
          <WorkCards works={related} categories={t.categories} visit={t.ui.visitSite} />
        </section>
      )}

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="steps-title">
        <Head label={t.process.label} title={t.process.title} id="steps-title" />
        <StepStrip steps={t.process.steps} />
      </section>

      <CtaBand title={t.mega.featuredTitle} button={t.mega.featuredCta} />

      <Engagement t={t.engagement} />

      <FaqSection
        id="service-faq"
        items={s.faq}
        t={{ label: t.faq.label, title: p.faqTitle, lead: t.faq.lead, cta: t.ui.askQuestion }}
      />

      <BlogTeaser
        id="svc-blog"
        posts={postsForService(slug)
          .slice(0, 3)
          .map((x) => postCard(content, x))}
        t={{ label: t.blog.fromBlog, title: t.blog.fromBlogTitle, all: t.blog.all }}
        href={href("/blog")}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="rel-title">
        <Head label={group.name} title={p.relatedTitle} id="rel-title" />
        <LinkCards items={group.items.filter((x) => x.slug !== slug)} />
      </section>

      <Contact content={content} />
    </main>
  );
}
