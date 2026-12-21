import Image from "next/image";
import type { ReactNode } from "react";
import { Carousel } from "@/components/ui/Carousel";
import type { Content } from "@/i18n/content";
import { cn } from "@/lib/cn";

type Key = keyof Content["t"]["home"]["benefits"]["items"];

const shot = (name: string) => (
  <Image
    src={`/images/shots/${name}-desktop.webp`}
    alt=""
    width={1440}
    height={900}
    // Close to the first screen now: must not compete with its headline.
    fetchPriority="low"
    sizes="(max-width: 767px) 90vw, 34rem"
    className="absolute right-[-35%] bottom-0 left-8 h-[52%] w-[34rem] max-w-none rounded-tl-xl object-cover object-left-top"
  />
);
const figure = (value: string) => (
  <p className="mt-auto text-[clamp(6.5rem,11vw,9.5rem)] leading-[0.85] font-extrabold tracking-[-0.07em]">
    {value}
  </p>
);

const cards: { key: Key; look: string; art: ReactNode }[] = [
  { key: "speed", look: "glow-ink text-white", art: figure("90+") },
  { key: "payments", look: "glow-paper text-ink", art: shot("novasnap") },
  { key: "languages", look: "glow-brand text-white", art: shot("ucoil") },
  { key: "search", look: "glow-paper text-ink", art: figure("10+") },
  { key: "growth", look: "glow-ink text-white", art: shot("poldingroup") },
];

/** Five reasons, one per card, each with a number or a real project behind it. */
export function Benefits({ content }: { content: Content }) {
  const t = content.t.home.benefits;
  return (
    <section className="section-y overflow-clip" aria-labelledby="why-title">
      <h2 id="why-title" className="t-h2 wrap mb-10 md:mb-14">
        {t.title}
      </h2>
      <Carousel label={t.title} prev={t.prev} next={t.next}>
        {cards.map(({ key, look, art }) => (
          <li key={key} className="min-w-0 shrink-0 basis-[min(25rem,88%)] pl-4 lg:pl-5">
            <article
              className={cn(
                "relative flex h-[32rem] flex-col overflow-hidden rounded-[1.75rem] p-7 md:h-[35rem] md:p-8",
                look,
              )}
            >
              <h3 className="t-h3">{t.items[key].title}</h3>
              <p className="mt-3 text-lg leading-[1.45]">{t.items[key].text}</p>
              {art}
            </article>
          </li>
        ))}
      </Carousel>
    </section>
  );
}
