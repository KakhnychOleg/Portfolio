import { describe, expect, it } from "vitest";
import { works } from "@/content/works";
import {
  categoriesOf,
  deliveredCount,
  filterByCategory,
  host,
  liveWorks,
  pickCases,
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

describe("relatedWorks", () => {
  it("returns live projects of the given categories, screenshots first, capped", async () => {
    const { relatedWorks } = await import("./works");
    const { works } = await import("@/content/works");
    const list = relatedWorks(works, ["care"], 4);
    expect(list.length).toBeLessThanOrEqual(4);
    expect(list.every((w) => w.category === "care" && !w.offline)).toBe(true);
    const firstWithout = list.findIndex((w) => !w.shot);
    if (firstWithout >= 0) expect(list.slice(firstWithout).every((w) => !w.shot)).toBe(true);
  });
});
