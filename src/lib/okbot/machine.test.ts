import { describe, expect, it } from "vitest";
import {
  type BotEvent,
  type BotState,
  CALM_LIMIT,
  MISSION,
  MISSION_TOTAL,
  type Env,
  type Floor,
  T,
  initialState,
  isStriking,
  isVisible,
  poseFor,
  reduce,
} from "./machine";

const floor: Floor = { id: 0, x0: 100, x1: 900, y: 1000 };

const env = (over: Partial<Env> = {}): Env => ({
  world: {
    gravity: 2400,
    drag: 0.4,
    restitution: 0.45,
    spinDamping: 1.5,
    left: 0,
    right: 1000,
    top: 0,
    bottom: 4000,
    escapeSpeed: 2600,
    segments: [floor],
  },
  logo: { left: 20, top: 20, right: 80, bottom: 50 },
  logoSize: 0.4,
  rand: () => 0.5,
  ...over,
});

const apply = (s: BotState, ...events: BotEvent[]) => events.reduce(reduce, s);

/** Runs ticks at 60 fps for `seconds`. */
function run(s: BotState, seconds: number, e: Env = env()): BotState {
  let cur = s;
  for (let i = 0; i < Math.round(seconds * 60); i++)
    cur = reduce(cur, { type: "tick", dt: 1 / 60, env: e });
  return cur;
}

const spawn: BotEvent = {
  type: "spawn",
  from: { x: 50, y: 50 },
  to: { x: 500, y: 1000 },
  platform: floor,
};

/** A bot standing idle on the floor, no bug coming soon. */
const standing = (): BotState => ({
  ...initialState,
  mode: "idle",
  x: 500,
  y: 1000,
  platform: floor,
  plan: 100,
  bugIn: 1000,
});

describe("appearing", () => {
  it("emerges from the logo, jumps down and lands on the spot", () => {
    let s = reduce(initialState, spawn);
    expect(s.mode).toBe("emerging");
    expect(isVisible(s)).toBe(false); // the logo letters animate first
    s = run(s, T.stand + 0.1);
    expect(isVisible(s)).toBe(true);
    expect(s.size).toBeLessThan(1);
    s = run(s, T.jump);
    expect(s.mode).toBe("landing");
    expect([s.x, s.y]).toEqual([500, 1000]);
    expect(run(s, T.land + 0.05).mode).toBe("idle");
  });

  it("ignores a spawn while already out", () => {
    const s = standing();
    expect(reduce(s, spawn)).toBe(s);
  });

  it("can be woken again after going home or away", () => {
    expect(reduce({ ...initialState, mode: "inLogo" }, spawn).mode).toBe("emerging");
    expect(reduce({ ...initialState, mode: "gone" }, spawn).mode).toBe("emerging");
  });
});

describe("walking", () => {
  it("walks after resting and turns at the section's end", () => {
    let s: BotState = { ...standing(), mode: "walking", plan: 100, x: 860, dir: 1 };
    s = run(s, 2);
    expect(s.dir).toBe(-1);
    expect(s.x).toBeLessThan(900);
    expect(s.x).toBeGreaterThan(100);
  });

  it("goes home to the logo after a minute without attention", () => {
    const s = run({ ...standing(), calm: CALM_LIMIT - 0.01 }, 0.05);
    expect(s.mode).toBe("returning");
  });
});

describe("hover", () => {
  it("startles, falls on his back, lies, then gets up", () => {
    let s = reduce(standing(), { type: "hover" });
    expect(s.mode).toBe("startled");
    s = run(s, T.startle + 0.02);
    expect(s.mode).toBe("falling");
    s = run(s, T.fall + 0.02);
    expect(s.mode).toBe("lying");
    expect(poseFor(s).eyes).toBe("x");
    s = run(s, T.lie + 0.02);
    expect(s.mode).toBe("gettingUp");
    s = run(s, T.getUp + 0.02);
    expect(s.mode).toBe("idle");
  });

  it("does nothing while he is already down or flying", () => {
    const lying: BotState = { ...standing(), mode: "lying" };
    expect(reduce(lying, { type: "hover" })).toBe(lying);
  });
});

describe("drag and throw", () => {
  const dragged = () =>
    apply(
      standing(),
      { type: "grab", x: 510, y: 970, t: 0 },
      { type: "move", x: 520, y: 900, t: 16 },
      { type: "move", x: 560, y: 820, t: 32 },
      { type: "move", x: 600, y: 760, t: 48 },
    );

  it("follows the pointer, keeping where he was grabbed", () => {
    const s = dragged();
    expect(s.mode).toBe("dragged");
    expect([s.x, s.y]).toEqual([590, 790]);
  });

  it("is thrown with the pointer's velocity", () => {
    const s = reduce(dragged(), { type: "release", t: 50, overLogo: false });
    expect(s.mode).toBe("flying");
    expect(s.vx).toBeGreaterThan(1000);
    expect(s.vy).toBeLessThan(0);
    expect(s.spin).not.toBe(0);
  });

  it("lands on the section below and stands up", () => {
    let s: BotState = {
      ...standing(),
      mode: "flying",
      x: 500,
      y: 600,
      vx: 0,
      vy: 0,
      platform: null,
    };
    s = run(s, 1.2);
    expect(s.mode === "landing" || s.mode === "idle").toBe(true);
    expect(s.y).toBe(1000);
    expect(s.platform).toBe(floor);
    expect(run(s, T.land + 0.1).mode).toBe("idle");
  });

  it("goes home when released over the logo", () => {
    let s = reduce(dragged(), { type: "release", t: 50, overLogo: true });
    expect(s.mode).toBe("returning");
    s = run(s, T.ret + 0.05);
    expect(s.mode).toBe("inLogo");
    expect(isVisible(s)).toBe(false);
  });

  it("goes home when thrown onto the logo", () => {
    const s: BotState = { ...standing(), mode: "flying", x: 50, y: 70, vx: 0, vy: -1200 };
    expect(run(s, 0.05).mode).toBe("returning");
  });

  it("leaves for good when thrown off the page", () => {
    const s: BotState = { ...standing(), mode: "flying", x: 900, y: 600, vx: 5000, vy: -300 };
    expect(run(s, 0.5).mode).toBe("gone");
  });

  it("cannot be grabbed while hidden or in the logo", () => {
    const grab: BotEvent = { type: "grab", x: 0, y: 0, t: 0 };
    expect(reduce(initialState, grab).mode).toBe("hidden");
    expect(reduce({ ...initialState, mode: "inLogo" }, grab).mode).toBe("inLogo");
  });
});

describe("bug hunt", () => {
  it("spots a bug, sneaks up, slashes it in two and bows", () => {
    let s: BotState = { ...standing(), bugIn: 0.01, dir: 1, x: 300 };
    s = run(s, 0.05);
    expect(s.bug).not.toBeNull();
    expect(s.bug!.x).toBeGreaterThan(800); // appeared at the end he faces
    // Walk towards it until he notices.
    s = { ...s, mode: "walking", plan: 100 };
    let saw: string[] = [];
    let striking = false;
    for (let i = 0; i < 60 * 30 && s.mode !== "bowing"; i++) {
      s = reduce(s, { type: "tick", dt: 1 / 60, env: env() });
      if (!saw.includes(s.mode)) saw = [...saw, s.mode];
      striking ||= isStriking(s) && poseFor(s).katana;
    }
    expect(saw).toEqual(expect.arrayContaining(["hunting", "sneaking", "slashing", "bowing"]));
    expect(striking).toBe(true);
    expect(s.bug?.dead).not.toBeNull();
    s = run(s, T.bow + 0.05);
    expect(s.mode).toBe("walking");
    expect(s.bug).toBeNull();
  });

  it("hides the katana outside the strike", () => {
    expect(poseFor(standing()).katana).toBe(false);
    expect(poseFor({ ...standing(), mode: "slashing", t: 0.5 }).katana).toBe(false);
  });
});

describe("layout", () => {
  it("keeps him on his section when it moves", () => {
    const moved = { ...floor, y: 1100 };
    const s = reduce(standing(), { type: "layout", floors: [moved] });
    expect(s.y).toBe(1100);
    expect(s.platform).toBe(moved);
  });
});

describe("timeout", () => {
  it("sends him home", () => {
    expect(reduce(standing(), { type: "timeout" }).mode).toBe("returning");
  });
});

describe("bug mission (from the command palette)", () => {
  const mission: BotEvent = { ...spawn, to: { x: 476, y: 1000 }, bugX: 500 } as BotEvent;

  it("shows the bug at once and keeps it still while he comes out", () => {
    const s = apply(initialState, mission);
    expect(s.mission).toBe(true);
    expect(s.bug).toEqual({ x: 500, dir: -1, dead: null });
    expect(run(s, 0.8).bug?.x).toBe(500);
  });

  it("jumps out, slashes the bug, bows and is back in the logo in about five seconds", () => {
    let s = apply(initialState, mission);
    const modes = new Set<string>();
    let slashedAt = -1;
    for (let i = 0; i < Math.round((MISSION_TOTAL + 0.3) * 60); i++) {
      s = reduce(s, { type: "tick", dt: 1 / 60, env: env() });
      modes.add(s.mode);
      if (slashedAt < 0 && s.bug?.dead === 0) slashedAt = i / 60;
    }
    expect([...modes]).toEqual(
      expect.arrayContaining(["emerging", "landing", "slashing", "bowing", "returning", "inLogo"]),
    );
    expect(modes.has("walking")).toBe(false);
    expect(s.mode).toBe("inLogo");
    expect(s.mission).toBe(false);
    expect(slashedAt).toBeGreaterThan(1.5);
    expect(MISSION_TOTAL).toBeGreaterThanOrEqual(4.5);
    expect(MISSION_TOTAL).toBeLessThanOrEqual(6);
  });

  it("is called off when the visitor grabs him", () => {
    const out = run(
      apply(initialState, mission),
      MISSION.stand + MISSION.jump + MISSION.land + 0.1,
    );
    const grabbed = reduce(out, { type: "grab", x: out.x, y: out.y - 20, t: 0 });
    expect(grabbed.mode).toBe("dragged");
    expect(grabbed.mission).toBe(false);
  });
});
