import { describe, expect, it } from "vitest";
import { en } from "@/content/en/dictionary";
import {
  breadcrumbList,
  creativeWork,
  faqPage,
  person,
  personId,
  serializeJsonLd,
  webPage,
  webSite,
} from "./json-ld";

const origin = "https://example.com";

const input = {
  url: origin,
  name: "Oleh Kakhnych",
  jobTitle: "Full-Stack Web Engineer",
  description: "Engineer",
  image: `${origin}/images/founder.webp`,
  email: "a@b.c",
  telephone: "+1",
  sameAs: ["https://www.linkedin.com/in/oleg-kakhnych/", "https://github.com/KakhnychOleg"],
  knowsAbout: ["React", "TypeScript"],
  worksFor: "Business Innovation Group",
  alumniOf: "Mykolaiv National Agrarian University",
};

describe("JSON-LD builders", () => {
  it("builds a Person with a stable id, employer and university", () => {
    const ld = person(input);
    expect(ld["@type"]).toBe("Person");
    expect(ld["@id"]).toBe(`${origin}/#person`);
    expect(ld.email).toBe("mailto:a@b.c");
    expect(ld.sameAs).toEqual(input.sameAs);
    expect(ld.worksFor).toEqual({ "@type": "Organization", name: "Business Innovation Group" });
    expect(ld.alumniOf).toMatchObject({ "@type": "CollegeOrUniversity" });
  });

  it("links the WebSite and inner pages back to the person", () => {
    const site = webSite({ url: origin, name: "Site", description: "d", inLanguage: "en" });
    expect(site.author).toEqual({ "@id": personId(origin) });
    const page = webPage({
      url: `${origin}/about`,
      name: "About",
      description: "d",
      inLanguage: "uk",
      origin,
    });
    expect(page.isPartOf).toEqual({ "@id": `${origin}/#website` });
    expect(page.about).toEqual({ "@id": personId(origin) });
  });

  it("describes a project as a CreativeWork created by the person", () => {
    const ld = creativeWork({
      name: "SoloDesk",
      description: "Site",
      url: "https://solodesk.ch/en-ch",
      page: `${origin}/work/solodesk`,
      image: `${origin}/images/shots/solodesk-desktop.webp`,
      keywords: ["React", "Astro"],
      inLanguage: "en",
      origin,
    });
    expect(ld["@type"]).toBe("CreativeWork");
    expect(ld.keywords).toBe("React, Astro");
    expect(ld.creator).toEqual({ "@id": personId(origin) });
  });

  it("builds FAQPage from the same FAQ data the page renders", () => {
    const faq = en.faq.items;
    const ld = faqPage(faq);
    expect(ld.mainEntity).toHaveLength(faq.length);
    expect(ld.mainEntity[0]).toEqual({
      "@type": "Question",
      name: faq[0].q,
      acceptedAnswer: { "@type": "Answer", text: faq[0].a },
    });
  });

  it("numbers breadcrumbs from 1", () => {
    const ld = breadcrumbList([
      { name: "Home", url: `${origin}/` },
      { name: "Work", url: `${origin}/work` },
    ]);
    expect(ld.itemListElement[1]).toMatchObject({ position: 2, name: "Work" });
  });

  it("escapes < so the content cannot close the script tag", () => {
    const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).text).toBe("</script><script>alert(1)</script>");
  });
});
