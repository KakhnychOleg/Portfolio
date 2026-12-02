import { BlogTeaser } from "@/components/blog/BlogTeaser";
import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { Engagement } from "@/components/sections/Engagement";
import { FaqSection } from "@/components/sections/FaqSection";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { Why } from "@/components/sections/Why";
import { JsonLd } from "@/components/ui/JsonLd";
import { reviews, stack } from "@/content/sections";
import { posts } from "@/content/blog";
import { works } from "@/content/works";
import { postCard } from "@/i18n/blog";
import { contentFor } from "@/i18n/content";
import { casesLabels, localizeWorks } from "@/i18n/sections";
import { organization } from "@/i18n/schema";
import { faqPage } from "@/lib/json-ld";
import { deliveredCount, liveWorks, pickCases } from "@/lib/works";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const content = await contentFor(params);
  const { t } = content;
  const all = localizeWorks(content, works);
  const live = liveWorks(all);
  return (
    <main id="top">
      <JsonLd data={[organization(content), faqPage(t.faq.items)]} />
      <Hero t={t} marquee={live.map((w) => w.name)} />
      <Services t={t.services} />
      <Why t={t.why} delivered={deliveredCount(works)} />
      <Founder t={t.founder} onLinkedIn={t.ui.onLinkedIn} />
      <Reviews t={t.reviews} reviews={reviews} onLinkedIn={t.ui.onLinkedIn} />
      <Stack stack={stack} t={t.stack} />
      <Cases cases={pickCases(all)} archive={live} t={casesLabels(content)} />
      <Process steps={t.process.steps} t={{ ...t.process, cta: t.ui.startProject }} />
      <Engagement t={t.engagement} />
      <BlogTeaser
        posts={posts.slice(0, 3).map((p) => postCard(content, p))}
        t={{ label: t.blog.fromBlog, title: t.blog.fromBlogTitle, all: t.blog.all }}
        href={content.href("/blog")}
      />
      <FaqSection items={t.faq.items} t={{ ...t.faq, cta: t.ui.askQuestion }} />
      <Contact content={content} />
    </main>
  );
}
