"use client";

import { type ComponentType, useEffect, useState } from "react";
import { BUG_EVENT, WAKE_EVENT, sessionStore, shouldAppear } from "@/lib/okbot/session";
import type { OkBotProps } from "./OkBot";

/**
 * Decides whether OK-bot comes out, and loads him only then. Nothing runs before the page has
 * loaded and the browser is idle, and his code is a separate chunk fetched on demand, so he never
 * touches LCP or TBT. He comes out on his own in about one session in three, when asked through
 * the command palette, or with ?okbot=1 (demos and tests). Never with reduced motion.
 */
export function OkBotLoader({ zeroBugs }: { zeroBugs: string }) {
  const [Bot, setBot] = useState<ComponentType<OkBotProps> | null>(null);
  const [wake, setWake] = useState(0);
  const [mission, setMission] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    let alive = true;
    const load = () =>
      import("./OkBot").then((m) => {
        if (alive) setBot(() => m.OkBot);
      });
    const onWake = () => {
      if (motion.matches) return;
      void load();
      setWake((w) => w + 1);
    };
    window.addEventListener(WAKE_EVENT, onWake);
    const onBug = () => {
      if (motion.matches) return;
      void load();
      setMission((m) => m + 1);
    };
    window.addEventListener(BUG_EVENT, onBug);

    const decide = () => {
      if (new URLSearchParams(window.location.search).get("okbot") === "1") onWake();
      // Automated browsers (tests, audits) only get him on request: he must not block a click.
      else if (
        !navigator.webdriver &&
        document.querySelector("[data-okbot-spot]") &&
        shouldAppear(sessionStore(), Math.random)
      ) {
        setAuto(true);
        void load();
      }
    };
    let idle = 0;
    const whenIdle = () => {
      // Safari has no requestIdleCallback: a short timeout after load does the same job.
      idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(decide, { timeout: 4000 })
          : window.setTimeout(decide, 1500);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      alive = false;
      window.removeEventListener(WAKE_EVENT, onWake);
      window.removeEventListener(BUG_EVENT, onBug);
      window.removeEventListener("load", whenIdle);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      clearTimeout(idle);
    };
  }, []);

  return Bot ? <Bot wake={wake} mission={mission} auto={auto} zeroBugs={zeroBugs} /> : null;
}
