/**
 * OK-bot behaviour as a pure state machine: `reduce(state, event)` returns the next state.
 * Time only moves through `tick` events and randomness comes in through `env.rand`, so every
 * transition can be tested without a browser, a clock or Math.random.
 */
import {
  type Sample,
  type Segment,
  type World,
  clampDt,
  isOffPage,
  step,
  throwVelocity,
} from "./physics";
import { POSES, type Pose, mixPose, walkPose } from "./rig";

export type Mode =
  | "hidden"
  | "emerging"
  | "walking"
  | "idle"
  | "hunting"
  | "sneaking"
  | "slashing"
  | "bowing"
  | "startled"
  | "falling"
  | "lying"
  | "gettingUp"
  | "dragged"
  | "flying"
  | "landing"
  | "returning"
  | "inLogo"
  | "gone";

/** A section's top edge he can walk on. `id` lets a re-measured layout keep his place. */
export interface Floor extends Segment {
  id: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface Bug {
  x: number;
  dir: 1 | -1;
  /** Seconds since it was slashed; null while it crawls. */
  dead: number | null;
}

export interface BotState {
  mode: Mode;
  /** Seconds in the current mode. */
  t: number;
  /** Seconds since the visitor last touched him; at CALM_LIMIT he goes home to the logo. */
  calm: number;
  /** Feet position, document px. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Spin while flying (deg, deg/s). */
  angle: number;
  spin: number;
  /** Facing: 1 = right, −1 = left. */
  dir: 1 | -1;
  /** Size relative to full (the logo-sized figure grows to 1 while jumping out). */
  size: number;
  platform: Floor | Segment | null;
  /** Start and end of the jump out of the logo; start of the trip back. */
  from: Point;
  to: Point;
  bug: Bug | null;
  /** Seconds until the next bug shows up. */
  bugIn: number;
  /** Seconds left in the current walk or rest. */
  plan: number;
  /** Walk-cycle phase (radians). */
  phase: number;
  /** Seconds to the next blink; below zero the eyes are closed. */
  blink: number;
  /** Offset from the pointer to his feet while dragged, and the pointer's recent path. */
  grab: Point;
  samples: Sample[];
  /**
   * A bug hunt asked for from the command palette: the bug is already on the page, he jumps out of
   * the logo straight at it, slashes it, bows and goes home. Faster timings (MISSION), ~4 s total.
   */
  mission: boolean;
}

export interface Env {
  world: World<Floor>;
  /** The header logo, document px: thrown onto it, he goes home. */
  logo: Rect;
  /** Size of the figure when it sits in the logo, relative to full size. */
  logoSize: number;
  rand: () => number;
}

export type BotEvent =
  | { type: "spawn"; from: Point; to: Point; platform: Floor; bugX?: number }
  | { type: "tick"; dt: number; env: Env; elapsed?: number }
  | { type: "hover" }
  | { type: "grab"; x: number; y: number; t: number }
  | { type: "move"; x: number; y: number; t: number }
  | { type: "release"; t: number; overLogo: boolean }
  | { type: "layout"; floors: readonly Floor[] }
  | { type: "timeout" };

// Timings (seconds) and speeds (px/s).
export const T = {
  stand: 0.7,
  jump: 0.65,
  land: 0.45,
  notice: 0.45,
  slash: 0.55,
  strike: 0.18,
  bow: 1.2,
  startle: 0.35,
  fall: 0.5,
  lie: 1.5,
  getUp: 0.7,
  ret: 0.55,
} as const;
/** Mission timings: the whole “bug → ninja → slash → home” scene takes about four seconds. */
export const MISSION = {
  stand: 1.0,
  jump: 0.7,
  land: 0.25,
  bow: 0.7,
  ret: 0.7,
} as const;
/** Mission scene length in seconds (bug shows → he is back in the logo). */
export const MISSION_TOTAL =
  MISSION.stand + MISSION.jump + MISSION.land + T.slash + MISSION.bow + MISSION.ret;
export const CALM_LIMIT = 60;
const WALK_SPEED = 46;
const SNEAK_SPEED = 32;
const BUG_SPEED = 16;
const EDGE = 24;
const NOTICE = 220;
const REACH = 24;

export const initialState: BotState = {
  mode: "hidden",
  t: 0,
  calm: 0,
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  angle: 0,
  spin: 0,
  dir: 1,
  size: 1,
  platform: null,
  from: { x: 0, y: 0 },
  to: { x: 0, y: 0 },
  bug: null,
  bugIn: 6,
  plan: 2,
  phase: 0,
  blink: 3,
  grab: { x: 0, y: 0 },
  samples: [],
  mission: false,
};

/** Duration of a timed step, shortened during a mission. */
const dur = (s: BotState, key: keyof typeof MISSION): number => (s.mission ? MISSION[key] : T[key]);

const OUT: readonly Mode[] = ["hidden", "inLogo", "gone"];
const CALM: readonly Mode[] = ["walking", "idle"];
const HOVERABLE: readonly Mode[] = ["walking", "idle", "hunting", "sneaking", "bowing", "landing"];
const UNGRABBABLE: readonly Mode[] = [...OUT, "emerging", "returning", "dragged"];

/** True while the figure is on the page (not hidden, not in the logo, not mid-logo-animation). */
export function isVisible(s: BotState): boolean {
  if (OUT.includes(s.mode)) return false;
  return !(s.mode === "emerging" && s.t < dur(s, "stand"));
}

const to = (s: BotState, mode: Mode, patch: Partial<BotState> = {}): BotState => ({
  ...s,
  ...patch,
  mode,
  t: 0,
});

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const easeOut = (k: number) => 1 - (1 - k) ** 3;
const easeInOut = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const clamp01 = (k: number) => Math.min(1, Math.max(0, k));
const center = (r: Rect): Point => ({ x: (r.left + r.right) / 2, y: r.bottom });

export function reduce(s: BotState, e: BotEvent): BotState {
  switch (e.type) {
    case "spawn":
      if (!OUT.includes(s.mode)) return s;
      return to(initialState, "emerging", {
        x: e.from.x,
        y: e.from.y,
        from: e.from,
        to: e.to,
        platform: e.platform,
        dir: e.to.x >= e.from.x ? 1 : -1,
        ...(e.bugX === undefined
          ? {}
          : { mission: true, bug: { x: e.bugX, dir: e.bugX >= e.to.x ? -1 : 1, dead: null } }),
      });
    case "hover":
      // Touching him calls the mission off: after that he behaves as usual.
      return HOVERABLE.includes(s.mode) ? to(s, "startled", { calm: 0, mission: false }) : s;
    case "grab":
      if (UNGRABBABLE.includes(s.mode) || !isVisible(s)) return s;
      return to(s, "dragged", {
        calm: 0,
        mission: false,
        grab: { x: s.x - e.x, y: s.y - e.y },
        samples: [{ x: e.x, y: e.y, t: e.t }],
        platform: null,
        angle: 0,
        spin: 0,
        size: 1,
      });
    case "move":
      if (s.mode !== "dragged") return s;
      return {
        ...s,
        x: e.x + s.grab.x,
        y: e.y + s.grab.y,
        samples: [...s.samples.slice(-15), { x: e.x, y: e.y, t: e.t }],
      };
    case "release": {
      if (s.mode !== "dragged") return s;
      if (e.overLogo) return to(s, "returning", { from: { x: s.x, y: s.y } });
      const { vx, vy } = throwVelocity(s.samples, e.t);
      const spin = Math.max(-900, Math.min(900, vx * 0.3));
      return to(s, "flying", { vx, vy, spin, angle: 0, samples: [] });
    }
    case "layout":
      return relayout(s, e.floors);
    case "timeout":
      if (OUT.includes(s.mode) || ["emerging", "returning", "dragged", "flying"].includes(s.mode))
        return s;
      return to(s, "returning", { from: { x: s.x, y: s.y } });
    case "tick":
      return tick(s, e.dt, e.env, e.elapsed ?? e.dt);
  }
}

/** Keeps him on his section when the layout moves (images load, a list expands). */
function relayout(s: BotState, floors: readonly Floor[]): BotState {
  const p = s.platform;
  if (!p || !("id" in p)) return s;
  const next = floors.find((f) => f.id === p.id);
  if (!next) return s;
  const onFloor = !["dragged", "flying", "emerging", "returning"].includes(s.mode);
  const x = Math.min(next.x1 - EDGE, Math.max(next.x0 + EDGE, s.x));
  return { ...s, platform: next, ...(onFloor ? { x, y: next.y } : {}) };
}

function tick(prev: BotState, rawDt: number, env: Env, elapsed: number): BotState {
  if (OUT.includes(prev.mode)) return prev;
  const dt = clampDt(rawDt);
  const r = env.rand;
  let s: BotState = { ...prev, t: prev.t + dt, calm: prev.calm + elapsed };

  // Blinking: closed for 0.12 s every few seconds.
  s.blink -= dt;
  if (s.blink < -0.12) s.blink = 2.5 + r() * 3;

  // The bug crawls along the platform, turning at its ends; a slashed one only ages. A mission
  // bug waits where it appeared, so the jump lands right next to it.
  if (s.bug && s.platform && (!s.mission || s.bug.dead !== null)) {
    const b = s.bug;
    if (b.dead !== null) s.bug = { ...b, dead: b.dead + dt };
    else {
      let x = b.x + b.dir * BUG_SPEED * dt;
      let dir = b.dir;
      if (x < s.platform.x0 + 8) [x, dir] = [s.platform.x0 + 8, 1];
      if (x > s.platform.x1 - 8) [x, dir] = [s.platform.x1 - 8, -1];
      s.bug = { ...b, x, dir };
    }
  }

  if (CALM.includes(s.mode) && s.calm >= CALM_LIMIT) {
    return to(s, "returning", { from: { x: s.x, y: s.y }, bug: null });
  }

  switch (s.mode) {
    case "emerging": {
      if (s.t < dur(s, "stand")) return { ...s, size: env.logoSize };
      const k = clamp01((s.t - dur(s, "stand")) / dur(s, "jump"));
      s.x = lerp(s.from.x, s.to.x, k);
      s.y = lerp(s.from.y, s.to.y, k) - Math.sin(Math.PI * k) * 110;
      s.size = lerp(env.logoSize, 1, easeOut(k));
      if (k >= 1) return to(s, "landing", { x: s.to.x, y: s.to.y, size: 1 });
      return s;
    }
    case "walking":
    case "idle":
      return calmTick(s, dt, r);
    case "hunting":
      return s.t >= T.notice ? to(s, "sneaking") : s;
    case "sneaking": {
      if (!s.bug || s.bug.dead !== null) return to(s, "walking", { plan: 3 });
      const d = s.bug.x - s.x;
      s.dir = d >= 0 ? 1 : -1;
      if (Math.abs(d) <= REACH || s.t > 10) return to(s, "slashing");
      s.x += s.dir * SNEAK_SPEED * dt;
      s.phase += dt * 6;
      return s;
    }
    case "slashing":
      if (s.bug && s.bug.dead === null && s.t >= T.strike) s.bug = { ...s.bug, dead: 0 };
      return s.t >= T.slash ? to(s, "bowing") : s;
    case "bowing":
      if (s.t < dur(s, "bow")) return s;
      return s.mission
        ? to(s, "returning", { from: { x: s.x, y: s.y } })
        : to(s, "walking", { bug: null, bugIn: 14 + r() * 14, plan: 4 });
    case "startled":
      return s.t >= T.startle ? to(s, "falling") : s;
    case "falling":
      return s.t >= T.fall ? to(s, "lying") : s;
    case "lying":
      return s.t >= T.lie ? to(s, "gettingUp") : s;
    case "gettingUp":
      return s.t >= T.getUp ? to(s, "idle", { plan: 1 + r() * 1.5 }) : s;
    case "dragged":
      return { ...s, calm: 0 };
    case "flying": {
      const res = step(s, dt, env.world);
      s = { ...s, ...res.body, calm: 0 };
      if (isOffPage(res.body, env.world)) return to(s, "gone", { bug: null });
      const logo = env.logo;
      const overLogo =
        s.x >= logo.left && s.x <= logo.right && s.y - 20 >= logo.top && s.y - 20 <= logo.bottom;
      if (overLogo) return to(s, "returning", { from: { x: s.x, y: s.y } });
      if (res.landed) {
        // A bug left on the old section does not follow him.
        return to(s, "landing", {
          platform: res.landed,
          vx: 0,
          vy: 0,
          angle: 0,
          spin: 0,
          bug: null,
          dir: s.vx < 0 ? -1 : 1,
        });
      }
      return s;
    }
    case "landing":
      if (s.t < dur(s, "land")) return s;
      if (s.mission && s.bug) return to(s, "slashing", { dir: s.bug.x >= s.x ? 1 : -1 });
      return to(s, "idle", { plan: 0.8 + r() });
    case "returning": {
      const k = clamp01(s.t / dur(s, "ret"));
      const home = center(env.logo);
      s.x = lerp(s.from.x, home.x, easeInOut(k));
      s.y = lerp(s.from.y, home.y, easeInOut(k)) - Math.sin(Math.PI * k) * 70;
      s.size = lerp(1, env.logoSize, easeInOut(k));
      if (k >= 1) return to(s, "inLogo", { bug: null, size: env.logoSize, mission: false });
      return s;
    }
    default:
      return s;
  }
}

/** Walking and resting: pace the section, turn at its ends, and keep an eye out for bugs. */
function calmTick(s: BotState, dt: number, r: () => number): BotState {
  const p = s.platform;
  if (!p) return s;

  // A bug appears at one end of the section, preferably the one he walks towards.
  if (!s.bug) {
    s.bugIn -= dt;
    if (s.bugIn <= 0 && p.x1 - p.x0 >= 240) {
      const ahead = s.dir > 0 ? p.x1 - 12 : p.x0 + 12;
      const behind = s.dir > 0 ? p.x0 + 12 : p.x1 - 12;
      const x = Math.abs(ahead - s.x) >= 140 ? ahead : behind;
      s.bug = { x, dir: x > s.x ? -1 : 1, dead: null };
    }
  }
  if (s.bug && s.bug.dead === null && Math.abs(s.bug.x - s.x) <= NOTICE) {
    return to(s, "hunting", { dir: s.bug.x >= s.x ? 1 : -1 });
  }

  // Once a bug is about, he wanders towards it instead of at random.
  const toBug: 1 | -1 | null = s.bug ? (s.bug.x >= s.x ? 1 : -1) : null;
  if (toBug && s.mode === "walking") s.dir = toBug;
  s.plan -= dt;
  if (s.mode === "idle") {
    if (s.plan > 0) return s;
    const turn = r() < 0.35 ? (-s.dir as 1 | -1) : s.dir;
    return to(s, "walking", { plan: 3 + r() * 4, dir: toBug ?? turn });
  }
  s.x += s.dir * WALK_SPEED * dt;
  s.phase += dt * 8;
  if (s.x <= p.x0 + EDGE) [s.x, s.dir] = [p.x0 + EDGE, 1];
  if (s.x >= p.x1 - EDGE) [s.x, s.dir] = [p.x1 - EDGE, -1];
  return s.plan <= 0 ? to(s, "idle", { plan: 1.5 + r() * 2 }) : s;
}

/** Jump out of the logo: limbs out, tails streaming. */
const JUMP: Pose = { ...POSES.flying, eyes: "open", lean: 0 };
const DANGLE: Pose = { ...POSES.hovered, lean: 0, eyes: "x", tails: -30 };
const NOTICED: Pose = { ...POSES.idle, eyes: "focus", tails: 35, crouch: 4 };

/** The pose to draw for a state. Pure, so it can be tested and called once per frame. */
export function poseFor(s: BotState): Pose {
  const blink = (p: Pose): Pose =>
    s.blink < 0 && p.eyes === "open" ? { ...p, eyes: "closed" } : p;
  switch (s.mode) {
    case "emerging":
      return mixPose(JUMP, POSES.landing, clamp01((s.t - dur(s, "stand")) / dur(s, "jump")));
    case "walking":
      return blink(walkPose(s.phase));
    case "hunting":
      return mixPose(POSES.idle, NOTICED, s.t / T.notice);
    case "sneaking": {
      const w = Math.sin(s.phase);
      return { ...POSES.sneak, legL: -34 + w * 12, legR: 30 - w * 12 };
    }
    case "slashing": {
      // Wind up, strike, hold, then ease off; the katana is out only around the strike.
      const k = s.t / T.slash;
      const p = k < 0.3 ? mixPose(POSES.sneak, POSES.slash, k / 0.3) : POSES.slash;
      const settled = k > 0.75 ? mixPose(p, POSES.idle, (k - 0.75) / 0.25) : p;
      return { ...settled, katana: isStriking(s) };
    }
    case "bowing": {
      const k = s.t / dur(s, "bow");
      if (k < 0.3) return mixPose(POSES.idle, POSES.bow, k / 0.3);
      return k > 0.75 ? mixPose(POSES.bow, POSES.idle, (k - 0.75) / 0.25) : POSES.bow;
    }
    case "startled": {
      const p = mixPose(POSES.idle, POSES.hovered, easeOut(s.t / T.startle));
      return { ...p, lean: p.lean + Math.sin(s.t * 45) * 4 };
    }
    case "falling":
      return mixPose(POSES.hovered, POSES.fallen, clamp01(s.t / T.fall) ** 2);
    case "lying":
      return POSES.fallen;
    case "gettingUp":
      return mixPose(POSES.fallen, POSES.idle, easeInOut(clamp01(s.t / T.getUp)));
    case "dragged": {
      const w = Math.sin(s.t * 14);
      return { ...DANGLE, legL: -10 + w * 10, legR: 14 - w * 10, arms: w * 8 };
    }
    case "flying":
      return POSES.flying;
    case "landing": {
      const k = s.t / dur(s, "land");
      return k < 0.35 ? POSES.landing : mixPose(POSES.landing, POSES.idle, (k - 0.35) / 0.65);
    }
    case "returning":
      return mixPose(POSES.idle, { ...JUMP, eyes: "closed" }, s.t / dur(s, "ret"));
    default:
      return blink(POSES.idle);
  }
}

/** True during the katana strike: the sword and the red arc show only then. */
export function isStriking(s: BotState): boolean {
  return s.mode === "slashing" && s.t >= 0.08 && s.t <= 0.36;
}
