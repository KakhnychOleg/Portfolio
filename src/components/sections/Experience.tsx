import { Head } from "@/components/page/Blocks";
import { Arrow } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";

interface Props {
  t: Dictionary["experience"];
  /** Bullets shown per role; the About page shows them all. */
  limit?: number;
  /** Link to the full experience (the About page), shown when bullets are cut. */
  moreHref?: string;
  /** Drops the top padding where the section follows another light section. */
  flush?: boolean;
}

/** Work history from the resume as a vertical timeline, newest first. */
export function Experience({ t, limit, moreHref, flush }: Props) {
  return (
    <section
      className="sec wrap"
      id="experience"
      data-okbot-spot
      style={flush ? { paddingTop: 0 } : undefined}
      aria-labelledby="xp-title"
    >
      <div className="cases-head">
        <div>
          <Head label={t.label} title={t.title} id="xp-title" lead={t.lead} />
        </div>
        {moreHref && (
          <a className="btn btn-ghost" href={moreHref}>
            {t.more} <Arrow />
          </a>
        )}
      </div>
      <ol className="xp">
        {t.items.map((x) => (
          <li key={x.company} className="xp-item">
            <div className="xp-when">
              <span>{x.period}</span>
              <small>{x.place}</small>
            </div>
            <div className="xp-body">
              <h3>
                {x.role} <span>· {x.company}</span>
              </h3>
              <ul>
                {x.bullets.slice(0, limit).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="tags">
                {x.stack.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
