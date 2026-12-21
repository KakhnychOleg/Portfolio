/** Shared motion settings. CSS mirrors these values in tokens.css. */

export const motion = {
  duration: {
    fast: 180,
    base: 450,
    reveal: 800,
    count: 1100,
  },
  /** Editorial ease used for reveals and hover settle. */
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  stagger: 70,
  threshold: 0.4,
} as const;
