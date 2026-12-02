import type { Metadata } from "next";
import { Head } from "@/components/page/Blocks";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { works } from "@/content/works";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute } from "@/i18n/schema";
import { casePages, casesLabels, localizeWorks } from "@/i18n/sections";
import { fmt } from "@/lib/format";
import { breadcrumbList } from "@/lib/json-ld";
import { liveWorks, otherProjects, pickCases } from "@/lib/works";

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
  const { t, href } = content;
  const p = t.pages.work;
  const all = localizeWorks(content, works);
  const others = otherProjects(all);
  return (
    <main id="top" className="page-dark-start">
      <JsonLd
        data={[
          breadcrumbList([
            { name: t.ui.home, url: absolute(href("/")) },
            { name: t.nav.work, url: absolute(href("/work")) },
          ]),
        ]}
      />
      <Cases
        cases={pickCases(all)}
        archive={liveWorks(all)}
        pages={casePages(content, all)}
        t={casesLabels(content)}
        archiveOpenInitially
        asPage
      />
      <section className="sec wrap" aria-labelledby="others-title">
        <Head label={p.otherLabel} title={p.otherTitle} id="others-title" lead={p.otherLead} />
        <ul className="others">
          {others.map(({ work, sites, network }) => (
            <li key={work.name}>
              <b>{network ? p.network : work.name}</b>
              <span>{t.categories[work.category]}</span>
              <span>{network ? p.networkSummary : work.summary}</span>
              <span className="others-n">{sites > 1 ? fmt(p.sites, { n: sites }) : ""}</span>
            </li>
          ))}
        </ul>
      </section>
      <Contact content={content} />
    </main>
  );
}
