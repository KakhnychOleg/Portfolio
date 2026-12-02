"use client";

import { useEffect, useState } from "react";

/** This page's Largest Contentful Paint, measured in the visitor's browser. */
export function LiveLcp({ className }: { className?: string }) {
  const [value, setValue] = useState("…");
  useEffect(() => {
    const supported =
      typeof PerformanceObserver !== "undefined" &&
      PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint");
    if (!supported) {
      const id = requestAnimationFrame(() => setValue("n/a"));
      return () => cancelAnimationFrame(id);
    }
    const observer = new PerformanceObserver((list) => {
      const last = list.getEntries().at(-1);
      if (last) setValue(`${(last.startTime / 1000).toFixed(2)} s`);
    });
    observer.observe({ type: "largest-contentful-paint", buffered: true });
    return () => observer.disconnect();
  }, []);
  return <dd className={className}>{value}</dd>;
}
