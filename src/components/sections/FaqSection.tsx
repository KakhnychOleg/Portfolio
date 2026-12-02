import { Arrow, Icon } from "@/components/ui/Icons";
import type { Faq } from "@/content/types";

interface Props {
  items: Faq[];
  t: { label: string; title: string; lead: string; cta: string };
  /** Unique per page when several FAQ blocks share one page. */
  id?: string;
  /** The FAQ page uses the block as its main heading. */
  asPage?: boolean;
}

/**
 * Accordion on native <details>: one answer open at a time (shared `name`), keyboard and
 * screen-reader support without JavaScript, height animated in CSS where supported.
 */
export function FaqSection({ items, t, id = "faq", asPage }: Props) {
  const H = asPage ? "h1" : "h2";
  return (
    <section className="sec wrap" id={id} aria-labelledby={`${id}-title`}>
      <div className="faq-wrap">
        <div>
          <p className="label">{t.label}</p>
          <H className="title" id={`${id}-title`}>
            {t.title}
          </H>
          <p className="lead">{t.lead}</p>
          <a className="btn btn-accent" href="#contact">
            {t.cta} <Arrow />
          </a>
        </div>
        <div className="faq">
          {items.map(({ q, a }, i) => (
            <details key={q} name={`${id}-acc`} open={i === 0}>
              <summary>
                <h3>{q}</h3>
                <i aria-hidden="true">
                  <Icon id="i-chev" />
                </i>
              </summary>
              <div className="faq-a">
                <p>{a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
