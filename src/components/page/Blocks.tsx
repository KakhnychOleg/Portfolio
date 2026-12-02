import type { Step, TitledText } from "@/content/types";

/** Section heading used by inner pages. */
export function Head({
  label,
  title,
  id,
  lead,
}: {
  label: string;
  title: string;
  id: string;
  lead?: string;
}) {
  return (
    <>
      <p className="label">{label}</p>
      <h2 className="title" id={id}>
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </>
  );
}

/** Numbered cards: client situations, needs, principles. */
export function NumberedCards({ items }: { items: (string | TitledText)[] }) {
  return (
    <ol className="num-cards">
      {items.map((item, i) => (
        <li key={typeof item === "string" ? item : item.title}>
          <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          {typeof item === "string" ? (
            <p>{item}</p>
          ) : (
            <>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

/** The six delivery steps as a compact horizontal strip (no scroll effects). */
export function StepStrip({ steps }: { steps: Step[] }) {
  return (
    <ol className="step-strip">
      {steps.map((s, i) => (
        <li key={s.name}>
          <span aria-hidden="true">{String(i + 1).padStart(2, "0")}/</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function LinkCards({ items }: { items: { href: string; name: string; short: string }[] }) {
  return (
    <ul className="link-cards">
      {items.map((x) => (
        <li key={x.href}>
          <a href={x.href}>
            <b>{x.name}</b>
            <span>{x.short}</span>
            <i aria-hidden="true">
              <svg>
                <use href="#arrow" />
              </svg>
            </i>
          </a>
        </li>
      ))}
    </ul>
  );
}
