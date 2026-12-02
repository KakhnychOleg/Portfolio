// Geometry of the laptop's keyboard base, drawn in perspective as an SVG.
// The deck is a trapezoid: the back edge (y = 0) is inset by BACK on both sides, the front edge
// (y = DEPTH) spans the full width. A point at relative position u (0..1) across the deck and depth y
// maps to x by linear interpolation between those two edges, so keys shrink towards the back.

export const BASE = { width: 1000, height: 136, back: 70, depth: 112 } as const;

const KEYBOARD = { u0: 0.135, u1: 0.865, y0: 9, y1: 74 } as const;
const ROW_GAP = 0.1; // gap between rows, in key-height units
const KEY_GAP = 0.0022; // gap between keys, in deck-width units
const KEY_INSET = 0.35; // vertical inset of each key inside its row, in SVG units

/** Key widths per row in key units; `h` is the row's height relative to a normal row. */
export const ROWS: { h: number; keys: number[] }[] = [
  { h: 0.55, keys: Array(14).fill(1) },
  { h: 1, keys: [...Array(13).fill(1), 1.5] },
  { h: 1, keys: [1.5, ...Array(13).fill(1)] },
  { h: 1, keys: [1.8, ...Array(11).fill(1), 1.7] },
  { h: 1, keys: [2.3, ...Array(10).fill(1), 2.2] },
  { h: 1, keys: [1, 1, 1, 1.3, 5.4, 1.3, 1, 1, 1, 1] },
];

/** x of relative position u at depth y. */
export function xAt(u: number, y: number): number {
  const inset = BASE.back * (1 - y / BASE.depth);
  return inset + u * (BASE.width - 2 * inset);
}

const r = (n: number) => Math.round(n * 100) / 100;

/** SVG `points` of the quad between u0..u1 and y0..y1, following the perspective. */
export function quad(u0: number, u1: number, y0: number, y1: number): string {
  return [
    [xAt(u0, y0), y0],
    [xAt(u1, y0), y0],
    [xAt(u1, y1), y1],
    [xAt(u0, y1), y1],
  ]
    .map(([x, y]) => `${r(x)},${r(y)}`)
    .join(" ");
}

/** Every key as a polygon `points` string, row by row. */
export function keyPolygons(rows = ROWS): string[] {
  const unitsH = rows.reduce((n, row) => n + row.h, 0) + ROW_GAP * (rows.length - 1);
  const span = KEYBOARD.y1 - KEYBOARD.y0;
  const keys: string[] = [];
  let y = KEYBOARD.y0;
  for (const row of rows) {
    const h = (row.h / unitsH) * span;
    const total = row.keys.reduce((a, b) => a + b, 0);
    let u = KEYBOARD.u0;
    for (const k of row.keys) {
      const w = (k / total) * (KEYBOARD.u1 - KEYBOARD.u0);
      keys.push(quad(u + KEY_GAP, u + w - KEY_GAP, y + KEY_INSET, y + h - KEY_INSET));
      u += w;
    }
    y += h + (ROW_GAP / unitsH) * span;
  }
  return keys;
}

export const deckPoints = `${BASE.back},0 ${BASE.width - BASE.back},0 ${BASE.width},${BASE.depth} 0,${BASE.depth}`;
export const trackpadPoints = quad(0.355, 0.645, 79, 106);
