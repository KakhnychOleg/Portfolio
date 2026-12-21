import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Content } from "@/i18n/content";
import { RevealText } from "./RevealText";

/** Who the client will talk to. Three facts from the resume, no slogans. */
export function Person({ content }: { content: Content }) {
  const { t, href } = content;
  const copy = t.home.person;
  return (
    <section className="dark glow-ink" aria-label={t.founder.label}>
      <div className="wrap section-y">
        <Image
          src={site.person.photo}
          alt={t.founder.photoAlt}
          width={128}
          height={128}
          className="size-28 rounded-full object-cover md:size-32"
        />
        <RevealText
          text={copy.text}
          className="mt-8 max-w-[19em] text-[clamp(1.9rem,4.7vw,4rem)] leading-[1.14] font-extrabold tracking-[-0.045em]"
        />
        <dl className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3">
          {copy.facts.map(([value, note]) => (
            <div key={note} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 max-w-[18em] text-lg leading-snug text-white/70">{note}</dt>
              <dd className="text-[clamp(3rem,6vw,5rem)] leading-none font-extrabold tracking-[-0.06em]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <a
          className={`${buttonVariants({ variant: "light", size: "lg" })} mt-12`}
          href={href("/about")}
        >
          {copy.more}
        </a>
      </div>
    </section>
  );
}
