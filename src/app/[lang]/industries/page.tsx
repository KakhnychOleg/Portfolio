import type { Metadata } from "next";
import { LinkCards } from "@/components/page/Blocks";
import { PageHero } from "@/components/page/PageHero";
import { Contact } from "@/components/sections/Contact";
import { contentFor, industryList } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/industries">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/industries",
    title: t.pages.industries.metaTitle,
    description: t.pages.industries.lead,
  });
}

export default async function IndustriesPage({ params }: Props) {
  const content = await contentFor(params);
  const { t, href } = content;
  return (
    <main id="top">
      <PageHero
        crumbs={[
          { name: t.ui.home, href: href("/") },
          { name: t.nav.industries, href: href("/industries") },
        ]}
        label2={t.ui.breadcrumbs}
        label={t.pages.industries.label}
        title={t.pages.industries.title}
        lead={t.pages.industries.lead}
        cta={{ primary: t.ui.freeEstimate }}
      />
      <section className="sec wrap" style={{ paddingTop: 0 }} aria-label={t.nav.industries}>
        <LinkCards items={industryList(content)} />
      </section>
      <Contact content={content} />
    </main>
  );
}
