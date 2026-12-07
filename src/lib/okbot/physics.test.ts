import { describe, expect, it } from "vitest";
import { type Body, MAX_DT, type World, clampDt, isOffPage, step, throwVelocity } from "./physics";

const world = (over: Partial<World> = {}): World => ({
  gravity: 2000,
  drag: 0,
  restitution: 0.5,
  spinDamping: 0,
  left: 0,
  right: 1000,
  top: 0,
  bottom: 5000,
  escapeSpeed: 3000,
  segments: [],
  ...over,
});

const body = (over: Partial<Body> = {}): Body => ({
  x: 500,
  y: 100,
  vx: 0,
  vy: 0,
  angle: 0,
  spin: 0,
  ...over,
});

/** Steps at 60 fps for `seconds`, stopping at the first landing. */
function run(b: Body, w: World, seconds: number) {
  let current = b;
  for (let i = 0; i < seconds * 60; i++) {
    const r = step(current, 1 / 60, w);
    current = r.body;
    if (r.landed) return { body: current, landed: r.landed };
  }
  return { body: current, landed: null };
}

describe("step", () => {
  it("falls under gravity", () => {
    const { body: b } = step(body(), 1 / 60, world());
    expect(b.vy).toBeGreaterThan(0);
    expect(b.y).toBeGreaterThan(100);
  });

  it("clamps long frames", () => {
    expect(clampDt(1)).toBe(MAX_DT);
    expect(clampDt(-1)).toBe(0);
    const slow = step(body(), 5, world()).body;
    const capped = step(body(), MAX_DT, world()).body;
    expect(slow).toEqual(capped);
  });

  it("slows down with air drag", () => {
    const w = world({ gravity: 0, drag: 2 });
    const b = step(body({ vx: 600 }), 1 / 30, w).body;
    expect(b.vx).toBeLessThan(600);
    expect(b.vx).toBeGreaterThan(500);
  });

  it("bounces off a side wall with restitution", () => {
    const b = step(body({ x: 995, vx: 800 }), 1 / 60, world({ gravity: 0 })).body;
    expect(b.x).toBe(1000);
    expect(b.vx).toBeCloseTo(-400);
  });

  it("flies through a side wall when thrown hard enough", () => {
    const w = world({ gravity: 0 });
    const r = run(body({ x: 990, vx: 4000 }), w, 0.2);
    expect(isOffPage(r.body, w)).toBe(true);
  });

  it("bounces off the ceiling", () => {
    const b = step(body({ y: 2, vy: -600 }), 1 / 60, world({ gravity: 0 })).body;
    expect(b.y).toBe(0);
    expect(b.vy).toBeGreaterThan(0);
  });

  it("lands on a segment it crosses from above", () => {
    const seg = { x0: 300, x1: 700, y: 400 };
    const r = run(body(), world({ segments: [seg] }), 2);
    expect(r.landed).toBe(seg);
    expect(r.body.y).toBe(400);
    expect(r.body.vy).toBe(0);
  });

  it("ignores segments outside its horizontal range", () => {
    const seg = { x0: 0, x1: 200, y: 400 };
    const r = run(body(), world({ segments: [seg], bottom: 600 }), 3);
    expect(r.landed).not.toBe(seg);
  });

  it("ignores segments it is below, even while rising through them", () => {
    const seg = { x0: 0, x1: 1000, y: 400 };
    // Thrown upwards from below the segment: passes through it on the way up...
    const up = step(body({ y: 405, vy: -900 }), 1 / 60, world({ segments: [seg] }));
    expect(up.landed).toBeNull();
    expect(up.body.y).toBeLessThan(400);
    // ...and a body that starts below a segment never lands on it while falling.
    const below = run(body({ y: 450 }), world({ segments: [seg], bottom: 800 }), 2);
    expect(below.landed).not.toBe(seg);
  });

  it("lands on the highest segment crossed in one step", () => {
    const high = { x0: 0, x1: 1000, y: 120 };
    const low = { x0: 0, x1: 1000, y: 140 };
    const r = step(body({ vy: 3000 }), 1 / 60, world({ segments: [low, high] }));
    expect(r.landed).toBe(high);
  });

  it("settles on the document floor after bouncing", () => {
    const r = run(body({ y: 4900 }), world(), 5);
    expect(r.landed?.y).toBe(5000);
  });

  it("damps the spin", () => {
    const b = step(body({ spin: 360 }), 1 / 30, world({ spinDamping: 3 })).body;
    expect(b.spin).toBeLessThan(360);
    expect(b.angle).toBeGreaterThan(0);
  });
});

describe("throwVelocity", () => {
  it("measures the displacement over the recent window", () => {
    const samples = [
      { x: 0, y: 0, t: 0 },
      { x: 10, y: 0, t: 920 },
      { x: 40, y: -20, t: 950 },
      { x: 70, y: -40, t: 980 },
    ];
    const v = throwVelocity(samples, 1000, 100);
    // From (10, 0) at 920 ms to (70, −40) at 980 ms: 60 px and −40 px in 60 ms.
    expect(v.vx).toBeCloseTo(1000);
    expect(v.vy).toBeCloseTo(-666.67, 1);
  });

  it("is zero when the pointer stopped before release", () => {
    const samples = [
      { x: 0, y: 0, t: 0 },
      { x: 100, y: 0, t: 100 },
    ];
    expect(throwVelocity(samples, 600)).toEqual({ vx: 0, vy: 0 });
  });

  it("is zero without enough samples", () => {
    expect(throwVelocity([], 0)).toEqual({ vx: 0, vy: 0 });
    expect(throwVelocity([{ x: 1, y: 1, t: 0 }], 0)).toEqual({ vx: 0, vy: 0 });
  });
});
