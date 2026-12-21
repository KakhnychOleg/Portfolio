import { Offers } from "@/components/home/Offers";
import type { Metadata } from "next";
import { Head, LinkCards, StepStrip } from "@/components/page/Blocks";
import { PageHero } from "@/components/page/PageHero";
import { Contact } from "@/components/sections/Contact";
import { Stack } from "@/components/sections/Stack";
import { JsonLd } from "@/components/ui/JsonLd";
import { stack } from "@/content/sections";
import { contentFor, expertiseList } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute } from "@/i18n/schema";
import { webPage } from "@/lib/json-ld";
import { site } from "@/content/site";

type Props = PageProps<"/[lang]/expertise">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/expertise",
    title: t.pages.expertise.metaTitle,
    description: t.pages.expertise.metaDescription,
  });
}

export default async function ExpertiseHub({ params }: Props) {
  const content = await contentFor(params);
  const { t, href, locale } = content;
  const p = t.pages.expertise;
  return (
    <main id="top">
      <JsonLd
        data={[
          webPage({
            url: absolute(href("/expertise")),
            name: p.metaTitle,
            description: p.metaDescription,
            inLanguage: locale,
            origin: site.url,
          }),
        ]}
      />
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.expertise, href: href("/expertise") },
        ]}
        label2={t.ui.breadcrumbs}
        label={p.label}
        title={p.title}
        lead={p.lead}
        cta={{
          primary: t.ui.discussProject,
          secondary: { label: t.ui.seeWork, href: href("/work") },
        }}
      />
      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="areas-title">
        <h2 className="sr-only" id="areas-title">
          {p.label}
        </h2>
        <LinkCards items={expertiseList(content)} />
      </section>
      <Stack stack={stack} t={t.stack} />
      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="steps-title">
        <Head label={t.process.label} title={t.process.title} id="steps-title" />
        <StepStrip steps={t.process.steps} />
      </section>
      <Offers content={content} />
      <Contact content={content} />
    </main>
  );
}
