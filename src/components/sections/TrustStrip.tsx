import type { Figure } from "@/content/types";

/**
 * Compact home trust strip: one headline and four facts.
 * Not the About "In numbers" figures layout - quieter, no CV-style labels.
 */
export function TrustStrip({
  title,
  items,
  delivered,
}: {
  title: string;
  items: Figure[];
  delivered: number;
}) {
  return (
    <section className="sec wrap trust-strip" aria-labelledby="trust-strip-title">
      <h2 className="title trust-strip-title" id="trust-strip-title">
        {title}
      </h2>
      <ul className="trust-strip-list">
        {items.map((item) => (
          <li key={item.note}>
            <b>{item.value === "count" ? `${delivered}+` : item.value}</b>
            <span>{item.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
