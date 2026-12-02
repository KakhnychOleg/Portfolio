import { describe, expect, it } from "vitest";
import { BASE, ROWS, keyPolygons, quad, xAt } from "./laptop-base";

describe("laptop base geometry", () => {
  it("insets the back edge and spans the full width at the front", () => {
    expect(xAt(0, 0)).toBe(BASE.back);
    expect(xAt(1, 0)).toBe(BASE.width - BASE.back);
    expect(xAt(0, BASE.depth)).toBe(0);
    expect(xAt(1, BASE.depth)).toBe(BASE.width);
  });

  it("is symmetric around the centre", () => {
    for (const y of [0, 30, 74, BASE.depth]) {
      expect(xAt(0.2, y) + xAt(0.8, y)).toBeCloseTo(BASE.width);
    }
  });

  it("draws one polygon per key", () => {
    const total = ROWS.reduce((n, r) => n + r.keys.length, 0);
    expect(keyPolygons()).toHaveLength(total);
  });

  it("makes a quad wider at the front than at the back", () => {
    const pts = quad(0.4, 0.6, 10, 60)
      .split(" ")
      .map((p) => p.split(",").map(Number));
    const backWidth = pts[1][0] - pts[0][0];
    const frontWidth = pts[2][0] - pts[3][0];
    expect(frontWidth).toBeGreaterThan(backWidth);
  });

  it("keeps every key inside the deck", () => {
    for (const poly of keyPolygons()) {
      for (const [x, y] of poly.split(" ").map((p) => p.split(",").map(Number))) {
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(BASE.depth);
        expect(x).toBeGreaterThanOrEqual(xAt(0, y) - 0.01);
        expect(x).toBeLessThanOrEqual(xAt(1, y) + 0.01);
      }
    }
  });
});
