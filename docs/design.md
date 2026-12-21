# Portfolio design notes

A selling site for business owners. One screen, one thought: Apple's pacing in strict colours.

## Tokens

- Ink `#0e0e0f`, white, paper `#f3f3f1`, muted `#5f5f66`. Red `#e2231a` marks actions and one accent card.
- Orange is only the warm end of the red, in the `glow-*` gradients (`tailwind.css`). One tile in the mosaic is navy (`glow-navy`). No other section colours:
  the colour comes from the screenshots.
- `glow-ink`, `glow-brand` and `glow-ember` put the light in a corner without small text, to keep the contrast.
- Type: Manrope everywhere, 800 with tight tracking for headings. JetBrains Mono only in code samples.
- Source of truth: `src/app/tokens.css`; Tailwind maps to it in `src/app/tailwind.css`.

## Styling

- Home, contact and footer: Tailwind CSS utilities. Inner pages: `src/app/globals.css`.
- Tailwind runs without preflight, and its utilities are not layered (see the comment in `tailwind.css`).
- Libraries: Three.js (the wall on the first screen), Embla (cards), Lucide (icons), and the shadcn/ui
  pattern for buttons (`cva` + `cn`).

## Home, in order

Hero with the wall of projects (one screen, fading into white) → reasons → projects → recommendations → offers →
process → person → questions → contact → footer.

- The primary action is always the form at `#contact`. An offer button preselects the answer in it.
- Offers start from the visitor's situation, not from a service name.
- Recommendations are one-sentence excerpts of real LinkedIn texts; a test checks the wording.
- The wall shows two design concepts (captioned as concepts) and two sites Oleh built. Projects are a mosaic of posters. The four of them return in the mosaic; no other project appears twice on the page.
- Recommendation cards show initials; add `photo` in `sections.ts` once the person agrees.

## Motion

One big scene, the rest quiet. 576 tiles assemble into a client's site, and turn over to the next one. `WallScene.tsx` decides, `wall-engine.ts` draws, `lib/wall.ts` is the
tested logic.

The page is complete without it: text and a screenshot. That plain version stays with
`prefers-reduced-motion`, without a graphics card, on a phone held sideways, on a direct link such as
`/#contact`, and when the 3D code fails to load. Three.js is fetched after the page has loaded.

## Language

First visit: Ukrainian when it is the browser's first language, English otherwise (Russian included).
A choice in the switcher is remembered in the `lang` cookie and wins. See `src/i18n/detect.ts`.

## Quality bar

WCAG AA, keyboard focus, Lighthouse 95+. Facts only: no invented metrics, clients or prices.
