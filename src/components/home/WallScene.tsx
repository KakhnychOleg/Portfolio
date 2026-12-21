"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/en/dictionary";
import type { Wall } from "./wall-engine";

export interface WallProject {
  name: string;
  about: string;
  phone: string;
  desktop: string;
}

const PHONE = "(max-width: 767px), (max-width: 1100px) and (orientation: portrait)";
/** Reduced motion, or a screen too low for text and wall together, such as a phone on its side. */
const CALM = "(prefers-reduced-motion: reduce), (max-height: 519px)";

/** False without WebGL and also when the processor would have to draw instead of a graphics card. */
function hasFastWebGL() {
  if (!("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return false;
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // The flag above misses Chrome's own software renderer, so its name is checked too.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

/** Runs when the page has loaded and the main thread is free. */
function whenIdle(run: () => void) {
  let idle = 0;
  const later = () => {
    if ("requestIdleCallback" in window) idle = requestIdleCallback(run, { timeout: 1500 });
    else idle = setTimeout(run, 200) as unknown as number;
  };
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });
  return () => {
    window.removeEventListener("load", later);
    if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
    else clearTimeout(idle);
  };
}

/**
 * The first screen. The server sends a plain layout: text and a screenshot. Capable devices
 * switch it to data-mode="3d": exactly one screen, with a wall of tiles that turns from project to
 * project. Everything works without the 3D part.
 */
export function WallScene({
  t,
  projects,
  children,
}: {
  t: Dictionary["hero"];
  projects: WallProject[];
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const wall = useRef<Wall | null>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const root = section.current!;
    const calm = window.matchMedia(CALM);
    const phone = window.matchMedia(PHONE);
    let stop = () => {};

    const start = () => {
      stop();
      stop = () => {};
      delete root.dataset.mode;
      // A scene of another height would move what a link like /#contact, or a reload further down, is
      // scrolling to. Those visitors keep the plain page.
      const passed = root.getBoundingClientRect().bottom < 0 || location.hash.length > 1;
      if (calm.matches || passed || !hasFastWebGL()) {
        root.dataset.mode = "static";
        return;
      }
      root.dataset.mode = "3d";

      let gone = false;
      const late = setTimeout(() => (root.dataset.late = ""), 2500);
      const cancel = whenIdle(async () => {
        try {
          const { createWall } = await import("./wall-engine");
          if (gone) return;
          const made = await createWall({
            stage: stage.current!,
            copy: copy.current!,
            bar: bar.current!,
            stacked: phone.matches,
            images: projects.map((p) => (phone.matches ? p.phone : p.desktop)),
            onProject: setIndex,
            onReady: () => {
              clearTimeout(late);
              if (!gone) setReady(true);
            },
            onLost: () => {
              teardown();
              root.dataset.mode = "static";
            },
          });
          if (gone) return made.dispose();
          wall.current = made;
        } catch {
          // A failed download or an exotic driver: the screenshot stays.
          if (!gone) root.dataset.mode = "static";
        }
      });
      const teardown = () => {
        gone = true;
        clearTimeout(late);
        delete root.dataset.late;
        cancel();
        wall.current?.dispose();
        wall.current = null;
        setReady(false);
        setPlaying(true);
        setIndex(0);
      };
      stop = teardown;
    };

    start();
    calm.addEventListener("change", start);
    phone.addEventListener("change", start);
    return () => {
      calm.removeEventListener("change", start);
      phone.removeEventListener("change", start);
      stop();
    };
  }, [projects]);

  const toggle = () => {
    wall.current?.setPlaying(!playing);
    setPlaying(!playing);
  };
  const button =
    "grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-paper p-0 text-ink transition-colors hover:bg-ink hover:text-white";

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      className="wall"
      data-ready={ready || undefined}
    >
      <div ref={stage} className="wall-stage">
        <div ref={copy} className="wall-copy">
          {children}
        </div>

        <picture className="wall-poster">
          <source media={PHONE} srcSet={projects[0].phone} />
          {/* Already optimised by getImageProps; the same file is the first texture of the wall. */}
          <img
            src={projects[0].desktop}
            alt={t.wall.alt}
            width={1600}
            height={900}
            loading="lazy"
            fetchPriority="low"
          />
        </picture>

        <div ref={bar} className="wall-bar">
          <p>
            <b>{projects[index].name}</b>{" "}
            <span className="text-muted">{projects[index].about}</span>
          </p>
          <button
            type="button"
            className={button}
            aria-label={t.wall.prev}
            onClick={() => wall.current?.turn(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={button}
            aria-label={playing ? t.wall.pause : t.wall.play}
            onClick={toggle}
          >
            {playing ? (
              <Pause size={18} aria-hidden="true" />
            ) : (
              <Play size={18} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className={button}
            aria-label={t.wall.next}
            onClick={() => wall.current?.turn(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
