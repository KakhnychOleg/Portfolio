import { describe, expect, it } from "vitest";
import { en } from "@/content/en/dictionary";
import { breadcrumbList, faqPage, professionalService, serializeJsonLd } from "./json-ld";

const faq = en.faq.items;
const services = en.services.items.map((s) => ({ name: s.name, description: s.text }));

const brand = {
  name: "OK Studio",
  url: "https://example.com",
  description: "Agency",
  email: "a@b.c",
  phone: "+1",
  areaServed: ["Europe"],
  founder: { name: "Oleh Kakhnych", role: "Founder & CEO" },
  sameAs: ["https://www.linkedin.com/in/oleg-kakhnych/"],
};

describe("JSON-LD builders", () => {
  it("builds a ProfessionalService with the founder and an offer per service", () => {
    const ld = professionalService(brand, services);
    expect(ld["@type"]).toBe("ProfessionalService");
    expect(ld.founder).toMatchObject({ "@type": "Person", name: "Oleh Kakhnych" });
    expect(ld.hasOfferCatalog["@type"]).toBe("OfferCatalog");
    expect(ld.hasOfferCatalog.itemListElement).toHaveLength(services.length);
    expect(ld.hasOfferCatalog.itemListElement[0].itemOffered.name).toBe(services[0].name);
  });

  it("builds FAQPage from the same FAQ data the page renders", () => {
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
      { name: "Home", url: "https://example.com/" },
      { name: "Services", url: "https://example.com/services" },
    ]);
    expect(ld.itemListElement[1]).toMatchObject({ position: 2, name: "Services" });
  });

  it("escapes < so the content cannot close the script tag", () => {
    const out = serializeJsonLd({ text: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).text).toBe("</script><script>alert(1)</script>");
  });
});
