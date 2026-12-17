import type { Metadata } from "next";
import { Head } from "@/components/page/Blocks";
import { CtaBand } from "@/components/page/CtaBand";
import { PageHero } from "@/components/page/PageHero";
import { ProcessDial } from "@/components/page/ProcessDial";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { FaqSection } from "@/components/sections/FaqSection";
import { Process } from "@/components/sections/Process";
import { site } from "@/content/site";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/process">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/process",
    title: t.pages.process.metaTitle,
    description: t.pages.process.metaDescription,
  });
}

export default async function ProcessPage({ params }: Props) {
  const content = await contentFor(params);
  const { t, href } = content;
  const p = t.pages.process;
  const steps = t.process.steps;
  // Testing, AI tools, takeover and availability: the process questions people ask.
  const faq = [t.faq.items[6], t.faq.items[8], t.faq.items[7], t.faq.items[0]];
  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.process, href: href("/process") },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.process.label}
        title={t.process.title}
        lead={p.lead}
        cta={{ primary: t.ui.discussProject }}
        aside={<ProcessDial steps={steps.map((s) => s.name)} label={p.stepLabel} />}
      />

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="deliv-title">
        <Head label={p.deliverablesLabel} title={p.deliverablesTitle} id="deliv-title" />
        <ol className="deliv">
          {steps.map((s, i) => (
            <li key={s.name}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}/</span>
              <h3>{s.name}</h3>
              <p>{p.deliverables[i]}</p>
            </li>
          ))}
        </ol>
      </section>

      <Process steps={steps} t={{ ...t.process, cta: t.ui.discussProject }} />

      <section className="sec wrap" aria-labelledby="day-title">
        <Head label={p.dayLabel} title={p.dayTitle} id="day-title" />
        <ul className="inc-grid">
          {p.day.map((x) => (
            <li key={x.title}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="qa-title">
        <div className="qa-time">
          <div>
            <Head label={p.qualityLabel} title={p.qualityTitle} id="qa-title" />
            <ul className="qa-list">
              {p.quality.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div aria-labelledby="tools-title" role="group">
            <Head label={p.toolsLabel} title={p.toolsTitle} id="tools-title" />
            <ul className="qa-list">
              {p.tools.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="timeline-note">
              <a href={site.repo} rel="noopener">
                github.com/KakhnychOleg/Portfolio
              </a>
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title={p.ctaTitle}
        button={t.ui.discussProject}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />

      <Engagement t={t.engagement} />
      <FaqSection items={faq} t={{ ...t.faq, cta: t.ui.askQuestion }} />
      <Contact content={content} />
    </main>
  );
}
