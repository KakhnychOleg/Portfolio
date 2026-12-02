export const PAGE_FIRST = 12;
export const PAGE_STEP = 6;

export interface Page<T> {
  items: T[];
  /** Items not shown yet. */
  rest: number;
  /** How many the next "show more" click adds (0 when everything is visible). */
  next: number;
}

/** "Show 12, then 6 more per click." `shown` is the requested count, clamped to the list. */
export function paginate<T>(list: readonly T[], shown: number, step = PAGE_STEP): Page<T> {
  const count = Math.max(0, Math.min(shown, list.length));
  const rest = list.length - count;
  return { items: list.slice(0, count), rest, next: Math.min(step, rest) };
}

/** `template` uses {n} for the next batch and {rest} for what is left. */
export function moreLabel(page: Page<unknown>, template = "Show {n} more ({rest} left)"): string {
  return template.replace("{n}", String(page.next)).replace("{rest}", String(page.rest));
}
