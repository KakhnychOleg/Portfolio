import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";

type Props = PageProps<"/[lang]/contact">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/contact",
    title: t.pages.contact.metaTitle,
    description: t.pages.contact.metaDescription,
  });
}

export default async function ContactPage({ params }: Props) {
  const content = await contentFor(params);
  return (
    <main id="top" className="page-contact">
      <h1 className="sr-only">{content.t.pages.contact.metaTitle}</h1>
      <Contact content={content} />
    </main>
  );
}
