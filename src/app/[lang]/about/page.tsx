import type { Metadata } from "next";
import { Head } from "@/components/page/Blocks";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { ShotStack } from "@/components/page/ShotStack";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FaqSection } from "@/components/sections/FaqSection";
import { Founder } from "@/components/sections/Founder";
import { Stack } from "@/components/sections/Stack";
import { Why } from "@/components/sections/Why";
import { JsonLd } from "@/components/ui/JsonLd";
import { learning, stack } from "@/content/sections";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { personSchema } from "@/i18n/schema";
import { localizeWorks } from "@/i18n/sections";
import { faqPage } from "@/lib/json-ld";
import { pickCases, workSlug } from "@/lib/works";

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
  // Time zone, languages, long-term fit and stack: what people ask about the person.
  const faq = [t.faq.items[6], t.faq.items[7], t.faq.items[9], t.faq.items[3]];

  return (
    <main id="top">
      <JsonLd data={[personSchema(content), faqPage(faq)]} />
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.about, href: href("/about") },
        ]}
        label2={t.ui.breadcrumbs}
        label={a.label}
        title={a.title}
        lead={`${a.lead} ${a.careerNote}`}
        cta={{ primary: t.ui.discussProject, secondary: { label: t.ui.downloadCv, href: site.cv } }}
        aside={
          <ShotStack
            shots={cases.slice(0, 5).map((w) => ({ shot: w.shot!, name: w.name }))}
            badge={{
              value: `${site.projectsDelivered}+`,
              label: a.badgeLabel,
              note: a.badgeNote,
            }}
          />
        }
      />

      <Founder t={t.founder} onLinkedIn={t.ui.onLinkedIn} cv={t.ui.downloadCv} />

      <Experience t={t.experience} flush />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="edu-title">
        <Head label={a.educationLabel} title={a.educationTitle} id="edu-title" />
        <div className="edu">
          <div className="edu-card">
            <span className="label">{a.educationLabel}</span>
            <h3>{a.degree}</h3>
            <p>{a.school}</p>
            <small>{a.years}</small>
          </div>
          <div className="edu-card">
            <span className="label">{a.languagesLabel}</span>
            <dl className="langs">
              {a.languages.map(([name, level]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{level}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="edu-card">
            <span className="label">{a.learningLabel}</span>
            <p>{a.learningText}</p>
            <div className="tags">
              {learning.map((x) => (
                <span key={x} className="pill">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Why
        t={{ ...t.why, paragraphs: t.why.paragraphs.slice(1) }}
        delivered={site.projectsDelivered}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="works-title">
        <Head label={a.worksLabel} title={a.worksTitle} id="works-title" />
        <WorkCards
          works={cases.slice(0, 4)}
          categories={t.categories}
          visit={t.ui.visitSite}
          pageHref={(w) => href(`/work/${workSlug(w)}`)}
        />
      </section>

      <CtaBand
        title={a.ctaTitle}
        button={t.ui.discussProject}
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
