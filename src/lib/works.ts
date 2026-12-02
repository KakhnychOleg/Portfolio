import type { Category, Work } from "@/content/types";

export const CASE_STUDY_NAMES = [
  "SoloDesk",
  "LedgerPeek",
  "NovaSnap",
  "EZ Blockchain",
  "Polding Group",
  "Sauna Zeder",
] as const;

/** Hostname without "www.", e.g. "solodesk.ch". */
export function host(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

/** URL-safe slug: "EZ Blockchain" → "ez-blockchain", "HR System & Solutions" → "hr-system-and-solutions". */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const workSlug = (work: Work) => slugify(work.name);

export function liveWorks(works: Work[]): Work[] {
  return works.filter((w) => !w.offline);
}

/** Live single projects with a screenshot: each one gets a page under /work/<slug>. */
export function caseWorks(works: Work[]): Work[] {
  return liveWorks(works).filter((w) => w.shot && !w.count);
}

export function findCase(works: Work[], slug: string): Work | undefined {
  return caseWorks(works).find((w) => workSlug(w) === slug);
}

/** Every site delivered, counting grouped rows (e.g. "14 freelance sites") by their count. */
export function deliveredCount(works: Work[]): number {
  return works.reduce((n, w) => n + (w.count ?? 1), 0);
}

/** Picks the case studies in the given order; throws if a name is missing so data typos fail the build. */
export function pickCases(works: Work[], names: readonly string[] = CASE_STUDY_NAMES): Work[] {
  return names.map((name) => {
    const work = works.find((w) => w.name === name);
    if (!work) throw new Error(`Case study "${name}" is not in works.ts`);
    if (work.offline || !work.shot)
      throw new Error(`Case study "${name}" needs a live site and a shot`);
    return work;
  });
}

/** Categories present in a list, in first-seen order. */
export function categoriesOf(works: Work[]): Category[] {
  return [...new Set(works.map((w) => w.category))];
}

export function filterByCategory(works: Work[], category: Category | "all"): Work[] {
  return category === "all" ? works : works.filter((w) => w.category === category);
}

/** Other live projects for a case page: same category first, then the rest, at most `limit`. */
export function relatedCases(works: Work[], work: Work, limit: number): Work[] {
  const others = caseWorks(works).filter((w) => w.name !== work.name);
  const same = others.filter((w) => w.category === work.category);
  const rest = others.filter((w) => w.category !== work.category);
  return [...same, ...rest].slice(0, limit);
}

export interface OtherProject {
  work: Work;
  /** Sites this row stands for: the project itself plus its affiliates, or a group's count. */
  sites: number;
  /** The row folds a network of affiliated sites. */
  network: boolean;
}

/**
 * Offline projects for the "Other projects" list. Affiliates (`partOf`) fold into their main
 * project's row, so a network of five sites reads as one line.
 */
export function otherProjects(works: Work[]): OtherProject[] {
  const offline = works.filter((w) => w.offline);
  return offline
    .filter((w) => !w.partOf)
    .map((work) => {
      const affiliates = offline.filter((w) => w.partOf === work.name).length;
      return { work, sites: (work.count ?? 1) + affiliates, network: affiliates > 0 };
    });
}
