// WCAG 2.x contrast check for every text/background pair the design uses.
// Exits with code 1 if a pair falls below AA (4.5:1 for normal text, 3:1 for large text).
// Usage: npm run contrast

const WHITE = "#ffffff";
const PAPER = "#f3f3f1";
const INK = "#0e0e0f";
const INK_2 = "#1a1a1c";

/** [label, foreground, background, large text?] — rgba foregrounds are blended over the background. */
const PAIRS = [
  ["Body text on white", INK, WHITE],
  ["Muted text on white", "#5f5f66", WHITE],
  ["Muted text on paper (chips, FAQ)", "#5f5f66", PAPER],
  ["Accent headline on white (large)", "#e2231a", WHITE, true],
  ["Accent-ink link hover / live LCP on white", "#c41d15", WHITE],
  ["White on accent button", WHITE, "#e2231a"],
  ["White on accent hover", WHITE, "#c41d15"],
  ["White on ink", WHITE, INK],
  ["Muted on ink (62% white)", "rgba(255,255,255,0.62)", INK],
  ["Muted on ink-2 (form labels, cards)", "rgba(255,255,255,0.62)", INK_2],
  ["Marquee names on ink (55% white, large)", "rgba(255,255,255,0.55)", INK, true],
  ["Accent text on ink", "#ff4a3d", INK],
  ["Accent text on ink-2", "#ff4a3d", INK_2],
  ["Icon ring: accent on white (non-text, 3:1)", "#e2231a", WHITE, true],
  ["Icon ring: accent-on-dark on ink (non-text, 3:1)", "#ff4a3d", INK, true],
  ["Icon glyph: white on accent (hover)", WHITE, "#e2231a", true],
  ["Founder caption muted on frosted white", "#5f5f66", "rgba(255,255,255,0.82)"],
  ["Accent-ink on paper (form errors)", "#c41d15", PAPER],
  ["Success on white (form sent, plan ticks)", "#0d7a46", WHITE],
  ["Success on paper", "#0d7a46", PAPER],
  ["Secondary text on ink (70% white)", "rgba(255,255,255,0.7)", INK],
  ["Unread words in the About text (50% white)", "rgba(255,255,255,0.5)", INK],
  ["Tile: Sauna Zeder", WHITE, "#5c2a0d"],
  ["Tile: NovaSnap", INK, "#e4fc0c"],
  ["Tile: SoloDesk", INK, "#dff3e6"],
  ["Tile: Allis Trade", WHITE, "#133b52"],
  ["Tile: Polding Group", WHITE, "#0a6b12"],
  ["Panel muted on panel", "rgba(255,255,255,0.62)", "#0e0e0f"],
  ["Panel accent on panel", "#ff4a3d", "#0e0e0f"],
];

function parse(color, under = [255, 255, 255]) {
  if (color.startsWith("#")) {
    const n = parseInt(color.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
  return [r, g, b].map((c, i) => c * a + under[i] * (1 - a));
}

function luminance([r, g, b]) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(fg, bg) {
  // A translucent background is assumed to sit on the darkest photo tone we use (#d9dbe0 placeholder).
  const bgRgb = parse(bg, [217, 219, 224]);
  const fgRgb = parse(fg, bgRgb);
  const [a, b] = [luminance(fgRgb), luminance(bgRgb)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

let failed = 0;
for (const [label, fg, bg, large] of PAIRS) {
  const ratio = contrast(fg, bg);
  const min = large ? 3 : 4.5;
  const ok = ratio >= min;
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${ratio.toFixed(2).padStart(5)}:1  (min ${min})  ${label}`);
}
if (failed) {
  console.error(`\n${failed} pair(s) below WCAG AA`);
  process.exit(1);
}
