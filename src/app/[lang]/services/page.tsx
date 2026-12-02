import type { Metadata } from "next";
import { Head, LinkCards, StepStrip } from "@/components/page/Blocks";
import { PageHero } from "@/components/page/PageHero";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { contentFor, serviceTree } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/services">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/services",
    title: t.pages.services.metaTitle,
    description: t.pages.services.lead,
  });
}

export default async function ServicesPage({ params }: Props) {
  const content = await contentFor(params);
  const { t, href } = content;
  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.services, href: href("/services") },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.pages.services.label}
        title={t.pages.services.title}
        lead={t.pages.services.lead}
        cta={{ primary: t.ui.freeEstimate }}
      />
      {serviceTree(content).map((g, i) => (
        <section
          key={g.group}
          id={g.group}
          className="sec wrap svc-group"
          style={i ? { paddingTop: 0 } : undefined}
          aria-labelledby={`g-${g.group}`}
        >
          <div className="svc-group-head">
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}/</span>
            <h2 className="title" id={`g-${g.group}`}>
              {g.name}
            </h2>
            <p className="lead">{g.text}</p>
          </div>
          <LinkCards items={g.items} />
        </section>
      ))}
      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="steps-title">
        <Head label={t.process.label} title={t.process.title} id="steps-title" />
        <StepStrip steps={t.process.steps} />
      </section>
      <Engagement t={t.engagement} />
      <Contact content={content} />
    </main>
  );
}
