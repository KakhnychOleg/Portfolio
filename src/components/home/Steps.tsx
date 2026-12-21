import { Check, Lock } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Content } from "@/i18n/content";
import { ProgressLine } from "./ProgressLine";

/**
 * Four steps, each with the thing the client actually receives: a question, a plan,
 * a page on the phone, a live address. What is asked of the client is stated in every step.
 */
export function Steps({ content }: { content: Content }) {
  const { t } = content;
  const copy = t.home.steps;
  const art: ReactNode[] = [
    <Question key="q" text={copy.art.question} />,
    <Plan key="p" title={copy.art.plan} rows={copy.art.rows} />,
    <Pages key="s" />,
    <Domain key="d" address={copy.art.domain} live={copy.art.live} />,
  ];
  return (
    <section id="process" className="bg-paper" aria-labelledby="process-title">
      <div className="wrap section-y grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-32">
          <h2 id="process-title" className="t-h2 lg:text-[clamp(2.5rem,4.2vw,3.75rem)]">
            {copy.title}
          </h2>
          <p className="t-lead mt-3 text-muted lg:mt-5">{copy.lead}</p>
          <a className={`${buttonVariants({ size: "lg" })} mt-6 lg:mt-8`} href="#contact">
            {t.ui.discussProject}
          </a>
        </div>
        <ol className="relative grid list-none gap-4 p-0 pl-9 md:pl-14">
          <ProgressLine className="absolute top-8 bottom-8 left-[0.6875rem] w-0.5 overflow-hidden bg-[#d6d6d2] md:left-[1.1875rem]" />
          {copy.items.map((step, i) => (
            <li
              key={step.name}
              className="relative grid items-center gap-6 rounded-[1.75rem] bg-white p-6 md:grid-cols-[1fr_15rem] md:gap-8 md:p-8"
            >
              <span
                className="absolute top-6 -left-9 grid size-6 place-items-center rounded-full bg-ink text-xs font-bold text-white md:top-8 md:-left-14 md:size-10 md:text-base"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="t-h3">{step.name}</h3>
                <p className="mt-3 text-lg leading-[1.45]">{step.text}</p>
                <p className="mt-3 text-muted">
                  {copy.yours} {step.you}
                </p>
              </div>
              <div aria-hidden="true">{art[i]}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Question({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2.5">
      <Image
        src={site.person.photo}
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0 rounded-full object-cover"
      />
      <p className="rounded-2xl rounded-bl-md bg-ink px-4 py-3 leading-snug text-white">{text}</p>
    </div>
  );
}

function Plan({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-[0_1rem_2.5rem_-1.25rem_rgb(14_14_15/0.35)]">
      <b>{title}</b>
      <ul className="mt-3 grid list-none gap-2.5 p-0">
        {rows.map((row) => (
          <li
            key={row}
            className="flex items-center justify-between border-0 border-t border-line pt-2.5"
          >
            {row} <Check className="size-4.5 text-ok" strokeWidth={3} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pages() {
  return (
    <div className="relative h-52 overflow-hidden rounded-xl glow-brand">
      <Image
        src="/images/shots/brillant-mobile.webp"
        alt=""
        width={780}
        height={1688}
        sizes="9rem"
        className="mx-auto mt-6 h-auto w-32 rounded-t-2xl border-4 border-b-0 border-ink"
      />
    </div>
  );
}

function Domain({ address, live }: { address: string; live: string }) {
  return (
    <div className="grid gap-3">
      <p className="flex min-h-12 items-center gap-2.5 rounded-full border border-line bg-paper px-5 font-semibold">
        <Lock className="size-4 shrink-0 text-ok" strokeWidth={2.5} />
        {address}
      </p>
      <p className="flex items-center gap-2 pl-5 font-semibold text-ok">
        <span className="size-2.5 rounded-full bg-ok" /> {live}
      </p>
    </div>
  );
}
