/** Logic of the project wall on the first screen, kept apart from React and WebGL. */

/** 16:9, the shape of the pictures. */
export const COLS = 32;
export const ROWS = 18;

export interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Scale (px per tile) and centre of a wall that fits an area; bleed > 1 lets it leave the sides. */
export function fitWall(area: Area, bleed: number) {
  // The turned wall is a little taller than its flat size, hence the extra row.
  const tile = Math.min((area.width * bleed) / COLS, area.height / (ROWS + 1.5));
  if (tile <= 0) throw new Error("No room for the wall");
  return { tile, x: area.x + area.width / 2, y: area.y + area.height / 2 };
}
