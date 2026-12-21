import { Quote } from "lucide-react";
import Image from "next/image";
import { LinkedInIcon } from "@/components/ui/Icons";
import { reviews } from "@/content/sections";
import type { Review } from "@/content/types";
import type { Content } from "@/i18n/content";
import { cn } from "@/lib/cn";

const looks = ["glow-brand text-white", "glow-ink text-white", "glow-brand text-white"];

/** One sentence from each real LinkedIn recommendation; the full text is a click away. */
export function Voices({ content }: { content: Content }) {
  const t = content.t.home.voices;
  return (
    <section className="section-y wrap pb-0!" aria-labelledby="voices-title">
      <h2 id="voices-title" className="t-h2 max-w-[15em]">
        {t.title}
      </h2>
      <ul className="mt-10 grid list-none gap-4 p-0 md:mt-14 lg:grid-cols-3 lg:gap-5">
        {reviews.map((review, i) => (
          <li key={review.name}>
            <figure className="m-0 flex h-full flex-col rounded-[1.75rem] glow-paper p-7 md:p-8">
              <Quote
                className="-ml-1 size-16 fill-current text-brand"
                strokeWidth={0}
                aria-hidden="true"
              />
              <blockquote className="m-0 mt-5 text-[1.375rem] leading-[1.35] font-semibold tracking-[-0.02em] md:text-2xl md:leading-[1.3]">
                {t.items[i].quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4 pt-8">
                <Portrait review={review} look={looks[i % looks.length]} />
                <span className="min-w-0 leading-snug">
                  <b className="block text-lg">{review.name}</b>
                  <span className="text-muted">{t.items[i].role}</span>
                </span>
              </figcaption>
              <a
                className="mt-6 flex min-h-12 items-center gap-2.5 border-0 border-t border-solid border-line pt-5 font-semibold no-underline hover:text-brand-dark"
                href={review.url}
                target="_blank"
                rel="noopener"
              >
                <LinkedInIcon />
                {t.more} <span className="sr-only">{review.name}</span>
              </a>
            </figure>
          </li>
        ))}
      </ul>
      {t.note && <p className="mt-5 text-sm text-muted">{t.note}</p>}
    </section>
  );
}

function Portrait({ review, look }: { review: Review; look: string }) {
  if (review.photo)
    return (
      <Image
        src={review.photo}
        alt=""
        width={64}
        height={64}
        className="size-16 shrink-0 rounded-full object-cover"
      />
    );
  const initials = review.name
    .split(" ")
    .map((word) => word[0])
    .join("");
  return (
    <span
      className={cn(
        "grid size-16 shrink-0 place-items-center rounded-full text-xl font-bold tracking-tight",
        look,
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
