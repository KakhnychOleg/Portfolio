"use client";

import { useEffect, useRef } from "react";
import {
  advanceMorph,
  beginMorph,
  createSwarm,
  fitTargets,
  mulberry32,
  rasterize,
  settle,
  STAGES,
  stepPointer,
  sweepDelay,
  type Swarm,
  type Targets,
} from "@/lib/dots";
import "./dot-morph.css";

const INK = "#0e0e0f";
const RED = "#e2231a";

/** Milliseconds. */
const ENTRANCE = 1500;
const ENTRANCE_SPREAD = 700;
const MORPH = 1200;
const SWEEP = 500;
const HOLD = 2600;

export interface DotMorphProps {
  /** Stage names shown in the caption, in order: wireframe, code, growth chart. */
  labels?: { stages: readonly [string, string, string] };
}

const DEFAULT_STAGES = ["Design", "Build", "Launch"] as const;

/**
 * Dots that morph through three stages of a project (a wireframe, a code glyph, a growth chart),
 * fly in on first paint and lean away from the pointer. Decorative: the parent hides it from
 * assistive technology. The loop only runs while dots move; holds sleep on a timer.
 */
export function DotMorph({ labels }: DotMorphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const stages = labels?.stages ?? DEFAULT_STAGES;

  useEffect(() => {
    const canvas = canvasRef.current;
    const caption = captionRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !caption || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Coarser grid on small screens: fewer dots, same shapes.
    const grid = window.matchMedia("(max-width: 1000px)").matches ? 56 : 72;

    let targets: Targets[] = [];
    let sw: Swarm | null = null;
    let width = 0;
    let height = 0;
    let ox = 0;
    let oy = 0;
    let cell = 1;
    let mx = -1e4;
    let my = -1e4;
    let stage = 0;
    let morphing = false;
    let morphStart = 0;
    let duration = MORPH;
    let pending = false;
    let visible = true;
    let frame = 0;
    let timer = 0;
    let idle = 0;
    let idleTimer = 0;
    let cancelled = false;

    /** Sizes the backing store; shapes live in a square that leaves room for the caption. */
    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = canvas.width = w;
        height = canvas.height = h;
      }
      const side = Math.min(width * 0.9, height * 0.84);
      ox = (width - side) / 2;
      oy = height * 0.03 + (height * 0.84 - side) / 2;
      cell = side / grid;
    };

    // Two paths (ink and red), two fills per frame.
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!sw) return;
      for (const [red, color] of [
        [0, INK],
        [1, RED],
      ] as const) {
        ctx.beginPath();
        for (let i = 0; i < sw.n; i++) {
          if (sw.red[i] !== red) continue;
          const r = sw.size[i] * sw.s[i] * cell;
          if (r < 0.3) continue;
          const x = ox + (sw.x[i] + sw.px[i]) * cell;
          const y = oy + (sw.y[i] + sw.py[i]) * cell;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const running = () => visible && !document.hidden;

    const loop = (now: number) => {
      frame = 0;
      if (!sw) return;
      let busy = false;
      if (morphing) {
        if (advanceMorph(sw, now - morphStart, duration)) {
          morphing = false;
          schedule();
        } else busy = true;
      }
      const moved = stepPointer(sw, mx, my, grid * 0.2, grid * 0.05);
      draw();
      if ((busy || moved > 0.005) && running()) frame = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!frame && !reduce && running()) frame = requestAnimationFrame(loop);
    };

    const showStage = (k: number) => {
      caption.dataset.stage = String(k);
    };

    const startMorph = (k: number) => {
      if (!sw) return;
      const to = targets[k];
      stage = k;
      showStage(k);
      beginMorph(sw, to, (i) => sweepDelay(to.x[i], grid, SWEEP));
      duration = MORPH;
      morphing = true;
      morphStart = performance.now();
      kick();
    };

    function schedule() {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        if (running()) startMorph((stage + 1) % targets.length);
        else pending = true;
      }, HOLD);
    }

    const resume = () => {
      if (!running()) return;
      if (pending) {
        pending = false;
        startMorph((stage + 1) % targets.length);
      } else if (morphing) kick();
    };

    const build = () => {
      if (cancelled) return;
      const cells = STAGES.map((s) => rasterize(s, grid));
      const n = Math.max(...cells.map((c) => c.length));
      targets = cells.map((c) => fitTargets(c, n));
      sw = createSwarm(n, grid);
      layout();
      caption.dataset.ready = "";
      showStage(0);
      if (reduce) {
        settle(sw, targets[0]);
        draw();
        return;
      }
      const rand = mulberry32(11);
      beginMorph(sw, targets[0], () => rand() * ENTRANCE_SPREAD);
      duration = ENTRANCE;
      morphing = true;
      morphStart = performance.now();
      kick();
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) {
        if (mx === -1e4) return;
        mx = my = -1e4; // let the dots settle back
      } else {
        const k = width / rect.width;
        mx = ((e.clientX - rect.left) * k - ox) / cell;
        my = ((e.clientY - rect.top) * k - oy) / cell;
      }
      kick();
    };

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        layout();
        draw();
      });
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    io.observe(canvas);

    // Wait for fonts and an idle moment, so the entrance never competes with the first paint.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      // Safari has no requestIdleCallback.
      const ric = (window as Partial<Window>).requestIdleCallback;
      if (ric) idle = window.requestIdleCallback(build, { timeout: 800 });
      else idleTimer = window.setTimeout(build, 120);
    });

    if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", resume);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(idleTimer);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);

  return (
    <div className="dm">
      <canvas ref={canvasRef} className="dm-canvas" />
      <div ref={captionRef} className="dm-caption" data-stage="0" aria-hidden="true">
        <span className="dm-ticks">
          <i />
          <i />
          <i />
        </span>
        <span className="dm-labels">
          {stages.map((name, i) => (
            <span key={i} className="dm-label">
              {String(i + 1).padStart(2, "0")} <b>{name}</b>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
