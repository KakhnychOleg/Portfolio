import { Benefits } from "@/components/home/Benefits";
import { Offers } from "@/components/home/Offers";
import { Person } from "@/components/home/Person";
import { Projects } from "@/components/home/Projects";
import { Questions } from "@/components/home/Questions";
import { Steps } from "@/components/home/Steps";
import { Voices } from "@/components/home/Voices";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/ui/JsonLd";
import { contentFor } from "@/i18n/content";
import { personSchema, webSiteSchema } from "@/i18n/schema";

/** The selling page: promise and results, reasons, proof, offers, process, person, doubts, contact. */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const content = await contentFor(params);
  return (
    <main id="top">
      <JsonLd data={[personSchema(content), webSiteSchema(content)]} />
      <Hero content={content} />
      <Benefits content={content} />
      <Projects content={content} />
      <Voices content={content} />
      <Offers content={content} />
      <Steps content={content} />
      <Person content={content} />
      <Questions content={content} />
      <Contact content={content} />
    </main>
  );
}
