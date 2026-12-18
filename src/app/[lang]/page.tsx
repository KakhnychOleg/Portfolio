import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { JsonLd } from "@/components/ui/JsonLd";
import { expertiseItems } from "@/i18n/expertise";
import { reviews, stack } from "@/content/sections";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { contentFor } from "@/i18n/content";
import { casePages, casesLabels, localizeWorks } from "@/i18n/sections";
import { personSchema, webSiteSchema } from "@/i18n/schema";
import { liveWorks, pickCases } from "@/lib/works";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const content = await contentFor(params);
  const { t } = content;
  const all = localizeWorks(content, works);
  const live = liveWorks(all);
  return (
    <main id="top">
      <JsonLd data={[personSchema(content), webSiteSchema(content)]} />
      <Hero t={t} marquee={live.map((w) => w.name)} contactHref="#contact" />
      <Stack stack={stack} t={t.stack} />
      <Cases
        cases={pickCases(all)}
        archive={live}
        pages={casePages(content, all)}
        t={casesLabels(content)}
      />
      <TrustStrip
        title={t.why.trustTitle}
        items={t.why.trustFigures}
        delivered={site.projectsDelivered}
      />
      <Reviews t={t.reviews} reviews={reviews} onLinkedIn={t.ui.onLinkedIn} />
      <Services items={expertiseItems(content)} t={t.services} />
      <Process steps={t.process.steps} t={{ ...t.process, cta: t.ui.discussProject }} />
      <Engagement t={t.engagement} />
      <Contact content={content} />
    </main>
  );
}
