import { Head } from "@/components/page/Blocks";
import { Arrow } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";
import { site } from "@/content/site";
import { type Locale, localePath } from "@/i18n/config";

/**
 * Three articles from the studio blog, as external links. The texts stay on the studio site,
 * so search engines see one original, not duplicates.
 */
export function Writing({ t, locale }: { t: Dictionary["writing"]; locale: Locale }) {
  const blog = `${site.studio.url}${localePath(locale, "/blog")}`;
  return (
    <section className="sec wrap" id="writing" aria-labelledby="writing-title">
      <div className="cases-head">
        <div>
          <Head label={t.label} title={t.title} id="writing-title" lead={t.lead} />
        </div>
        <a className="btn btn-ghost" href={blog} rel="noopener">
          {t.source} <Arrow />
        </a>
      </div>
      <div className="post-grid">
        {t.items.map((p) => (
          <article key={p.slug} className="post-card">
            <div className="post-cover" data-cat={p.cover} aria-hidden="true">
              <span>{site.studio.name}</span>
            </div>
            <div className="post-body">
              <p className="post-meta">
                <span className="pill">{p.tag}</span>
                <span>{t.source}</span>
              </p>
              <h3>
                <a href={`${blog}/${p.slug}`} rel="noopener">
                  {p.title}
                </a>
              </h3>
              <p>{p.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
