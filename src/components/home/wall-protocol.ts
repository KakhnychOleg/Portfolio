/** What the page and the drawing worker say to each other. */

/** Distance to the camera, in tiles. */
export const DISTANCE = 52;
export const FOV = 28;

/** Size of the canvas and where the wall stands in it, in tiles. */
export interface Place {
  width: number;
  height: number;
  x: number;
  y: number;
  scale: number;
  turn: number;
  lean: number;
}

export interface Start {
  type: "start";
  canvas: OffscreenCanvas;
  pixelRatio: number;
  stacked: boolean;
  place: Place;
  first: ImageBitmap;
  pictures: number;
}

export type ToWorker =
  | Start
  | { type: "place"; place: Place }
  | { type: "pointer"; at: { x: number; y: number } | null }
  | { type: "visible"; on: boolean }
  | { type: "turn"; by: 1 | -1 }
  | { type: "playing"; on: boolean }
  | { type: "picture"; index: number; bitmap: ImageBitmap };

export type FromWorker =
  | { type: "ready" }
  | { type: "lost" }
  | { type: "project"; index: number }
  | { type: "need"; index: number };
