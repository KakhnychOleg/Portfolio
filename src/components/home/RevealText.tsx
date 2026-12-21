"use client";

import { useEffect, useRef } from "react";
import { followScroll } from "@/lib/scroll-progress";

/** Words light up one by one as they are scrolled into reading position. Readable without it. */
export function RevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = [...(ref.current?.querySelectorAll("span") ?? [])];
    return followScroll(ref.current!, 0.85, 0.45, (p) =>
      words.forEach((w, i) => w.classList.toggle("on", i / words.length < p)),
    );
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="text-white/50 transition-colors duration-300 motion-reduce:text-white [&.on]:text-white"
        >
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
