import { LiveLcp } from "@/components/ui/LiveLcp";
import type { Dictionary } from "@/content/en/dictionary";

/** `flush` drops the top padding when this section should sit tight against the one above. */
export function Why({
  t,
  delivered,
  flush = false,
}: {
  t: Dictionary["why"];
  delivered: number;
  flush?: boolean;
}) {
  const hasCopy = t.paragraphs.length > 0;
  return (
    <section
      className="sec wrap"
      data-okbot-spot
      style={flush ? { paddingTop: 0 } : undefined}
      aria-labelledby="why-title"
    >
      <p className="label">{t.label}</p>
      <h2 className="title" id="why-title">
        {t.title}
      </h2>
      <div className="why" style={hasCopy ? undefined : { gridTemplateColumns: "1fr" }}>
        {hasCopy ? (
          <div className="why-copy">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        ) : null}
        <dl className="figs">
          {t.figures.map((f) => (
            <div key={f.title} className="fig">
              <dt>{f.title}</dt>
              {f.live ? (
                <LiveLcp className="val live" />
              ) : (
                <dd className="val">{f.value === "count" ? `${delivered}+` : f.value}</dd>
              )}
              <dd className="note">{f.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
