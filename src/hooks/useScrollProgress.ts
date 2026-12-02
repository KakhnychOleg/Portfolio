"use client";

import { type RefObject, useEffect, useState } from "react";

/**
 * Progress (0..1) of scrolling through a tall element: 0 when its top reaches the viewport top,
 * 1 when its bottom reaches the viewport bottom.
 */
export function progressOf(rect: { top: number; height: number }, viewport: number): number {
  const range = rect.height - viewport;
  if (range <= 0) return rect.top <= 0 ? 1 : 0;
  return Math.min(1, Math.max(0, -rect.top / range));
}

/**
 * Calls `onProgress` with the element's scroll progress. One passive scroll listener and at most one
 * requestAnimationFrame per frame. Returns nothing: callers write to the DOM/CSS variables directly so
 * scrolling never re-renders React.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (p: number) => void,
  enabled = true,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      onProgress(progressOf(el.getBoundingClientRect(), window.innerHeight));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, onProgress, enabled]);
}

/** True while `query` matches; false on the server and during the first render. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setMatches(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [query]);
  return matches;
}
