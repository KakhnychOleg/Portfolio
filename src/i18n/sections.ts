import type { CasesLabels } from "@/components/sections/Cases";
import type { Work } from "@/content/types";
import { caseWorks, workSlug } from "@/lib/works";
import type { Content } from "./content";

export function casesLabels({ t }: Content): CasesLabels {
  return {
    ...t.cases,
    all: t.ui.all,
    visitSite: t.ui.visitSite,
    projectDetails: t.ui.projectDetails,
    allProjects: t.ui.allProjects,
    more: t.ui.more,
    categories: t.categories,
  };
}

/** Works with summaries in the page's language. */
export function localizeWorks(content: Content, list: Work[]): Work[] {
  return list.map((w) => ({ ...w, summary: content.workSummary(w) }));
}

/** Case page path for every project that has one, keyed by name (for client components). */
export function casePages(content: Content, list: Work[]): Record<string, string> {
  return Object.fromEntries(
    caseWorks(list).map((w) => [w.name, content.href(`/work/${workSlug(w)}`)]),
  );
}
