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

export function liveWorks(works: Work[]): Work[] {
  return works.filter((w) => !w.offline);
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

/** Live projects from the given categories, those with screenshots first, at most `limit`. */
export function relatedWorks(works: Work[], categories: Category[], limit: number): Work[] {
  return liveWorks(works)
    .filter((w) => categories.includes(w.category) && !w.count)
    .sort((a, b) => Number(Boolean(b.shot)) - Number(Boolean(a.shot)))
    .slice(0, limit);
}
