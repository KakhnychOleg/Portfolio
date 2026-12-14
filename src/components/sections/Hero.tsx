import { Arrow } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { DotMorph } from "@/components/ui/DotMorph";
import type { Dictionary } from "@/content/en/dictionary";

export function Hero({
  t,
  marquee,
  contactHref,
}: {
  t: Dictionary;
  marquee: string[];
  contactHref: string;
}) {
  const { hero } = t;
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div>
          <p className="label">{hero.label}</p>
          <h1 id="hero-title">
            <span className="sr-only">{hero.srTitle}</span>
            {hero.lines.map((line) => (
              <span key={line} className="ln" aria-hidden="true">
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="hero-cta">
            <a className="btn btn-accent" href={contactHref}>
              {t.ui.hireMe} <Arrow />
            </a>
            <a className="btn btn-ghost" href={site.cv} download>
              {t.ui.downloadCv} <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <DotMorph labels={{ stages: hero.stages }} />
        </div>
      </section>

      <div className="band">
        <section className="trust" aria-label={hero.trustLabel}>
          <div className="trust-grid">
            {t.trust.map((x) => (
              <div key={x.title}>
                <b>{x.title}</b>
                <span>{x.text}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="marquee" role="region" aria-label={hero.marqueeLabel}>
          <div className="marquee-track">
            {[...marquee, ...marquee].map((name, i) => (
              <span key={i} aria-hidden={i >= marquee.length || undefined}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
