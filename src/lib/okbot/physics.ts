/**
 * Tiny 2D physics for a thrown OK-bot, in document pixels (y grows downwards). Pure functions:
 * a body and a world in, a new body out, so it is easy to test and to step at any frame rate.
 */

export interface Body {
  /** Feet position. */
  x: number;
  y: number;
  /** Velocity, px/s. */
  vx: number;
  vy: number;
  /** Spin angle (deg) and angular velocity (deg/s). */
  angle: number;
  spin: number;
}

/** A horizontal floor he can land on: the top edge of a section. */
export interface Segment {
  x0: number;
  x1: number;
  y: number;
}

export interface World<S extends Segment = Segment> {
  /** px/s². */
  gravity: number;
  /** Air drag: the share of speed lost per second is about this (exponential decay). */
  drag: number;
  /** Share of speed kept after a bounce. */
  restitution: number;
  /** Angular velocity decay per second (exponential). */
  spinDamping: number;
  /** Walls: viewport sides; ceiling and floor: document top and bottom. */
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** Horizontal speed above which he flies through a side wall instead of bouncing. */
  escapeSpeed: number;
  segments: readonly S[];
}

export interface StepResult<S extends Segment = Segment> {
  body: Body;
  /** The floor he landed on during this step, if any: one of the world's segments, or the
   * document floor (a new segment) after he settles there. */
  landed: S | Segment | null;
}

/** Longest step simulated at once: a background tab or a slow frame never teleports him. */
export const MAX_DT = 1 / 30;

export const clampDt = (dt: number) => Math.min(MAX_DT, Math.max(0, dt));

/** Below this vertical speed a bounce on the document floor counts as landing. */
const SETTLE_SPEED = 90;

export function step<S extends Segment>(body: Body, dt: number, world: World<S>): StepResult<S> {
  const t = clampDt(dt);
  const damp = Math.exp(-world.drag * t);
  let vx = body.vx * damp;
  let vy = (body.vy + world.gravity * t) * damp;
  let x = body.x + vx * t;
  let y = body.y + vy * t;
  const spin = body.spin * Math.exp(-world.spinDamping * t);
  const angle = body.angle + spin * t;

  // Landing: the feet crossed a segment's height from above, inside its horizontal range.
  if (vy > 0) {
    let best: S | null = null;
    for (const s of world.segments) {
      const crossed = body.y <= s.y && y >= s.y;
      if (crossed && x >= s.x0 && x <= s.x1 && (!best || s.y < best.y)) best = s;
    }
    if (best) return { body: { x, y: best.y, vx, vy: 0, angle, spin }, landed: best };
  }

  // Side walls bounce unless he is thrown hard enough to fly out of the page.
  if (x < world.left && vx < 0 && -vx < world.escapeSpeed) {
    x = world.left;
    vx = -vx * world.restitution;
  } else if (x > world.right && vx > 0 && vx < world.escapeSpeed) {
    x = world.right;
    vx = -vx * world.restitution;
  }
  if (y < world.top && vy < 0) {
    y = world.top;
    vy = -vy * world.restitution;
  }
  if (y > world.bottom && vy > 0) {
    y = world.bottom;
    vy = -vy * world.restitution;
    if (Math.abs(vy) < SETTLE_SPEED) {
      const floor = { x0: world.left, x1: world.right, y: world.bottom };
      return { body: { x, y, vx, vy: 0, angle, spin }, landed: floor };
    }
  }
  return { body: { x, y, vx, vy, angle, spin }, landed: null };
}

/** True when the body has left the page sideways, beyond `margin` px. */
export function isOffPage(body: Body, world: World, margin = 120): boolean {
  return body.x < world.left - margin || body.x > world.right + margin;
}

export interface Sample {
  x: number;
  y: number;
  /** Timestamp, ms. */
  t: number;
}

/**
 * Release velocity (px/s) from pointer samples: the displacement over the last `window` ms.
 * Averaging a short window ignores the jitter of a single event and a pause before release
 * (if the pointer stopped, the newest samples are all in one place and the throw is weak).
 */
export function throwVelocity(
  samples: readonly Sample[],
  now: number,
  window = 90,
): { vx: number; vy: number } {
  const recent = samples.filter((s) => now - s.t <= window);
  if (recent.length < 2) return { vx: 0, vy: 0 };
  const first = recent[0];
  const last = recent[recent.length - 1];
  const dt = (last.t - first.t) / 1000;
  if (dt <= 0) return { vx: 0, vy: 0 };
  return { vx: (last.x - first.x) / dt, vy: (last.y - first.y) / dt };
}
