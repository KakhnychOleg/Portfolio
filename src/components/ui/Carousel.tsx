"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useState, useSyncExternalStore } from "react";

/** Swipeable row of cards on Embla, with arrow buttons and arrow keys (the shadcn/ui pattern). */
export function Carousel({
  label,
  prev,
  next,
  children,
}: {
  label: string;
  prev: string;
  next: string;
  children: ReactNode;
}) {
  const [plugins, setPlugins] = useState<ReturnType<typeof WheelGesturesPlugin>[]>([]);
  const [viewport, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" }, plugins);
  // Embla is the source of truth for what can scroll; React only mirrors it.
  const edges = useSyncExternalStore(
    (notify) => {
      api?.on("select", notify).on("reInit", notify);
      return () => void api?.off("select", notify).off("reInit", notify);
    },
    () => `${api?.canScrollPrev() ?? false},${api?.canScrollNext() ?? true}`,
    () => "false,true",
  );
  const [canPrev, canNext] = edges.split(",").map((x) => x === "true");

  // Two fingers sideways on a trackpad move the cards; up and down still scrolls the page.
  // Loaded when a mouse or trackpad comes near: phones never need it.
  const addTrackpad = async () => {
    if (plugins.length) return;
    const { WheelGesturesPlugin } = await import("embla-carousel-wheel-gestures");
    setPlugins((now) => (now.length ? now : [WheelGesturesPlugin({ forceWheelAxis: "x" })]));
  };
  const go = (step: 1 | -1) => {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (step === 1) api?.scrollNext(jump);
    else api?.scrollPrev(jump);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(e.key === "ArrowRight" ? 1 : -1);
  };

  const arrow =
    "grid size-12 cursor-pointer place-items-center rounded-full border-0 bg-paper text-ink transition-colors hover:bg-[#e4e4e0] disabled:cursor-default disabled:opacity-40";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") void addTrackpad().catch(() => {});
      }}
    >
      <div
        ref={viewport}
        className="wrap cursor-grab touch-pan-y overscroll-x-contain active:cursor-grabbing"
      >
        <ul className="-ml-4 flex list-none p-0 lg:-ml-5">{children}</ul>
      </div>
      <div className="wrap mt-7 flex justify-end gap-3">
        <button
          type="button"
          className={arrow}
          aria-label={prev}
          disabled={!canPrev}
          onClick={() => go(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className={arrow}
          aria-label={next}
          disabled={!canNext}
          onClick={() => go(1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
