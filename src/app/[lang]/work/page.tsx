import type { Metadata } from "next";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { works } from "@/content/works";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { casesLabels, localizeWorks } from "@/i18n/sections";
import { liveWorks, pickCases } from "@/lib/works";

type Props = PageProps<"/[lang]/work">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/work",
    title: t.pages.work.metaTitle,
    description: t.pages.work.metaDescription,
  });
}

export default async function WorkPage({ params }: Props) {
  const content = await contentFor(params);
  const all = localizeWorks(content, works);
  return (
    <main id="top" className="page-dark-start">
      <Cases
        cases={pickCases(all)}
        archive={liveWorks(all)}
        t={casesLabels(content)}
        archiveOpenInitially
        asPage
      />
      <Contact content={content} />
    </main>
  );
}
