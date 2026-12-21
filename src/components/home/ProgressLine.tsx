"use client";

import { useEffect, useRef } from "react";
import { followScroll } from "@/lib/scroll-progress";

/** The line beside the steps; it fills as the reader moves down. Decorative. */
export function ProgressLine({ className }: { className?: string }) {
  const track = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      followScroll(track.current!, 0.6, 0.6, (p) => {
        if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      }),
    [],
  );

  return (
    <span ref={track} className={className} aria-hidden="true">
      <span ref={fill} className="block h-full origin-top bg-brand" />
    </span>
  );
}
