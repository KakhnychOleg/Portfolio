/**
 * OK-bot rig: the "OK" logo stood up. O is the head (a wide oval with a red headband), K turned
 * 90° clockwise is the arm bar and the two legs. Everything lives in a 120 × 200 box with the
 * feet on y = 190; each part rotates around a joint, so a pose is just a set of angles and two
 * poses can be blended into each other.
 */

export type Eyes = "open" | "closed" | "x" | "focus";

export interface Pose {
  /** Whole-body rotation around the feet (deg). */
  lean: number;
  /** Arm-bar rotation around the shoulders (deg, + = clockwise). */
  arms: number;
  /** Leg angle from vertical (deg, − = forward/left, + = back/right). */
  legL: number;
  legR: number;
  /** Head rotation around the neck (deg). */
  headTilt: number;
  eyes: Eyes;
  /** Shows the katana in the right hand. */
  katana: boolean;
  /** Headband tails angle (deg): 0 = hanging, 60 = streaming back. */
  tails: number;
  /** Lowers the body (px): legs stay straight and spread wider. */
  crouch: number;
}

export const BOX = { width: 120, height: 200 } as const;
export const FLOOR = 190;
/**
 * Leg length: the K's diagonals at standard proportions. A K is about 0.62 as wide as it is tall
 * and its diagonals meet at the middle of the stem, so with the stem (arm bar) 96 long each
 * diagonal is √(60² + 48²) ≈ 77 and leaves the stem at ≈ 39° (atan 48/60).
 */
export const LEG = 77;
/** Leg angle from vertical in the resting pose: the K's diagonals at their natural angle. */
export const STANCE = 39;
export const SHOULDER: Point = [60, 94];
export const HIP_Y = 98;
/** Half the stroke width: the round end of a stroke reaches this far past its point. */
const HALF_STROKE = 6.5;

export type Point = readonly [number, number];

const IDLE: Pose = {
  lean: 0,
  arms: 0,
  legL: -STANCE,
  legR: STANCE,
  headTilt: 0,
  eyes: "open",
  katana: false,
  tails: 15,
  crouch: 0,
};

const pose = (p: Partial<Pose>): Pose => ({ ...IDLE, ...p });

/** The approved poses. */
export const POSES = {
  idle: IDLE,
  walkA: pose({ legL: -34, legR: 30, arms: -4 }),
  walkB: pose({ legL: 14, legR: -20, arms: 4 }),
  sneak: pose({ crouch: 9, legL: -50, legR: 46, arms: -6, eyes: "focus", tails: 40 }),
  slash: pose({ katana: true, arms: -28, lean: 6, legL: -48, legR: 42, eyes: "focus", tails: 55 }),
  bow: pose({ headTilt: 24, eyes: "closed" }),
  hovered: pose({ lean: -10, arms: 18, legL: -22, legR: 48, tails: -20 }),
  fallen: pose({ lean: -90, eyes: "x", tails: 0 }),
  flying: pose({ lean: 25, arms: -20, legL: -60, legR: 64, eyes: "x", tails: 70 }),
  landing: pose({ crouch: 14, legL: -56, legR: 56, arms: 10, eyes: "closed", tails: 30 }),
} satisfies Record<string, Pose>;

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Blends two poses: angles interpolate, discrete fields (eyes, katana) switch halfway. */
export function mixPose(a: Pose, b: Pose, k: number): Pose {
  const t = Math.min(1, Math.max(0, k));
  const late = t >= 0.5;
  return {
    lean: lerp(a.lean, b.lean, t),
    arms: lerp(a.arms, b.arms, t),
    legL: lerp(a.legL, b.legL, t),
    legR: lerp(a.legR, b.legR, t),
    headTilt: lerp(a.headTilt, b.headTilt, t),
    tails: lerp(a.tails, b.tails, t),
    crouch: lerp(a.crouch, b.crouch, t),
    eyes: late ? b.eyes : a.eyes,
    katana: late ? b.katana : a.katana,
  };
}

/** Walk cycle: legs swing on a sine of `phase` (radians), arms counter-swing, tails flutter. */
export function walkPose(phase: number, base: Pose = IDLE): Pose {
  const s = Math.sin(phase);
  return {
    ...base,
    legL: s * 32,
    legR: -s * 32,
    arms: s * 5,
    tails: 25 + Math.sin(phase * 2) * 10,
  };
}

/** Rotates point p by `deg` around c (SVG convention: + = clockwise, y down). */
export function rotate([px, py]: Point, deg: number, [cx, cy]: Point): Point {
  const r = (deg * Math.PI) / 180;
  const dx = px - cx;
  const dy = py - cy;
  return [cx + dx * Math.cos(r) - dy * Math.sin(r), cy + dx * Math.sin(r) + dy * Math.cos(r)];
}

/** Where a foot ends for a leg angle (deg from vertical) and the hip height. */
export function foot(deg: number, hipY: number): Point {
  const r = (deg * Math.PI) / 180;
  return [60 + Math.sin(r) * LEG, hipY + Math.cos(r) * LEG];
}

/**
 * How far to move the figure down (+) or up (−) so its lowest point rests on the floor.
 * The outermost points (arm ends, head edges, feet) are rotated like the body, so this works
 * standing as well as lying down.
 */
export function restOnFloor(p: Pose): number {
  const c = p.crouch;
  const hipY = HIP_Y + c;
  const shoulder: Point = [SHOULDER[0], SHOULDER[1] + c];
  const armEnds = (
    [
      [12, 94 + c],
      [108, 94 + c],
    ] as Point[]
  ).map((pt) => rotate(pt, p.arms, shoulder));
  const headEdge: Point[] = [
    [60, 24 + c],
    [60, 84 + c],
    [20, 54 + c],
    [100, 54 + c],
  ];
  const pts = [...armEnds, ...headEdge, foot(p.legL, hipY), foot(p.legR, hipY)].map((pt) =>
    rotate(pt, p.lean, [60, FLOOR]),
  );
  const lowest = Math.max(...pts.map(([, y]) => y));
  // Standing, the feet's round caps already overlap the floor line; lying, the body sits on it.
  return FLOOR - HALF_STROKE - lowest + (Math.abs(p.lean) < 45 ? HALF_STROKE : 0);
}

const n = (v: number) => Math.round(v * 100) / 100;

/** SVG attributes for every moving part of the rig, ready to set on the elements. */
export interface RigFrame {
  root: string;
  head: string;
  tails: string;
  arms: string;
  legL: string;
  legR: string;
}

export function rigFrame(p: Pose): RigFrame {
  const hipY = HIP_Y + p.crouch;
  const [lx, ly] = foot(p.legL, hipY);
  const [rx, ry] = foot(p.legR, hipY);
  return {
    root: `translate(0 ${n(restOnFloor(p))}) rotate(${n(p.lean)} 60 ${FLOOR})`,
    head: `translate(0 ${n(p.crouch)}) rotate(${n(p.headTilt)} 60 80)`,
    tails: `rotate(${n(p.tails)} 98 48)`,
    arms: `translate(0 ${n(p.crouch)}) rotate(${n(p.arms)} 60 94)`,
    legL: `M58 ${n(hipY)} L${n(lx)} ${n(ly)}`,
    legR: `M62 ${n(hipY)} L${n(rx)} ${n(ry)}`,
  };
}
