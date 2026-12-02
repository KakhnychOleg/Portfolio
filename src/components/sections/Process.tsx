"use client";

import { useCallback, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Icons";
import type { Step } from "@/content/types";

interface Labels {
  label: string;
  title: string;
  cta: string;
}
import { useMediaQuery, useScrollProgress } from "@/hooks/useScrollProgress";

/** Pinned on wide screens: scrolling through the section switches the steps. Stacked on narrow ones. */
export function Process({ steps, t }: { steps: Step[]; t: Labels }) {
  const ref = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const stacked = useMediaQuery("(max-width: 1000px)");

  const onProgress = useCallback(
    (p: number) => {
      bar.current?.style.setProperty("--p", p.toFixed(3));
      setCurrent(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    },
    [steps.length],
  );
  useScrollProgress(ref, onProgress, !stacked);

  return (
    <section ref={ref} className="dark process" id="process" aria-labelledby="process-title">
      <div className="process-pin wrap">
        <div className="cases-head">
          <div>
            <p className="label">{t.label}</p>
            <h2 className="title" id="process-title">
              {t.title}
            </h2>
          </div>
          <a className="btn btn-accent" href="#contact">
            {t.cta} <Arrow />
          </a>
        </div>
        <div>
          <div className="process-grid">
            <ol className="steps" aria-hidden="true">
              {steps.map((s, i) => (
                <li key={s.name} className={i === current ? "on" : undefined}>
                  {s.name}
                </li>
              ))}
            </ol>
            <div className="orbit" aria-hidden="true">
              <svg viewBox="0 0 320 320">
                <circle className="dash" cx="160" cy="160" r="150" />
                <g className="rot" style={{ transform: `rotate(${current * 60}deg)` }}>
                  <line x1="160" y1="10" x2="160" y2="310" stroke="rgb(255 255 255 / .35)" />
                  <line x1="10" y1="160" x2="310" y2="160" stroke="rgb(255 255 255 / .35)" />
                  <circle className="sat" cx="56" cy="56" r="13" />
                  <circle className="sat" cx="264" cy="56" r="13" />
                  <circle className="sat" cx="160" cy="300" r="13" />
                </g>
                <circle className="ring" cx="160" cy="160" r="74" />
                <circle className="core" cx="160" cy="160" r={18 + current * 3} />
              </svg>
            </div>
            <ol className="step-copy">
              {steps.map((s, i) => (
                <li key={s.name} className={`step${i === current ? " on" : ""}`}>
                  <div className="step-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}/
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.list.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div className="process-bar">
            <i ref={bar} />
          </div>
        </div>
      </div>
    </section>
  );
}
