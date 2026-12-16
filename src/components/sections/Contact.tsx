import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { BookLink } from "@/components/ui/BookingDialog";
import { Arrow } from "@/components/ui/Icons";
import { site } from "@/content/site";
import type { Content } from "@/i18n/content";
import { ContactForm } from "./ContactForm";

/**
 * Dark panel with the contact form; the site footer sits inside the same panel. Ends every page.
 * Messenger links live in the header menu and the footer right below, so they are not repeated here.
 */
export function Contact({ content }: { content: Content }) {
  const { t } = content;
  return (
    <section className="dark panel contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <p className="label">{t.contact.label}</p>
            <h2 id="contact-title">
              {t.contact.title} <span>{t.contact.titleAccent}</span>
            </h2>
            <div className="ceo">
              <Image src={site.person.photo} alt="" width={64} height={64} sizes="4rem" />
              <div>
                <b>{site.person.name}</b>
                <span>
                  {t.founder.role}. {t.contact.note}
                </span>
              </div>
            </div>
            <div className="contact-actions">
              <BookLink url={site.booking} className="btn btn-accent contact-book">
                {t.ui.bookCall} <Arrow />
              </BookLink>
              <a className="btn btn-ghost contact-book" href={site.cv} download>
                {t.ui.downloadCv} <Arrow />
              </a>
            </div>
          </div>
          <ContactForm
            topics={t.contact.topics}
            email={site.email}
            locale={content.locale}
            t={t.contact.form}
          />
        </div>
        <Footer content={content} />
      </div>
    </section>
  );
}
