import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { Experience } from "@/components/sections/Experience";
import { FaqSection } from "@/components/sections/FaqSection";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { Why } from "@/components/sections/Why";
import { Writing } from "@/components/sections/Writing";
import { JsonLd } from "@/components/ui/JsonLd";
import { expertiseItems } from "@/i18n/expertise";
import { reviews, stack } from "@/content/sections";
import { works } from "@/content/works";
import { contentFor } from "@/i18n/content";
import { casePages, casesLabels, localizeWorks } from "@/i18n/sections";
import { personSchema, webSiteSchema } from "@/i18n/schema";
import { faqPage } from "@/lib/json-ld";
import { deliveredCount, liveWorks, pickCases } from "@/lib/works";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const content = await contentFor(params);
  const { t, href, locale } = content;
  const all = localizeWorks(content, works);
  const live = liveWorks(all);
  return (
    <main id="top">
      <JsonLd data={[personSchema(content), webSiteSchema(content), faqPage(t.faq.items)]} />
      <Hero t={t} marquee={live.map((w) => w.name)} contactHref={href("/contact")} />
      <Services items={expertiseItems(content)} t={t.services} />
      <Why t={t.why} delivered={deliveredCount(works)} />
      <Founder t={t.founder} onLinkedIn={t.ui.onLinkedIn} cv={t.ui.downloadCv} />
      <Reviews t={t.reviews} reviews={reviews} onLinkedIn={t.ui.onLinkedIn} />
      <Stack stack={stack} t={t.stack} />
      <Cases
        cases={pickCases(all)}
        archive={live}
        pages={casePages(content, all)}
        t={casesLabels(content)}
      />
      <Experience t={t.experience} limit={3} moreHref={href("/about#experience")} />
      <Process steps={t.process.steps} t={{ ...t.process, cta: t.ui.hireMe }} />
      <Engagement t={t.engagement} />
      <Writing t={t.writing} locale={locale} />
      <FaqSection items={t.faq.items} t={{ ...t.faq, cta: t.ui.askQuestion }} />
      <Contact content={content} />
    </main>
  );
}
