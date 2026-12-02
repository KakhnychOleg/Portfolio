import type { CasesLabels } from "@/components/sections/Cases";
import type { Work } from "@/content/types";
import type { Content } from "./content";

export function casesLabels({ t }: Content): CasesLabels {
  return {
    ...t.cases,
    all: t.ui.all,
    visitSite: t.ui.visitSite,
    allProjects: t.ui.allProjects,
    more: t.ui.more,
    categories: t.categories,
  };
}

/** Works with summaries in the page's language. */
export function localizeWorks(content: Content, list: Work[]): Work[] {
  return list.map((w) => ({ ...w, summary: content.workSummary(w) }));
}
