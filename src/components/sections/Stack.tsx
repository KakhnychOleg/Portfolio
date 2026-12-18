"use client";

import { type KeyboardEvent, useRef, useState } from "react";

/** Tabs following the WAI-ARIA pattern: roving tabindex, arrows/Home/End, every panel in the HTML. */
export function Stack({
  stack,
  t,
  flush = false,
}: {
  stack: Record<string, [string, string][]>;
  t: { label: string; title: string; tabsLabel: string };
  /** Drops top padding when the section should sit tight against the one above. */
  flush?: boolean;
}) {
  const names = Object.keys(stack);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const next = (i + names.length) % names.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: names.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  return (
    <section
      className="sec wrap"
      id="stack"
      style={flush ? { paddingTop: 0 } : undefined}
      aria-labelledby="stack-title"
    >
      <p className="label">{t.label}</p>
      <h2 className="title" id="stack-title">
        {t.title}
      </h2>
      <div className="stack">
        <div className="tabs" role="tablist" aria-label={t.tabsLabel} onKeyDown={onKeyDown}>
          {names.map((name, i) => (
            <button
              key={name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              className="tab"
              id={`tab-${i}`}
              aria-selected={i === active}
              aria-controls={`panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {name}
            </button>
          ))}
        </div>
        {names.map((name, i) => (
          <div
            key={name}
            className="chips"
            role="tabpanel"
            id={`panel-${i}`}
            aria-labelledby={`tab-${i}`}
            hidden={i !== active}
          >
            {stack[name].map(([tech, kind], k) => (
              <div key={tech} className="chip" style={{ "--i": k } as React.CSSProperties}>
                {tech}
                <span>{kind}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
