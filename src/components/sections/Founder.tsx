import Image from "next/image";
import { BookLink } from "@/components/ui/BookingDialog";
import { Arrow, LinkedInIcon } from "@/components/ui/Icons";
import type { Dictionary } from "@/content/en/dictionary";
import { site } from "@/content/site";

/** About block: photo, a short thesis and four principles a team can hold Oleh to. */
export function Founder({
  t,
  onLinkedIn,
  cv,
}: {
  t: Dictionary["founder"];
  onLinkedIn: string;
  /** Optional CV download label — used on About, omitted on the home page. */
  cv?: string;
}) {
  return (
    <section className="sec wrap" id="about" aria-labelledby="about-title">
      <div className="founder">
        <figure className="founder-photo">
          <Image
            src={site.person.photo}
            alt={t.photoAlt}
            width={800}
            height={800}
            sizes="(max-width: 1000px) 26rem, 34vw"
          />
          <figcaption>
            <div>
              <b>{site.person.name}</b>
              <span>{t.role}</span>
            </div>
            <a href={site.linkedin} aria-label={`${site.person.name} ${onLinkedIn}`} rel="noopener">
              <LinkedInIcon />
            </a>
          </figcaption>
        </figure>
        <div>
          <p className="label">{t.label}</p>
          <h2 className="title" id="about-title">
            {t.title}
          </h2>
          <blockquote>{t.quote}</blockquote>
          <ol className="principles">
            {t.principles.map((p, i) => (
              <li key={p.title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <b>{p.title}</b>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="hero-cta founder-cta">
            <BookLink url={site.booking} className="btn btn-accent">
              {t.cta} <Arrow />
            </BookLink>
            {cv ? (
              <a className="btn btn-ghost" href={site.cv} download>
                {cv} <Arrow />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
