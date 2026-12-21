/**
 * How far an element has travelled through the screen, 0–1. It starts when the element's top
 * reaches the `from` line and ends when its bottom reaches the `to` line (shares of the height).
 */
export function scrollProgress(
  box: { top: number; height: number },
  screen: number,
  from: number,
  to: number,
): number {
  const way = (from - to) * screen + box.height;
  if (way <= 0) return box.top <= from * screen ? 1 : 0;
  return Math.min(1, Math.max(0, (from * screen - box.top) / way));
}

/** Calls `draw` with the progress of `el` on scroll and resize, at most once a frame. */
export function followScroll(
  el: Element,
  from: number,
  to: number,
  draw: (progress: number) => void,
): () => void {
  let frame = 0;
  const update = () => {
    frame = 0;
    draw(scrollProgress(el.getBoundingClientRect(), innerHeight, from, to));
  };
  const ask = () => {
    frame ||= requestAnimationFrame(update);
  };
  ask();
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", ask);
    window.removeEventListener("resize", ask);
  };
}
