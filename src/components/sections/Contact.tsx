import Image from "next/image";
import { BookLink } from "@/components/ui/BookingDialog";
import { ChannelIcon } from "@/components/ui/Icons";
import { buttonVariants } from "@/components/ui/button";
import { channels } from "@/content/channels";
import { site } from "@/content/site";
import type { Content } from "@/i18n/content";
import { ContactForm } from "./ContactForm";

const messengers = channels.filter((c) => c.id === "tg" || c.id === "wa" || c.id === "vb");

/** The conversation starts here. Ends every page, right above the footer. */
export function Contact({ content }: { content: Content }) {
  const { t } = content;
  return (
    <section
      className="section-y scroll-mt-0 bg-paper"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <h2 id="contact-title" className="t-h2">
            {t.contact.title}
          </h2>
          <p className="t-lead mt-5 max-w-[24em] text-muted">{t.contact.lead}</p>
          <p className="mt-8 font-semibold lg:mt-12">{t.contact.or}</p>
          <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
            {messengers.map((c) => (
              <li key={c.id}>
                <a
                  className="flex min-h-12 items-center gap-2.5 rounded-full bg-white pr-5 pl-1.5 font-semibold no-underline"
                  href={c.href}
                >
                  <ChannelIcon id={c.id} />
                  {t.channels[c.id]}
                </a>
              </li>
            ))}
          </ul>
          <BookLink
            url={site.booking}
            className={`${buttonVariants({ variant: "text", size: "text" })} mt-4`}
          >
            {t.ui.bookCall}
          </BookLink>
        </div>
        <ContactForm
          email={site.email}
          locale={content.locale}
          t={t.contact.form}
          avatar={
            <Image
              src={site.person.photo}
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-full object-cover"
            />
          }
        />
      </div>
    </section>
  );
}
