import { LinkedInIcon } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";
import type { Review } from "@/content/types";

/** Real LinkedIn recommendations. Renders nothing while there are none. */
export function Reviews({
  t,
  reviews,
  onLinkedIn,
}: {
  t: Dictionary["reviews"];
  reviews: Review[];
  onLinkedIn: string;
}) {
  if (reviews.length === 0) return null;
  return (
    <section
      className="sec wrap"
      id="reviews"
      style={{ paddingTop: 0 }}
      aria-labelledby="reviews-title"
    >
      <p className="label">{t.label}</p>
      <h2 className="title" id="reviews-title">
        {t.title}
      </h2>
      <div className="reviews">
        {reviews.map((r) => (
          <figure key={r.url} className="review">
            <blockquote>
              <p>{r.text}</p>
            </blockquote>
            <footer>
              <figcaption>
                <b>{r.name}</b>
                <span>{r.role}</span>
              </figcaption>
              <a href={r.url} aria-label={`${r.name} ${onLinkedIn}`} rel="noopener">
                <LinkedInIcon />
              </a>
            </footer>
          </figure>
        ))}
      </div>
    </section>
  );
}
