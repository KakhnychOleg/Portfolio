"use client";

import { useEffect, useId, useRef, useState } from "react";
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
    <section className="sec wrap" id="reviews" aria-labelledby="reviews-title">
      <p className="label">{t.label}</p>
      <h2 className="title" id="reviews-title">
        {t.title}
      </h2>
      <div className="reviews">
        {reviews.map((r) => (
          <ReviewCard key={r.url} review={r} t={t} onLinkedIn={onLinkedIn} />
        ))}
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  t,
  onLinkedIn,
}: {
  review: Review;
  t: Dictionary["reviews"];
  onLinkedIn: string;
}) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const textId = useId();
  const pRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = pRef.current;
    if (!el) return;

    const measure = () => {
      // Only measure while collapsed: line-clamp must be active.
      if (el.classList.contains("is-open")) return;
      setClamped(el.scrollHeight > el.clientHeight + 1);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [review.text, open]);

  const showToggle = clamped || open;

  return (
    <figure className="review">
      <blockquote className="review-quote">
        <p
          ref={pRef}
          id={textId}
          className={open ? "is-open" : "is-clamped"}
        >
          {review.text}
        </p>
        {showToggle ? (
          <button
            type="button"
            className="review-toggle"
            aria-expanded={open}
            aria-controls={textId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.collapse : t.expand}
          </button>
        ) : null}
      </blockquote>
      <footer>
        <figcaption>
          <b>{review.name}</b>
          <span>{review.role}</span>
        </figcaption>
        <a href={review.url} aria-label={`${review.name} ${onLinkedIn}`} rel="noopener">
          <LinkedInIcon />
        </a>
      </footer>
    </figure>
  );
}
