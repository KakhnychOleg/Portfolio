import { Check } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/i18n/content";
import { cn } from "@/lib/cn";

const card = "relative flex flex-col overflow-hidden rounded-[1.75rem] p-7 md:p-9";

const cascade = [
  { src: "aviaoil", place: "left-[6%] top-[30%] z-0 w-[58%]" },
  { src: "newenergy", place: "right-[-8%] top-0 z-10 w-[62%]" },
  { src: "safarmes", place: "left-[22%] top-[52%] z-20 w-[66%]" },
];

/**
 * Three offers, entered through the visitor's situation rather than a service name.
 * `data-topic` preselects the matching answer in the contact form.
 */
export function Offers({ content }: { content: Content }) {
  const t = content.t.home.offers;
  return (
    <section id="offers" className="section-y wrap" aria-labelledby="offers-title">
      <h2 id="offers-title" className="t-h2 mb-10 md:mb-14">
        {t.title}
      </h2>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <article className={cn(card, "glow-ink pb-0! text-white lg:row-span-2")}>
          <p className="text-lg text-white/70">{t.build.when}</p>
          <h3 className="t-h3 mt-2 text-[clamp(2rem,3.6vw,3.25rem)]">{t.build.name}</h3>
          <p className="mt-4 max-w-[27em] text-lg leading-[1.45]">{t.build.text}</p>
          <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
            {t.build.list.map((x) => (
              <li key={x} className="rounded-full bg-white/12 px-4 py-2 text-[0.95rem]">
                {x}
              </li>
            ))}
          </ul>
          <a
            className={cn(buttonVariants({ size: "lg" }), "mt-8 self-start")}
            href="#contact"
            data-topic="build"
          >
            {t.build.cta}
          </a>
          <div className="relative mt-10 min-h-64 grow sm:min-h-80" aria-hidden="true">
            {cascade.map(({ src, place }) => (
              <Image
                key={src}
                src={`/images/shots/${src}-desktop.webp`}
                alt=""
                width={1440}
                height={900}
                sizes="(max-width: 1023px) 60vw, 24rem"
                className={cn(
                  "absolute h-auto rounded-lg shadow-[0_1.25rem_3rem_-0.5rem_rgb(0_0_0/0.8)]",
                  place,
                )}
              />
            ))}
          </div>
        </article>

        <article className={cn(card, "glow-paper")}>
          <p className="text-lg text-muted">{t.improve.when}</p>
          <h3 className="t-h3 mt-2">{t.improve.name}</h3>
          <p className="mt-3 max-w-[27em] text-lg leading-[1.45]">{t.improve.text}</p>
          <List items={t.improve.list} />
          <a
            className={cn(buttonVariants({ variant: "ink", size: "lg" }), "mt-8 self-start")}
            href="#contact"
            data-topic="improve"
          >
            {t.improve.cta}
          </a>
        </article>

        <article className={cn(card, "glow-brand text-white")}>
          <p className="text-lg">{t.audit.when}</p>
          <h3 className="t-h3 mt-2">{t.audit.name}</h3>
          <p className="mt-3 max-w-[27em] text-lg leading-[1.45]">{t.audit.text}</p>
          <List items={t.audit.list} />
          <a
            className={cn(buttonVariants({ variant: "light", size: "lg" }), "mt-8 self-start")}
            href="#contact"
            data-topic="audit"
          >
            {t.audit.cta}
          </a>
        </article>
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-lg">
      {items.map((x) => (
        <li key={x} className="flex items-center gap-2">
          <Check className="size-5 shrink-0" strokeWidth={2.75} aria-hidden="true" />
          {x}
        </li>
      ))}
    </ul>
  );
}
