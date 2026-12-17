import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, LinkCards, NumberedCards, StepStrip } from "@/components/page/Blocks";
import { Browser } from "@/components/page/Browser";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { CodeCard } from "@/components/ui/CodeCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { expertiseMeta, expertiseSlugs, isExpertiseSlug } from "@/content/expertise";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { locales } from "@/i18n/config";
import { contentFor, expertiseList } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute } from "@/i18n/schema";
import { localizeWorks } from "@/i18n/sections";
import { faqPage, webPage } from "@/lib/json-ld";
import { pickCases, workSlug } from "@/lib/works";

type Props = PageProps<"/[lang]/expertise/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => expertiseSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale, expertise } = await contentFor(params);
  if (!isExpertiseSlug(slug)) notFound();
  const x = expertise[slug];
  return pageMetadata({
    locale,
    path: `/expertise/${slug}`,
    title: x.title,
    description: x.metaDescription,
  });
}

export default async function ExpertisePage({ params }: Props) {
  const { slug } = await params;
  const content = await contentFor(params);
  if (!isExpertiseSlug(slug)) notFound();
  const { t, href, locale } = content;
  const x = content.expertise[slug];
  const meta = expertiseMeta[slug];
  const related = localizeWorks(content, pickCases(works, meta.works));
  const p = t.pages.expertisePage;
  const url = href(`/expertise/${slug}`);

  return (
    <main id="top">
      <JsonLd
        data={[
          webPage({
            url: absolute(url),
            name: x.title,
            description: x.metaDescription,
            inLanguage: locale,
            origin: site.url,
          }),
          faqPage(x.faq),
        ]}
      />
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.expertise, href: href("/expertise") },
          { name: x.name, href: url },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.pages.expertise.label}
        title={x.title}
        lead={x.lead}
        pills={meta.stack}
        cta={{
          primary: t.ui.discussProject,
          secondary: related.length ? { label: t.ui.seeWork, href: "#cases" } : undefined,
        }}
        aside={
          meta.shot ? (
            <Browser
              shot={meta.shot}
              caption={works.find((w) => w.shot === meta.shot)?.name ?? x.name}
              priority
            />
          ) : (
            <CodeCard kind={meta.code ?? "ai"} t={t.services} />
          )
        }
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="helps-title">
        <Head label={p.helpsLabel} title={p.helpsTitle} id="helps-title" />
        <NumberedCards items={x.helps} />
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="inc-title">
        <Head label={p.includedLabel} title={p.includedTitle} id="inc-title" />
        <ul className="inc-grid">
          {x.included.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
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
            {x.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec wrap" id="cases" aria-labelledby="cases-title">
          <Head label={p.casesLabel} title={p.casesTitle} id="cases-title" />
          <WorkCards
            works={related}
            categories={t.categories}
            visit={t.ui.visitSite}
            pageHref={(w) => href(`/work/${workSlug(w)}`)}
          />
        </section>
      )}

      <section
        className="sec wrap"
        style={related.length ? { paddingTop: 0 } : undefined}
        aria-labelledby="steps-title"
      >
        <Head label={t.process.label} title={t.process.title} id="steps-title" />
        <StepStrip steps={t.process.steps} />
      </section>

      <CtaBand
        title={p.ctaTitle}
        button={t.ui.discussProject}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />

      <FaqSection
        id="expertise-faq"
        items={x.faq}
        t={{ label: t.faq.label, title: p.faqTitle, lead: t.faq.lead, cta: t.ui.askQuestion }}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="rel-title">
        <Head label={p.relatedLabel} title={p.relatedTitle} id="rel-title" />
        <LinkCards items={expertiseList(content).filter((e) => e.slug !== slug)} />
      </section>

      <Contact content={content} />
    </main>
  );
}
