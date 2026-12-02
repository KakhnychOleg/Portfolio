import { expertiseMeta, expertiseSlugs } from "@/content/expertise";
import type { ExpertiseItem } from "@/content/types";
import { works } from "@/content/works";
import type { Content } from "./content";

/** Rows of the home page accordion, built from the expertise pages so the copy has one source. */
export function expertiseItems(content: Content): ExpertiseItem[] {
  return expertiseSlugs.map((slug) => {
    const copy = content.expertise[slug];
    const meta = expertiseMeta[slug];
    return {
      name: copy.name,
      text: copy.lead,
      list: copy.included.slice(0, 3).map((x) => x.title),
      tags: meta.stack,
      href: content.href(`/expertise/${slug}`),
      // Caption: the project in the screenshot, or the area itself for code cards.
      cap: works.find((w) => meta.shot && w.shot === meta.shot)?.name ?? copy.name,
      shot: meta.shot,
      code: meta.code,
    };
  });
}
