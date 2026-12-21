import { describe, expect, it } from "vitest";
import { COLS, fitWall, ROWS } from "./wall";

describe("fitWall", () => {
  it("never grows taller than the free area", () => {
    for (const area of [
      { x: 0, y: 380, width: 390, height: 300 },
      { x: 0, y: 330, width: 320, height: 110 },
      { x: 640, y: 0, width: 800, height: 836 },
    ]) {
      const { tile } = fitWall(area, 1.1);
      expect(tile * ROWS).toBeLessThan(area.height);
      expect(tile * COLS).toBeLessThanOrEqual(area.width * 1.1 + 0.001);
    }
  });
});
