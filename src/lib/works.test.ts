import { describe, expect, it } from "vitest";
import { expertiseMeta } from "@/content/expertise";
import { works } from "@/content/works";
import {
  caseWorks,
  categoriesOf,
  deliveredCount,
  filterByCategory,
  findCase,
  host,
  liveWorks,
  otherProjects,
  pickCases,
  relatedCases,
  slugify,
  workSlug,
} from "./works";

describe("works helpers", () => {
  it("strips www from hosts", () => {
    expect(host("https://www.allis-trade.com.ua")).toBe("allis-trade.com.ua");
    expect(host("https://solodesk.ch/en-ch")).toBe("solodesk.ch");
  });

  it("counts grouped rows by their count", () => {
    expect(deliveredCount([{ ...works[0] }, { ...works[0], count: 14 }])).toBe(15);
    expect(deliveredCount(works)).toBe(47);
  });

  it("keeps only live projects, each with a screenshot", () => {
    const live = liveWorks(works);
    expect(live).toHaveLength(21);
    expect(live.every((w) => w.shot)).toBe(true);
  });

  it("picks case studies in order and rejects unknown names", () => {
    expect(pickCases(works).map((w) => w.name)).toEqual([
      "SoloDesk",
      "LedgerPeek",
      "NovaSnap",
      "EZ Blockchain",
      "Polding Group",
      "Sauna Zeder",
    ]);
    expect(() => pickCases(works, ["Nope"])).toThrow(/not in works/);
    expect(() => pickCases(works, ["Admintech"])).toThrow(/live site/);
  });

  it("filters by category and lists categories in first-seen order", () => {
    const cases = pickCases(works);
    expect(categoriesOf(cases)).toEqual(["saas", "platform", "corporate", "ecommerce"]);
    expect(filterByCategory(cases, "saas").map((w) => w.name)).toEqual(["SoloDesk", "LedgerPeek"]);
    expect(filterByCategory(cases, "all")).toHaveLength(6);
  });
});

describe("case pages", () => {
  it("slugifies project names into URL-safe segments", () => {
    expect(slugify("EZ Blockchain")).toBe("ez-blockchain");
    expect(slugify("Overwatch-Clan")).toBe("overwatch-clan");
    expect(slugify("HR System & Solutions")).toBe("hr-system-and-solutions");
    expect(slugify("  Venus Med Clinic ")).toBe("venus-med-clinic");
  });

  it("gives every live project with a shot a unique page", () => {
    const cases = caseWorks(works);
    expect(cases).toHaveLength(21);
    const slugs = cases.map(workSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(findCase(works, "solodesk")?.name).toBe("SoloDesk");
    expect(findCase(works, "admintech")).toBeUndefined();
  });

  it("only claims a phone mockup where the phone screenshot exists", () => {
    // Device mockups need both shots; the rest fall back to a browser frame.
    for (const w of pickCases(works)) expect(w.mobileShot, w.name).toBe(true);
  });

  it("suggests related projects from the same category first, never the project itself", () => {
    const solodesk = findCase(works, "solodesk")!;
    const related = relatedCases(works, solodesk, 3);
    expect(related).toHaveLength(3);
    expect(related[0].category).toBe("saas");
    expect(related.map((w) => w.name)).not.toContain("SoloDesk");
  });

  it("points every expertise area at live projects only", () => {
    for (const [slug, meta] of Object.entries(expertiseMeta)) {
      expect(() => pickCases(works, meta.works), slug).not.toThrow();
    }
  });
});

describe("otherProjects", () => {
  it("folds Cupidworld affiliates into one network row", () => {
    const rows = otherProjects(works);
    const cupid = rows.find((r) => r.work.name === "Cupidworld")!;
    expect(cupid).toMatchObject({ sites: 5, network: true });
    expect(rows.some((r) => r.work.partOf)).toBe(false);
  });

  it("keeps grouped freelance sites as one row with their count", () => {
    const rows = otherProjects(works);
    expect(rows.find((r) => r.work.count === 14)).toMatchObject({ sites: 14, network: false });
    expect(rows.every((r) => r.work.offline)).toBe(true);
  });
});
