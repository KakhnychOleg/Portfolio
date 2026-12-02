export interface Dot {
  x: number;
  y: number;
  ox: number;
  oy: number;
  size: number;
  red: boolean;
}

/** Small deterministic PRNG, so the monogram looks the same after every rebuild (no flicker on resize). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Samples an RGBA bitmap on a grid and returns a dot for every opaque cell.
 * `width` must be an integer: the pixel index (y * width + x) * 4 is only valid for whole pixels.
 */
export function sampleDots(
  alpha: ArrayLike<number>,
  width: number,
  height: number,
  seed = 7,
): Dot[] {
  if (!Number.isInteger(width) || !Number.isInteger(height)) {
    throw new Error("sampleDots needs integer canvas sizes");
  }
  const step = Math.max(4, Math.round(width / 120));
  const rand = mulberry32(seed);
  const dots: Dot[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (alpha[(y * width + x) * 4 + 3] > 128) {
        dots.push({
          x,
          y,
          ox: x,
          oy: y,
          size: step * (0.3 + rand() * 0.16),
          red: x > width * 0.76,
        });
      }
    }
  }
  return dots;
}

/**
 * Moves each dot one easing step towards its home, pushed away from the pointer (mx, my).
 * Returns the largest distance any dot moved, so the caller can stop animating once all are at rest.
 */
export function stepDots(dots: Dot[], mx: number, my: number, width: number): number {
  const radius = width * 0.22;
  const strength = width * 0.05;
  let moved = 0;
  for (const p of dots) {
    const dx = p.ox - mx;
    const dy = p.oy - my;
    const d = Math.hypot(dx, dy) || 1;
    const push = Math.max(0, 1 - d / radius) * strength;
    const vx = (p.ox + (dx / d) * push - p.x) * 0.12;
    const vy = (p.oy + (dy / d) * push - p.y) * 0.12;
    p.x += vx;
    p.y += vy;
    moved = Math.max(moved, Math.abs(vx), Math.abs(vy));
  }
  return moved;
}

/* ------------------------------------------------------------------------------------------------
 * Morphing swarm for the hero: shapes are described as primitives in a unit square, rasterised
 * onto a coarse grid (one dot per cell), and a fixed set of dots travels between the shapes.
 * Everything below works in grid units; the component maps them to canvas pixels when drawing,
 * so a resize never needs a new sample.
 * ---------------------------------------------------------------------------------------------- */

export type Pt = readonly [x: number, y: number];

export type Prim =
  /** Axis-aligned box. Outlined unless `fill`; a zero-height box is a one-cell line. */
  | { kind: "box"; x0: number; y0: number; x1: number; y1: number; fill?: boolean; red?: boolean }
  /** Thick polyline with round joins. */
  | { kind: "path"; pts: readonly Pt[]; width: number; red?: boolean }
  | { kind: "tri"; pts: readonly [Pt, Pt, Pt]; red?: boolean }
  | { kind: "disc"; x: number; y: number; r: number; red?: boolean };

/** A sampled cell centre in grid units. */
export interface Cell {
  x: number;
  y: number;
  red: boolean;
}

function segmentDistance(px: number, py: number, a: Pt, b: Pt): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / len2)) : 0;
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}

function inTriangle(px: number, py: number, [a, b, c]: readonly [Pt, Pt, Pt]): boolean {
  const side = (p: Pt, q: Pt) => (px - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (py - q[1]);
  const d1 = side(a, b);
  const d2 = side(b, c);
  const d3 = side(c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}

function covers(p: Prim, i: number, j: number, u: number, v: number, grid: number): boolean {
  switch (p.kind) {
    case "box": {
      const i0 = Math.round(p.x0 * grid);
      const j0 = Math.round(p.y0 * grid);
      const i1 = Math.max(i0, Math.round(p.x1 * grid) - 1);
      const j1 = Math.max(j0, Math.round(p.y1 * grid) - 1);
      if (i < i0 || i > i1 || j < j0 || j > j1) return false;
      return p.fill === true || i === i0 || i === i1 || j === j0 || j === j1;
    }
    case "path":
      for (let k = 1; k < p.pts.length; k++) {
        if (segmentDistance(u, v, p.pts[k - 1], p.pts[k]) <= p.width / 2) return true;
      }
      return false;
    case "tri":
      return inTriangle(u, v, p.pts);
    case "disc":
      return Math.hypot(u - p.x, v - p.y) <= p.r;
  }
}

/**
 * Rasterises primitives (unit-square coordinates) onto a `grid` × `grid` lattice. Later primitives
 * paint over earlier ones, so a red accent drawn last wins. Cells come out sorted by x, then y.
 */
export function rasterize(prims: readonly Prim[], grid: number): Cell[] {
  const cells: Cell[] = [];
  for (let i = 0; i < grid; i++) {
    for (let j = 0; j < grid; j++) {
      const u = (i + 0.5) / grid;
      const v = (j + 0.5) / grid;
      let hit = false;
      let red = false;
      for (const p of prims) {
        if (covers(p, i, j, u, v, grid)) {
          hit = true;
          red = p.red === true;
        }
      }
      if (hit) cells.push({ x: i + 0.5, y: j + 0.5, red });
    }
  }
  return cells;
}

const line = (x0: number, x1: number, y: number, red?: boolean): Prim => ({
  kind: "box",
  x0,
  x1,
  y0: y,
  y1: y,
  fill: true,
  red,
});
const block = (x0: number, y0: number, x1: number, y1: number, red?: boolean): Prim => ({
  kind: "box",
  x0,
  y0,
  x1,
  y1,
  fill: true,
  red,
});
const frame = (x0: number, y0: number, x1: number, y1: number): Prim => ({
  kind: "box",
  x0,
  y0,
  x1,
  y1,
});

/** 01 Design: a page wireframe. Red marks the calls to action. */
const DESIGN: Prim[] = [
  frame(0.02, 0.04, 0.98, 0.96),
  line(0.02, 0.98, 0.17),
  block(0.07, 0.1, 0.07, 0.1),
  block(0.11, 0.1, 0.11, 0.1),
  block(0.15, 0.1, 0.15, 0.1),
  line(0.4, 0.5, 0.105),
  line(0.54, 0.64, 0.105),
  block(0.74, 0.075, 0.92, 0.135, true),
  block(0.08, 0.25, 0.58, 0.31),
  block(0.08, 0.35, 0.46, 0.41),
  line(0.08, 0.54, 0.48),
  line(0.08, 0.44, 0.53),
  block(0.08, 0.6, 0.3, 0.67, true),
  frame(0.64, 0.25, 0.92, 0.67),
  { kind: "disc", x: 0.74, y: 0.37, r: 0.04 },
  {
    kind: "path",
    pts: [
      [0.66, 0.64],
      [0.76, 0.52],
      [0.82, 0.58],
      [0.9, 0.48],
    ],
    width: 0.02,
  },
  frame(0.08, 0.75, 0.34, 0.9),
  frame(0.37, 0.75, 0.63, 0.9),
  frame(0.66, 0.75, 0.92, 0.9),
  line(0.12, 0.26, 0.8),
  line(0.41, 0.55, 0.8),
  line(0.7, 0.84, 0.8),
];

/** 02 Build: the code glyph, with a red slash. */
const BUILD: Prim[] = [
  {
    kind: "path",
    pts: [
      [0.32, 0.2],
      [0.06, 0.5],
      [0.32, 0.8],
    ],
    width: 0.085,
  },
  {
    kind: "path",
    pts: [
      [0.68, 0.2],
      [0.94, 0.5],
      [0.68, 0.8],
    ],
    width: 0.085,
  },
  {
    kind: "path",
    pts: [
      [0.6, 0.1],
      [0.4, 0.9],
    ],
    width: 0.085,
    red: true,
  },
];

/** 03 Launch: rising bars with a red growth arrow. */
const LAUNCH: Prim[] = [
  line(0.03, 0.97, 0.93),
  block(0.08, 0.72, 0.2, 0.9),
  block(0.3, 0.58, 0.42, 0.9),
  block(0.52, 0.44, 0.64, 0.9),
  block(0.74, 0.3, 0.86, 0.9),
  {
    kind: "path",
    pts: [
      [0.05, 0.6],
      [0.32, 0.38],
      [0.5, 0.44],
      [0.77, 0.19],
    ],
    width: 0.055,
    red: true,
  },
  {
    kind: "tri",
    pts: [
      [0.93, 0.04],
      [0.74, 0.09],
      [0.87, 0.23],
    ],
    red: true,
  },
];

export const STAGES: readonly (readonly Prim[])[] = [DESIGN, BUILD, LAUNCH];

/** Per-dot destination for one stage. Dots with `scale` 0 are spares that hide inside a neighbour. */
export interface Targets {
  x: Float32Array;
  y: Float32Array;
  scale: Float32Array;
  red: Uint8Array;
}

/**
 * Spreads `n` dots over the cells in order, so dot i lands on the cell of the same rank (by x, then
 * y) in every stage: dots travel short, coherent paths. With fewer cells than dots, the extra dots
 * share a cell at scale 0; with more cells than dots, cells are skipped evenly.
 */
export function fitTargets(cells: readonly Cell[], n: number): Targets {
  if (!cells.length) throw new Error("fitTargets needs at least one cell");
  const t: Targets = {
    x: new Float32Array(n),
    y: new Float32Array(n),
    scale: new Float32Array(n),
    red: new Uint8Array(n),
  };
  let prev = -1;
  for (let i = 0; i < n; i++) {
    const k = Math.floor((i * cells.length) / n);
    const c = cells[k];
    t.x[i] = c.x;
    t.y[i] = c.y;
    t.scale[i] = k === prev ? 0 : 1;
    t.red[i] = c.red ? 1 : 0;
    prev = k;
  }
  return t;
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

export interface Swarm {
  n: number;
  /** Current position (grid units), scale and colour, before the pointer offset. */
  x: Float32Array;
  y: Float32Array;
  s: Float32Array;
  red: Uint8Array;
  /** Morph start and end. */
  fx: Float32Array;
  fy: Float32Array;
  fs: Float32Array;
  fr: Uint8Array;
  to: Targets;
  /** Milliseconds each dot waits before it starts moving. */
  delay: Float32Array;
  /** Longest delay in the current morph. */
  span: number;
  /** Sideways bow of each dot's path, in grid units. */
  arc: Float32Array;
  /** Radius in cell units. */
  size: Float32Array;
  /** Pointer offset, eased separately so it rides on top of the morph. */
  px: Float32Array;
  py: Float32Array;
}

/** A swarm scattered around the grid at scale 0, ready to fly in. Deterministic for a seed. */
export function createSwarm(n: number, grid: number, seed = 7): Swarm {
  const rand = mulberry32(seed);
  const f = () => new Float32Array(n);
  const sw: Swarm = {
    n,
    x: f(),
    y: f(),
    s: f(),
    red: new Uint8Array(n),
    fx: f(),
    fy: f(),
    fs: f(),
    fr: new Uint8Array(n),
    to: { x: f(), y: f(), scale: f(), red: new Uint8Array(n) },
    delay: f(),
    span: 0,
    arc: f(),
    size: f(),
    px: f(),
    py: f(),
  };
  for (let i = 0; i < n; i++) {
    // Polar scatter around the centre, biased outwards, so the entrance reads as a convergence.
    const a = rand() * Math.PI * 2;
    const r = grid * (0.35 + rand() * 0.45);
    sw.x[i] = grid / 2 + Math.cos(a) * r;
    sw.y[i] = grid / 2 + Math.sin(a) * r;
    sw.arc[i] = (rand() - 0.5) * grid * 0.14;
    sw.size[i] = 0.3 + rand() * 0.16;
  }
  return sw;
}

/** Starts a morph from wherever the dots are now towards `to`, with per-dot delays. */
export function beginMorph(sw: Swarm, to: Targets, delays: (i: number) => number): void {
  sw.fx.set(sw.x);
  sw.fy.set(sw.y);
  sw.fs.set(sw.s);
  sw.fr.set(sw.red);
  sw.to = to;
  sw.span = 0;
  for (let i = 0; i < sw.n; i++) {
    const d = delays(i);
    sw.delay[i] = d;
    sw.span = Math.max(sw.span, d);
  }
}

/** Delay that sweeps left to right across the target shape: 0 at the left edge, `spread` at the right. */
export function sweepDelay(x: number, grid: number, spread: number): number {
  return Math.max(0, Math.min(1, x / grid)) * spread;
}

/** Jumps straight to a stage (reduced motion, first paint after a rebuild). */
export function settle(sw: Swarm, to: Targets): void {
  sw.x.set(to.x);
  sw.fx.set(to.x);
  sw.y.set(to.y);
  sw.fy.set(to.y);
  sw.s.set(to.scale);
  sw.fs.set(to.scale);
  sw.red.set(to.red);
  sw.fr.set(to.red);
  sw.to = to;
  sw.delay.fill(0);
  sw.span = 0;
}

/**
 * Positions every dot `elapsed` ms into a morph of `duration` ms per dot. Paths bow sideways a
 * little so the swarm swirls instead of sliding. Returns true once every dot has arrived.
 */
export function advanceMorph(sw: Swarm, elapsed: number, duration: number): boolean {
  const { to } = sw;
  for (let i = 0; i < sw.n; i++) {
    const t = Math.max(0, Math.min(1, (elapsed - sw.delay[i]) / duration));
    const e = easeInOutCubic(t);
    const dx = to.x[i] - sw.fx[i];
    const dy = to.y[i] - sw.fy[i];
    const len = Math.hypot(dx, dy);
    const bow = len > 1 ? (Math.sin(Math.PI * e) * sw.arc[i]) / len : 0;
    sw.x[i] = sw.fx[i] + dx * e - dy * bow;
    sw.y[i] = sw.fy[i] + dy * e + dx * bow;
    sw.s[i] = sw.fs[i] + (to.scale[i] - sw.fs[i]) * e;
    sw.red[i] = e < 0.5 ? sw.fr[i] : to.red[i];
  }
  return elapsed >= sw.span + duration;
}

/**
 * Eases each dot's pointer offset towards a push away from (mx, my), in grid units.
 * Returns the largest change, so the caller can stop the loop once everything is at rest.
 */
export function stepPointer(
  sw: Swarm,
  mx: number,
  my: number,
  radius: number,
  strength: number,
): number {
  let moved = 0;
  for (let i = 0; i < sw.n; i++) {
    const dx = sw.x[i] - mx;
    const dy = sw.y[i] - my;
    const d = Math.hypot(dx, dy) || 1;
    const push = Math.max(0, 1 - d / radius) * strength;
    const vx = ((dx / d) * push - sw.px[i]) * 0.12;
    const vy = ((dy / d) * push - sw.py[i]) * 0.12;
    sw.px[i] += vx;
    sw.py[i] += vy;
    moved = Math.max(moved, Math.abs(vx), Math.abs(vy));
  }
  return moved;
}
