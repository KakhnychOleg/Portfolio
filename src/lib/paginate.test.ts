import { describe, expect, it } from "vitest";
import { moreLabel, paginate } from "./paginate";

const list = Array.from({ length: 21 }, (_, i) => i);

describe("paginate", () => {
  it("shows the first page and counts the rest", () => {
    const page = paginate(list, 12);
    expect(page.items).toHaveLength(12);
    expect(page.rest).toBe(9);
    expect(page.next).toBe(6);
    expect(moreLabel(page)).toBe("Show 6 more (9 left)");
  });

  it("caps the last step at what is left", () => {
    const page = paginate(list, 18);
    expect(page.next).toBe(3);
    expect(moreLabel(page)).toBe("Show 3 more (3 left)");
  });

  it("clamps counts beyond the list and below zero", () => {
    expect(paginate(list, 99)).toMatchObject({ rest: 0, next: 0 });
    expect(paginate(list, 99).items).toHaveLength(21);
    expect(paginate(list, -5).items).toHaveLength(0);
  });
});
