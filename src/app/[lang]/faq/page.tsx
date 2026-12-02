import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import { faqPage } from "@/lib/json-ld";

type Props = PageProps<"/[lang]/faq">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return pageMetadata({
    locale,
    path: "/faq",
    title: t.pages.faq.metaTitle,
    description: t.pages.faq.metaDescription,
  });
}

export default async function FaqPage({ params }: Props) {
  const content = await contentFor(params);
  const { t } = content;
  return (
    <main id="top">
      <JsonLd data={[faqPage(t.faq.items)]} />
      <FaqSection items={t.faq.items} t={{ ...t.faq, cta: t.ui.askQuestion }} asPage />
      <Contact content={content} />
    </main>
  );
}
