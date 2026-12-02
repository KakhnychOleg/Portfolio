import { Arrow } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";

/** Ways to work with Oleh: a full-time role first, then contracts and selected projects. No prices. */
export function Engagement({ t }: { t: Dictionary["engagement"] }) {
  return (
    <section className="sec wrap" id="ways" aria-labelledby="ways-title">
      <p className="label">{t.label}</p>
      <h2 className="title" id="ways-title">
        {t.title}
      </h2>
      <p className="lead">{t.lead}</p>
      <div className="models">
        {t.models.map((m) => (
          <article key={m.name} className="model">
            <span className={`pill${m.popular ? " on" : ""}`}>{m.badge}</span>
            <h3>{m.name}</h3>
            <p>{m.text}</p>
            <ul>
              {m.list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a className={`btn ${m.popular ? "btn-accent" : "btn-ghost"}`} href="#contact">
              {m.cta} <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
