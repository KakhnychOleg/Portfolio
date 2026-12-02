import type { Metadata } from "next";
import { Head, LinkCards } from "@/components/page/Blocks";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { ShotStack } from "@/components/page/ShotStack";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { Founder } from "@/components/sections/Founder";
import { Stack } from "@/components/sections/Stack";
import { Why } from "@/components/sections/Why";
import { stack } from "@/content/sections";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { contentFor, industryList } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { localizeWorks } from "@/i18n/sections";
import { deliveredCount, pickCases } from "@/lib/works";

type Props = PageProps<"/[lang]/about">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/about",
    title: t.pages.about.metaTitle,
    description: t.pages.about.metaDescription,
  });
}

export default async function AboutPage({ params }: Props) {
  const content = await contentFor(params);
  const { t, href } = content;
  const a = t.pages.about;
  const cases = localizeWorks(content, pickCases(works));
  // The FAQ answers that are about the studio rather than about a project.
  const faq = [t.faq.items[10], t.faq.items[9], t.faq.items[8], t.faq.items[7]];

  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.about, href: href("/about") },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.why.label}
        title={t.why.title}
        lead={t.why.paragraphs[0]}
        cta={{ primary: t.ui.freeEstimate }}
        aside={
          <ShotStack
            shots={cases.slice(0, 5).map((w) => ({ shot: w.shot!, name: w.name }))}
            badge={{
              value: `${deliveredCount(works)}+`,
              label: a.badgeLabel,
              note: a.badgeNote,
            }}
          />
        }
      />

      <Founder t={t.founder} onLinkedIn={t.ui.onLinkedIn} />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="path-title">
        <Head label={a.pathLabel} title={a.pathTitle} id="path-title" />
        <ol className="path">
          {a.path.map((p) => (
            <li key={p.title}>
              <span>{p.year}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="dark panel sec" aria-labelledby="cmp-title">
        <div className="wrap">
          <Head label={a.compareLabel} title={a.compareTitle} id="cmp-title" />
          <div className="compare" role="table" aria-labelledby="cmp-title">
            <div className="compare-row compare-head" role="row">
              <span role="columnheader">{a.compareTopic}</span>
              <span role="columnheader">{a.compareThem}</span>
              <span role="columnheader">{a.compareUs}</span>
            </div>
            {a.compare.map(([topic, them, us]) => (
              <div key={topic} className="compare-row" role="row">
                <b role="rowheader">{topic}</b>
                <span role="cell" data-label={a.compareThem}>
                  {them}
                </span>
                <span role="cell" data-label={a.compareUs}>
                  {us}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Why
        t={{ ...t.why, paragraphs: t.why.paragraphs.slice(1) }}
        delivered={deliveredCount(works)}
        flush={false}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="works-title">
        <Head label={a.worksLabel} title={a.worksTitle} id="works-title" />
        <WorkCards works={cases.slice(0, 3)} categories={t.categories} visit={t.ui.visitSite} />
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="ind-title">
        <Head label={a.industriesLabel} title={a.industriesTitle} id="ind-title" />
        <LinkCards items={industryList(content)} />
      </section>

      <CtaBand
        title={a.ctaTitle}
        button={t.ui.freeEstimate}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />

      <Stack stack={stack} t={t.stack} />

      <FaqSection
        id="about-faq"
        items={faq}
        t={{ label: t.faq.label, title: a.faqTitle, lead: t.faq.lead, cta: t.ui.askQuestion }}
      />
      <Contact content={content} />
    </main>
  );
}
