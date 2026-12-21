import { fitWall } from "@/lib/wall";
import { DISTANCE, FOV, type FromWorker, type Place, type ToWorker } from "./wall-protocol";

export interface Wall {
  turn(by: 1 | -1): void;
  setPlaying(on: boolean): void;
  dispose(): void;
}

interface Options {
  stage: HTMLElement;
  /** The headline and the control bar: the wall takes the room they leave. */
  copy: HTMLElement;
  bar: HTMLElement;
  /** Text above the wall (phones) instead of beside it. */
  stacked: boolean;
  images: string[];
  onProject(index: number): void;
  onReady(): void;
  /** The scene cannot start or go on. */
  onLost(): void;
}

/** Through an <img>, so the browser picks the format and reuses the screenshot it already has. */
async function loadBitmap(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return createImageBitmap(image);
}

function measure({ stage, copy, bar, stacked }: Options): Place {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  /** Tiles per CSS pixel at the wall. */
  const unit = (2 * DISTANCE * Math.tan((FOV * Math.PI) / 360)) / height;
  const toX = (px: number) => (px - width / 2) * unit;
  const toY = (px: number) => (height / 2 - px) * unit;
  if (stacked) {
    const y = copy.offsetTop + copy.offsetHeight + 12;
    const fit = fitWall({ x: 0, y, width, height: bar.offsetTop - 8 - y }, 1.08);
    return {
      width,
      height,
      x: toX(fit.x),
      y: toY(fit.y),
      scale: fit.tile * unit,
      turn: -0.22,
      lean: -0.06,
    };
  }
  const x = copy.offsetLeft + copy.offsetWidth;
  const side = { x, y: 0, width: width - x, height: height * 0.94 };
  const fit = fitWall({ ...side, x: x - side.width * 0.02 }, 1);
  return {
    width,
    height,
    x: toX(fit.x),
    y: 0.4,
    scale: fit.tile * unit,
    turn: -0.42,
    lean: 0.06,
  };
}

/** The page's side of the wall: measures, listens and passes it on; wall-worker.ts draws. */
export async function createWall(options: Options): Promise<Wall> {
  const { stage, copy, stacked, images } = options;
  const first = await loadBitmap(images[0]);
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const offscreen = canvas.transferControlToOffscreen();
  const worker = new Worker(new URL("./wall-worker.ts", import.meta.url), { type: "module" });
  const send = (message: ToWorker, transfer: Transferable[] = []) =>
    worker.postMessage(message, transfer);

  const asked = new Set([0]);
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if (data.type === "ready") options.onReady();
    else if (data.type === "lost") options.onLost();
    else if (data.type === "project") options.onProject(data.index);
    else if (!asked.has(data.index)) {
      const { index } = data;
      asked.add(index);
      loadBitmap(images[index]).then(
        (bitmap) => send({ type: "picture", index, bitmap }, [bitmap]),
        // Offline for a moment: the next request tries again.
        () => asked.delete(index),
      );
    }
  };
  worker.onerror = () => options.onLost();

  stage.prepend(canvas);
  send(
    {
      type: "start",
      canvas: offscreen,
      pixelRatio: Math.min(devicePixelRatio, stacked ? 1.75 : 2),
      stacked,
      place: measure(options),
      first,
      pictures: images.length,
    },
    [offscreen, first],
  );

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const box = stage.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 2 - 1;
    const y = 1 - ((e.clientY - box.top) / box.height) * 2;
    send({ type: "pointer", at: { x, y } });
  };
  const onLeave = () => send({ type: "pointer", at: null });
  stage.addEventListener("pointermove", onPointer);
  stage.addEventListener("pointerleave", onLeave);

  const resize = new ResizeObserver(() => {
    if (stage.clientWidth && stage.clientHeight) send({ type: "place", place: measure(options) });
  });
  for (const el of [stage, copy]) resize.observe(el);
  const watch = new IntersectionObserver(([entry]) =>
    send({ type: "visible", on: entry.isIntersecting }),
  );
  watch.observe(stage);

  return {
    turn: (by) => send({ type: "turn", by }),
    setPlaying: (on) => send({ type: "playing", on }),
    dispose() {
      resize.disconnect();
      watch.disconnect();
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onLeave);
      // Frees the graphics memory with it.
      worker.terminate();
      canvas.remove();
    },
  };
}
