import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, LinkCards } from "@/components/page/Blocks";
import { Browser } from "@/components/page/Browser";
import { CtaBand } from "@/components/page/CtaBand";
import { Crumbs } from "@/components/page/PageHero";
import { WorkCards } from "@/components/page/WorkCards";
import { Contact } from "@/components/sections/Contact";
import { Device } from "@/components/ui/Device";
import { Arrow } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { expertiseMeta } from "@/content/expertise";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { locales } from "@/i18n/config";
import { contentFor, expertiseList } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { absolute } from "@/i18n/schema";
import { localizeWorks } from "@/i18n/sections";
import { fmt } from "@/lib/format";
import { creativeWork } from "@/lib/json-ld";
import { caseWorks, findCase, host, relatedCases, workSlug } from "@/lib/works";

type Props = PageProps<"/[lang]/work/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => caseWorks(works).map((w) => ({ lang, slug: workSlug(w) })));
}

/** Meta descriptions stay within 155 characters. */
function clip(text: string, max = 155): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await contentFor(params);
  const work = findCase(works, slug);
  if (!work) notFound();
  return pageMetadata({
    locale: content.locale,
    path: `/work/${slug}`,
    title: `${work.name}: ${content.t.pages.case.titleSuffix}`,
    description: clip(`${work.name}. ${content.workSummary(work)}`),
  });
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const content = await contentFor(params);
  const found = findCase(works, slug);
  if (!found) notFound();
  const { t, href, locale } = content;
  const p = t.pages.case;
  const [work] = localizeWorks(content, [found]);
  const url = href(`/work/${slug}`);
  const related = localizeWorks(content, relatedCases(works, found, 4));
  const fits = expertiseList(content).filter((x) =>
    expertiseMeta[x.slug].works.includes(found.name),
  );
  const via = work.via ?? (work.category === "freelance" ? p.freelance : undefined);
  const alt = fmt(p.shotsAlt, { name: work.name });

  return (
    <main id="top" className="page-dark-start">
      <JsonLd
        data={[
          creativeWork({
            name: work.name,
            description: work.summary,
            url: work.url,
            page: absolute(url),
            image: absolute(`/images/shots/${work.shot}-desktop.webp`),
            keywords: work.tags,
            inLanguage: locale,
            origin: site.url,
          }),
        ]}
      />
      <section className="dark panel case-page" aria-labelledby="page-title">
        <div className="wrap">
          <Crumbs
            label={t.ui.breadcrumbs}
            crumbs={[
              { name: t.ui.home, href: href("/") },
              { name: t.nav.work, href: href("/work") },
              { name: work.name, href: url },
            ]}
          />
          <div className="case-hero">
            <div className="case-hero-copy">
              <p className="label">
                {p.label} · {t.categories[work.category]}
              </p>
              <h1 className="page-title" id="page-title">
                {work.name}
              </h1>
              <p className="lead">{work.summary}</p>
              <div className="tags">
                {work.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="case-actions">
                <a className="btn btn-accent" href={work.url} rel="noopener">
                  {t.ui.visitSite} <span className="sr-only">{work.name}</span>
                  <Arrow />
                </a>
                <a className="btn btn-ghost" href="#contact">
                  {t.ui.discussProject} <Arrow />
                </a>
              </div>
            </div>
            <div
              className="case-media case-hero-media"
              role="img"
              aria-label={alt}
              style={{ "--glow": work.glow ?? "#e2231a" } as React.CSSProperties}
            >
              {work.mobileShot ? (
                <Device shot={work.shot!} priority />
              ) : (
                <Browser shot={work.shot!} caption={host(work.url)} priority />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="facts-title">
        <div className="case-overview">
          <div>
            <Head label={p.summaryLabel} title={p.factsLabel} id="facts-title" />
          </div>
          <dl className="case-facts">
            <div>
              <dt>{p.category}</dt>
              <dd>{t.categories[work.category]}</dd>
            </div>
            <div>
              <dt>{p.tags}</dt>
              <dd>{work.tags.join(", ")}</dd>
            </div>
            <div>
              <dt>{p.site}</dt>
              <dd>
                <a href={work.url} rel="noopener">
                  {host(work.url)}
                </a>
              </dd>
            </div>
            {via && (
              <div>
                <dt>{p.via}</dt>
                <dd>{via}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {fits.length > 0 && (
        <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="fits-title">
          <Head label={p.fitsLabel} title={p.fitsTitle} id="fits-title" />
          <LinkCards items={fits} />
        </section>
      )}

      <section className="sec wrap" style={{ paddingTop: 0 }} aria-labelledby="rel-title">
        <Head label={p.relatedLabel} title={p.relatedTitle} id="rel-title" />
        <WorkCards
          works={related}
          categories={t.categories}
          visit={t.ui.visitSite}
          pageHref={(w) => href(`/work/${workSlug(w)}`)}
        />
      </section>

      <CtaBand
        title={p.ctaTitle}
        button={t.ui.discussProject}
        book={{ url: site.booking, label: t.ui.bookCall }}
      />

      <Contact content={content} />
    </main>
  );
}
