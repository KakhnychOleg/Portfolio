import { describe, expect, it } from "vitest";
import {
  advanceMorph,
  beginMorph,
  createSwarm,
  easeInOutCubic,
  fitTargets,
  mulberry32,
  rasterize,
  sampleDots,
  settle,
  STAGES,
  stepDots,
  stepPointer,
  sweepDelay,
} from "./dots";

function bitmap(w: number, h: number, opaque: (x: number, y: number) => boolean) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) if (opaque(x, y)) data[(y * w + x) * 4 + 3] = 255;
  return data;
}

describe("monogram dots", () => {
  it("is deterministic for a seed", () => {
    const a = mulberry32(7);
    const b = mulberry32(7);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("samples only opaque pixels on the grid and colours the right part red", () => {
    const w = 480;
    const h = 100;
    const dots = sampleDots(
      bitmap(w, h, (x) => x < 40 || x > 400),
      w,
      h,
    );
    expect(dots.length).toBeGreaterThan(0);
    expect(dots.every((d) => d.x < 40 || d.x > 400)).toBe(true);
    expect(dots.filter((d) => d.red).every((d) => d.x > w * 0.76)).toBe(true);
  });

  it("refuses fractional sizes, which would break the pixel index", () => {
    expect(() => sampleDots(new Uint8ClampedArray(16), 2.5, 2)).toThrow(/integer/);
  });

  it("pushes dots near the pointer away and lets far ones rest", () => {
    const dots = sampleDots(
      bitmap(200, 200, () => true),
      200,
      200,
    );
    const near = dots.find((d) => d.ox === 100 && d.oy === 100)!;
    const far = dots[0];
    stepDots(dots, 104, 100, 200);
    expect(near.x).toBeLessThan(100);
    expect(far.x).toBe(far.ox);
  });
});

describe("morphing swarm", () => {
  const G = 72;

  it("rasterises outlines, filled boxes and one-cell lines", () => {
    const outline = rasterize([{ kind: "box", x0: 0, y0: 0, x1: 0.5, y1: 0.5 }], 10);
    expect(outline).toHaveLength(16); // 5×5 border
    const filled = rasterize([{ kind: "box", x0: 0, y0: 0, x1: 0.5, y1: 0.5, fill: true }], 10);
    expect(filled).toHaveLength(25);
    const line = rasterize([{ kind: "box", x0: 0, y0: 0.5, x1: 1, y1: 0.5, fill: true }], 10);
    expect(line).toHaveLength(10);
    expect(new Set(line.map((c) => c.y))).toEqual(new Set([5.5]));
  });

  it("lets later primitives paint red over earlier ones and sorts cells by x, then y", () => {
    const cells = rasterize(
      [
        { kind: "box", x0: 0, y0: 0, x1: 1, y1: 1, fill: true },
        { kind: "disc", x: 0.5, y: 0.5, r: 0.2, red: true },
      ],
      20,
    );
    expect(cells).toHaveLength(400);
    expect(cells.find((c) => c.x === 10.5 && c.y === 10.5)?.red).toBe(true);
    expect(cells[0].red).toBe(false);
    for (let k = 1; k < cells.length; k++) {
      const a = cells[k - 1];
      const b = cells[k];
      expect(a.x < b.x || (a.x === b.x && a.y < b.y)).toBe(true);
    }
  });

  it("draws three stages with a red accent and a dot budget that fits the canvas", () => {
    expect(STAGES).toHaveLength(3);
    for (const stage of STAGES) {
      const cells = rasterize(stage, G);
      expect(cells.length).toBeGreaterThan(300);
      expect(cells.length).toBeLessThan(1500);
      expect(cells.some((c) => c.red)).toBe(true);
      expect(cells.some((c) => !c.red)).toBe(true);
    }
  });

  it("gives every dot a target: spares hide at scale 0, surplus cells are skipped evenly", () => {
    const cells = rasterize([{ kind: "box", x0: 0, y0: 0, x1: 1, y1: 0.1, fill: true }], 10);
    const more = fitTargets(cells, 25);
    expect(Array.from(more.scale).filter((s) => s === 1)).toHaveLength(10);
    expect(new Set(Array.from(more.x))).toEqual(new Set(cells.map((c) => c.x)));
    const fewer = fitTargets(cells, 5);
    expect(Array.from(fewer.scale).every((s) => s === 1)).toBe(true);
    expect(Array.from(fewer.x)).toEqual([0.5, 2.5, 4.5, 6.5, 8.5]);
    expect(() => fitTargets([], 3)).toThrow();
  });

  it("eases in and out symmetrically", () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(1)).toBe(1);
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5);
    expect(easeInOutCubic(0.25)).toBeCloseTo(1 - easeInOutCubic(0.75));
    expect(easeInOutCubic(0.1)).toBeLessThan(0.1);
  });

  it("staggers the sweep from left to right", () => {
    expect(sweepDelay(0, G, 500)).toBe(0);
    expect(sweepDelay(G / 2, G, 500)).toBe(250);
    expect(sweepDelay(G * 2, G, 500)).toBe(500);
    expect(sweepDelay(-3, G, 500)).toBe(0);
  });

  it("morphs from the scatter onto the stage and reports when every dot has arrived", () => {
    const targets = fitTargets(rasterize(STAGES[1], G), 600);
    const sw = createSwarm(600, G);
    expect(Array.from(sw.s).every((s) => s === 0)).toBe(true);
    beginMorph(sw, targets, (i) => sweepDelay(targets.x[i], G, 400));
    expect(advanceMorph(sw, 0, 1000)).toBe(false);
    expect(advanceMorph(sw, 900, 1000)).toBe(false);
    expect(advanceMorph(sw, 1400, 1000)).toBe(true);
    for (let i = 0; i < sw.n; i++) {
      expect(sw.x[i]).toBeCloseTo(targets.x[i]);
      expect(sw.y[i]).toBeCloseTo(targets.y[i]);
      expect(sw.s[i]).toBe(targets.scale[i]);
      expect(sw.red[i]).toBe(targets.red[i]);
    }
  });

  it("is deterministic and settles instantly for reduced motion", () => {
    expect(Array.from(createSwarm(50, G).x)).toEqual(Array.from(createSwarm(50, G).x));
    const targets = fitTargets(rasterize(STAGES[0], G), 400);
    const sw = createSwarm(400, G);
    settle(sw, targets);
    expect(Array.from(sw.x)).toEqual(Array.from(targets.x));
    expect(advanceMorph(sw, 1000, 1000)).toBe(true);
    expect(Array.from(sw.y)).toEqual(Array.from(targets.y)); // a stray tick changes nothing
  });

  it("pushes dots near the pointer and returns to rest when it leaves", () => {
    const targets = fitTargets(rasterize(STAGES[2], G), 500);
    const sw = createSwarm(500, G);
    settle(sw, targets);
    const i = 250;
    stepPointer(sw, sw.x[i] + 1, sw.y[i], G * 0.2, G * 0.05);
    expect(sw.px[i]).toBeLessThan(0);
    let moved = Infinity;
    for (let k = 0; k < 200 && moved > 0.001; k++) moved = stepPointer(sw, -1e4, -1e4, G * 0.2, 4);
    expect(moved).toBeLessThanOrEqual(0.001);
    expect(Math.abs(sw.px[i])).toBeLessThan(0.01);
  });
});
