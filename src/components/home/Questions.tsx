import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/i18n/content";

/** The last doubts before writing. Native <details>, so it works without JavaScript. */
export function Questions({ content }: { content: Content }) {
  const { t, href } = content;
  const copy = t.home.faq;
  return (
    <section
      className="section-y wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16"
      aria-labelledby="questions-title"
    >
      <div>
        <h2 id="questions-title" className="t-h2">
          {copy.title}
        </h2>
        <a
          className={`${buttonVariants({ variant: "text", size: "text" })} mt-4`}
          href={href("/faq")}
        >
          {copy.all}
        </a>
      </div>
      <div className="border-0 border-t border-line">
        {copy.items.map(({ q, a }) => (
          <details key={q} name="home-faq" className="group border-0 border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl leading-snug font-bold tracking-[-0.025em]">{q}</h3>
              <Plus
                className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-[38em] pb-7 text-lg leading-[1.5] text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
