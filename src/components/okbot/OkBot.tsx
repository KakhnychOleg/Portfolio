"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  type BotEvent,
  type BotState,
  type Env,
  type Floor,
  type Mode,
  type Rect,
  initialState,
  isStriking,
  isVisible,
  poseFor,
  reduce,
} from "@/lib/okbot/machine";
import { rigFrame } from "@/lib/okbot/rig";
import { markGone, markSeen, sessionStore } from "@/lib/okbot/session";

export interface OkBotProps {
  /** Grows each time someone asks for him (palette command, ?okbot=1): he comes out now. */
  wake: number;
  /** Grows each time the palette's "Release a bug" runs: a bug appears and he hunts it down. */
  mission: number;
  /** He came on his own: wait a little and appear only next to a section that opted in. */
  auto: boolean;
  /** "0 bugs", floated up after a slash. */
  zeroBugs: string;
}

interface Spot extends Floor {
  spot: boolean;
}

const RED = "#e2231a";
/** Figure height in rig units (head top to feet): the scale makes this 66 px, 48 px on phones. */
/** Figure height in rig units (head top to feet), for scaling him to ~66 px on screen. */
const FIGURE = 148;
const OUT: readonly Mode[] = ["hidden", "inLogo", "gone"];
const LIFTED: readonly Mode[] = ["emerging", "dragged", "flying", "returning"];
const CALM: readonly Mode[] = ["walking", "idle"];
const EYES = ["open", "focus", "closed", "x"] as const;

const clamp01 = (k: number) => Math.min(1, Math.max(0, k));
const inside = (r: Rect, x: number, y: number, pad = 0) =>
  x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;

/**
 * OK-bot, the headband ninja who lives in the logo. Everything moves in one requestAnimationFrame
 * loop that writes transforms and SVG attributes directly: React renders the markup once and
 * never re-renders per frame. The loop sleeps while the tab is hidden, while he is in the logo,
 * and while he strolls off-screen.
 */
export function OkBot({ wake, mission, auto, zeroBugs }: OkBotProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const bugRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{
    wake: () => void;
    mission: () => void;
    send: (e: BotEvent) => void;
  } | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const layer = layerRef.current;
    const bot = botRef.current;
    const svg = svgRef.current;
    const bugEl = bugRef.current;
    const note = noteRef.current;
    if (!layer || !bot || !svg || !bugEl || !note) return;
    const html = document.documentElement.classList;
    const store = sessionStore();
    const part = (name: string) => svg.querySelector<SVGElement>(`[data-part="${name}"]`)!;
    const parts = {
      root: part("root"),
      head: part("head"),
      tails: part("tails"),
      arms: part("arms"),
      legL: part("legL"),
      legR: part("legR"),
      katana: part("katana"),
      brows: part("brows"),
      arc: part("arc"),
    };
    const eyes = EYES.map((e) => part(`eyes-${e}`));
    const halves = [...bugEl.querySelectorAll<SVGGElement>("svg > g")];

    let state: BotState = initialState;
    let floors: Spot[] = [];
    let darks: Rect[] = [];
    let logo: Rect = { left: 0, top: 0, right: 0, bottom: 0 };
    let headerH = 68;
    let docBottom = 0;
    let scale = 66 / FIGURE;
    let waiting = false;

    // ---------- Layout ----------
    function measure() {
      const sx = window.scrollX;
      const sy = window.scrollY;
      const vw = document.documentElement.clientWidth;
      scale = (vw < 640 ? 48 : 66) / FIGURE;
      bot!.style.width = `${120 * scale}px`;
      bot!.style.height = `${200 * scale}px`;
      const els = new Set(
        document.querySelectorAll<HTMLElement>("main section, [data-okbot-spot]"),
      );
      floors = [];
      let id = 0;
      for (const el of els) {
        id++;
        if (el.closest("dialog")) continue;
        const r = el.getBoundingClientRect();
        // Rounded panels: keep off the curved corners.
        const inset = el.classList.contains("panel") ? 48 : 28;
        const x0 = Math.max(r.left + sx + inset, sx + 12);
        const x1 = Math.min(r.right + sx - inset, sx + vw - 12);
        if (x1 - x0 < 140 || r.height < 60) continue;
        floors.push({ id, x0, x1, y: r.top + sy, spot: el.hasAttribute("data-okbot-spot") });
      }
      darks = [...document.querySelectorAll<HTMLElement>(".dark")].map((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left + sx, right: r.right + sx, top: r.top + sy, bottom: r.bottom + sy };
      });
      const mark = document.querySelector(".top .logo-ok")?.getBoundingClientRect();
      if (mark) logo = { left: mark.left, right: mark.right, top: mark.top, bottom: mark.bottom };
      headerH = document.querySelector(".top")?.getBoundingClientRect().bottom ?? 68;
      docBottom = document.documentElement.scrollHeight;
      send({ type: "layout", floors });
    }

    /** The logo in document coordinates: the header is sticky, so it moves with the scroll. */
    const logoDoc = (): Rect => ({
      left: logo.left + window.scrollX,
      right: logo.right + window.scrollX,
      top: logo.top + window.scrollY,
      bottom: logo.bottom + window.scrollY,
    });

    function env(): Env {
      const sx = window.scrollX;
      const half = 60 * scale;
      return {
        world: {
          gravity: 2600,
          drag: 0.35,
          restitution: 0.42,
          spinDamping: 1.2,
          left: sx + half,
          right: sx + document.documentElement.clientWidth - half,
          top: FIGURE * scale,
          bottom: docBottom - 8,
          escapeSpeed: 2200,
          segments: floors,
        },
        logo: logoDoc(),
        logoSize: Math.max(0.2, ((logo.bottom - logo.top) * 0.85) / (FIGURE * scale)),
        rand: Math.random,
      };
    }

    /** A section edge in view, with room above it for him; spots first. */
    function pickFloor(onlySpots: boolean): Spot | null {
      const sy = window.scrollY;
      const top = sy + headerH + FIGURE * scale + 12;
      const bottom = sy + window.innerHeight - 24;
      const inView = floors.filter((f) => f.y >= top && f.y <= bottom);
      const spots = inView.filter((f) => f.spot);
      const list = spots.length ? spots : onlySpots ? [] : inView;
      return list[Math.floor(Math.random() * list.length)] ?? null;
    }

    function spawn(onlySpots: boolean): boolean {
      measure();
      const sx = window.scrollX;
      const vw = document.documentElement.clientWidth;
      // Asked for explicitly but no edge in view: stand on the bottom of the screen.
      const floor =
        pickFloor(onlySpots) ??
        (onlySpots
          ? null
          : {
              id: -1,
              spot: false,
              x0: sx + 24,
              x1: sx + vw - 24,
              y: window.scrollY + window.innerHeight - 24,
            });
      if (!floor) return false;
      const lo = Math.max(floor.x0 + 40, sx + 40);
      const hi = Math.min(floor.x1 - 40, sx + vw - 40);
      const home = logoDoc();
      send({
        type: "spawn",
        from: { x: (home.left + home.right) / 2, y: home.bottom - 2 },
        to: { x: lo + Math.random() * Math.max(0, hi - lo), y: floor.y },
        platform: floor,
      });
      markSeen(store);
      return true;
    }

    /** Palette "Release a bug": a bug appears in view, he jumps out of the logo straight at it. */
    function spawnMission(): void {
      measure();
      const sx = window.scrollX;
      const vw = document.documentElement.clientWidth;
      const floor = pickFloor(false) ?? {
        id: -1,
        spot: false,
        x0: sx + 24,
        x1: sx + vw - 24,
        y: window.scrollY + window.innerHeight - 24,
      };
      const lo = Math.max(floor.x0 + 90, sx + 90);
      const hi = Math.min(floor.x1 - 90, sx + vw - 90);
      const bugX = lo + Math.random() * Math.max(0, hi - lo);
      const home = logoDoc();
      const from = { x: (home.left + home.right) / 2, y: home.bottom - 2 };
      // Land a step away from the bug, on the side he comes from.
      const side = bugX >= from.x ? -1 : 1;
      send({
        type: "spawn",
        from,
        // Far enough that his wider K stance lands next to the bug, not on it.
        to: { x: bugX + side * 48 * scale, y: floor.y },
        platform: floor,
        bugX,
      });
    }

    // ---------- Drawing ----------
    let shownState = "";
    let shownEyes = -1;
    let dark = false;

    function render() {
      const s = state;
      const visible = isVisible(s);
      bot!.style.visibility = visible ? "visible" : "hidden";
      if (shownState !== s.mode) {
        shownState = s.mode;
        bot!.dataset.state = s.mode;
        layer!.classList.toggle("is-up", LIFTED.includes(s.mode));
      }
      if (!visible) {
        // A mission bug is already on the page while he gets ready in the logo.
        if (s.mission && s.mode === "emerging") drawBug(s);
        else bugEl!.style.visibility = note!.style.visibility = "hidden";
        return;
      }
      bot!.style.transform = `translate3d(${s.x - 60 * scale}px,${s.y - 190 * scale}px,0) scale(${s.size})`;
      svg!.style.transform = `rotate(${s.angle}deg) scaleX(${s.dir})`;

      const pose = poseFor(s);
      const f = rigFrame(pose);
      parts.root.setAttribute("transform", f.root);
      parts.head.setAttribute("transform", f.head);
      parts.tails.setAttribute("transform", f.tails);
      parts.arms.setAttribute("transform", f.arms);
      parts.legL.setAttribute("d", f.legL);
      parts.legR.setAttribute("d", f.legR);
      parts.katana.style.display = pose.katana ? "" : "none";
      parts.arc.style.display = isStriking(s) ? "" : "none";
      const e = EYES.indexOf(pose.eyes);
      if (e !== shownEyes) {
        shownEyes = e;
        eyes.forEach((g, i) => (g.style.display = i === e ? "" : "none"));
        parts.brows.style.display = pose.eyes === "x" ? "none" : "";
      }
      // Light ink over the dark panels.
      const onDark = darks.some((r) => inside(r, s.x, s.y - 30 * scale));
      if (onDark !== dark) {
        dark = onDark;
        layer!.classList.toggle("is-dark", dark);
      }

      drawBug(s);
    }

    function drawBug(s: typeof state) {
      const bug = s.bug;
      const p = s.platform;
      bugEl!.style.visibility = bug && p ? "visible" : "hidden";
      note!.style.visibility = bug?.dead != null ? "visible" : "hidden";
      if (!bug || !p) return;
      bugEl!.style.transform = `translate3d(${bug.x - 10}px,${p.y - 13}px,0) scaleX(${bug.dir})`;
      const k = bug.dead ?? 0;
      const fade = String(1 - clamp01((k - 0.5) / 0.6));
      halves.forEach((h, i) => {
        const side = i ? 1 : -1;
        h.setAttribute(
          "transform",
          bug.dead == null
            ? `translate(0 ${Math.sin(bug.x * 0.8) * 0.6})`
            : `translate(${side * k * 14} ${-k * 10 + k * k * 22}) rotate(${side * k * 70} 10 8)`,
        );
        h.style.opacity = fade;
      });
      if (bug.dead != null) {
        // Floats up above his head, where it never hides behind him.
        const top = p.y - FIGURE * scale - 22 - k * 22;
        note!.style.transform = `translate3d(${bug.x}px,${top}px,0) translateX(-50%)`;
        note!.style.opacity = String(1 - clamp01((k - 0.9) / 0.6));
      }
    }

    // ---------- State changes and their side effects on the logo ----------
    function send(e: BotEvent) {
      const prev = state;
      state = reduce(state, e);
      if (prev === state) return;
      const was = prev.mode;
      const now = state.mode;
      if (now === "emerging" && was !== "emerging") {
        html.remove("okbot-snap");
        html.add("okbot-emerging");
      }
      if (!isVisible(prev) && isVisible(state)) {
        html.remove("okbot-emerging");
        html.add("okbot-out");
      }
      if (now === "inLogo" && was !== "inLogo") {
        html.remove("okbot-out", "okbot-emerging");
        html.add("okbot-snap");
        window.setTimeout(() => html.remove("okbot-snap"), 700);
      }
      if (now === "gone" && was !== "gone") {
        html.remove("okbot-out", "okbot-emerging");
        markGone(store);
      }
      if (e.type !== "tick") {
        render();
        start();
      }
    }

    // ---------- The loop ----------
    let raf = 0;
    let last = 0;
    let pausedAt = 0;
    let frames = 0;

    const onScreen = () => {
      const sy = window.scrollY;
      return state.y > sy - 40 && state.y - FIGURE * scale < sy + window.innerHeight + 40;
    };
    const shouldRun = () =>
      !document.hidden && !OUT.includes(state.mode) && (onScreen() || !CALM.includes(state.mode));

    function frame(now: number) {
      raf = 0;
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      const away = pausedAt ? (now - pausedAt) / 1000 : 0;
      pausedAt = 0;
      // Hide behind any open dialog (palette, booking, mobile menu); checked a few times a second.
      if (frames++ % 15 === 0) layer!.hidden = !!document.querySelector("dialog[open]");
      send({ type: "tick", dt, env: env(), elapsed: dt + away });
      render();
      if (shouldRun()) raf = requestAnimationFrame(frame);
      else {
        last = 0;
        pausedAt = performance.now();
      }
    }

    function start() {
      if (raf || !shouldRun()) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    // ---------- Pointer: hover, tap, drag and throw ----------
    let down: { id: number; x: number; y: number; dragging: boolean } | null = null;
    const docPoint = (e: PointerEvent) => ({
      x: e.clientX + window.scrollX,
      y: e.clientY + window.scrollY,
    });

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !e.buttons) send({ type: "hover" });
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      bot.setPointerCapture(e.pointerId);
      down = { id: e.pointerId, ...docPoint(e), dragging: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const p = docPoint(e);
      if (!down.dragging) {
        if (Math.hypot(p.x - down.x, p.y - down.y) < 4) return;
        down.dragging = true;
        send({ type: "grab", x: down.x, y: down.y, t: e.timeStamp });
      }
      send({ type: "move", ...p, t: e.timeStamp });
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const { dragging } = down;
      down = null;
      if (!dragging) {
        // A tap or a click without dragging: the same startle as a mouse hover.
        if (e.type === "pointerup") send({ type: "hover" });
        return;
      }
      const overLogo = e.type === "pointerup" && inside(logo, e.clientX, e.clientY, 16);
      send({ type: "release", t: e.timeStamp, overLogo });
    };
    bot.addEventListener("pointerenter", onEnter);
    bot.addEventListener("pointerdown", onDown);
    bot.addEventListener("pointermove", onMove);
    bot.addEventListener("pointerup", onUp);
    bot.addEventListener("pointercancel", onUp);

    // ---------- Page events ----------
    let measureQueued = 0;
    const queueMeasure = () => {
      if (measureQueued) return;
      measureQueued = requestAnimationFrame(() => {
        measureQueued = 0;
        measure();
      });
    };
    const resize = new ResizeObserver(queueMeasure);
    resize.observe(document.body);

    let autoTimer = 0;
    const tryAuto = () => {
      if (!waiting || state.mode !== "hidden") return;
      if (spawn(true)) waiting = false;
    };
    const onScroll = () => {
      tryAuto();
      start();
    };
    const onVisibility = () => start();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (!motion.matches) return;
      state = { ...state, mode: "inLogo" };
      html.remove("okbot-out", "okbot-emerging", "okbot-snap");
      render();
    };
    motion.addEventListener("change", onMotion);

    measure();
    if (auto) {
      // Let the visitor settle in first, then appear next to the first spot that scrolls into view.
      autoTimer = window.setTimeout(
        () => {
          waiting = true;
          tryAuto();
        },
        2500 + Math.random() * 4000,
      );
    }

    api.current = {
      mission: () => {
        if (!OUT.includes(state.mode) || motion.matches) return;
        waiting = false;
        spawnMission();
      },
      wake: () => {
        if (!OUT.includes(state.mode) || motion.matches) return;
        waiting = false;
        spawn(false);
      },
      send,
    };

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(measureQueued);
      clearTimeout(autoTimer);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
      bot.removeEventListener("pointerenter", onEnter);
      bot.removeEventListener("pointerdown", onDown);
      bot.removeEventListener("pointermove", onMove);
      bot.removeEventListener("pointerup", onUp);
      bot.removeEventListener("pointercancel", onUp);
      html.remove("okbot-out", "okbot-emerging", "okbot-snap");
      api.current = null;
    };
  }, [auto]);

  useEffect(() => {
    if (wake > 0) api.current?.wake();
  }, [wake]);

  useEffect(() => {
    if (mission > 0) api.current?.mission();
  }, [mission]);

  // A new page: he heads home to the logo instead of standing on a section that is gone.
  const firstPath = useRef(pathname);
  useEffect(() => {
    if (pathname !== firstPath.current) api.current?.send({ type: "timeout" });
  }, [pathname]);

  return (
    <div ref={layerRef} className="okbot-layer" aria-hidden="true">
      <div ref={bugRef} className="okbot-bug">
        <svg viewBox="0 0 20 14" focusable="false">
          <g>
            <path d="M10 3 A6 5 0 0 0 10 13 Z" fill="currentColor" />
            <path d="M6 5 L3 3 M5 8 L1 8 M6 11 L3 13" stroke="currentColor" strokeWidth="1.3" />
          </g>
          <g>
            <path d="M10 3 A6 5 0 0 1 10 13 Z" fill="currentColor" />
            <path
              d="M14 5 L17 3 M15 8 L19 8 M14 11 L17 13"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="16" cy="5.5" r="1.6" fill={RED} />
          </g>
        </svg>
      </div>
      <span ref={noteRef} className="okbot-note">
        {zeroBugs}
      </span>
      <div ref={botRef} className="okbot" data-state="hidden">
        <svg ref={svgRef} viewBox="0 0 120 200" focusable="false">
          <g data-part="root">
            <g stroke="currentColor" strokeWidth="13" fill="none">
              <path data-part="legL" />
              <path data-part="legR" />
            </g>
            <g data-part="arms">
              <path d="M12 94 H108" stroke="currentColor" strokeWidth="13" />
              <g data-part="katana" style={{ display: "none" }}>
                <path d="M106 94 L132 42" stroke="#b9b9bf" strokeWidth="4" strokeLinecap="round" />
                <path
                  d="M104 98 L110 86"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path d="M101 88 l12 6" stroke="currentColor" strokeWidth="3" />
              </g>
            </g>
            <g data-part="head">
              <ellipse
                cx="60"
                cy="54"
                rx="33"
                ry="23"
                fill="none"
                stroke="currentColor"
                strokeWidth="13"
              />
              <path d="M24 44 Q60 36 96 44 L96 52 Q60 44 24 52 Z" fill={RED} />
              <circle cx="98" cy="48" r="5" fill={RED} />
              <g data-part="tails" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round">
                <path d="M101 46 q12 -8 26 -4" />
                <path d="M101 50 q14 2 22 12" />
              </g>
              <path
                data-part="brows"
                d="M42 49 l12 3 M78 49 l-12 3"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <g data-part="eyes-open">
                <ellipse cx="49" cy="58" rx="4.6" ry="5.6" fill="currentColor" />
                <ellipse cx="71" cy="58" rx="4.6" ry="5.6" fill="currentColor" />
                <circle cx="50.4" cy="56" r="1.5" fill="#fff" />
                <circle cx="72.4" cy="56" r="1.5" fill="#fff" />
              </g>
              <g data-part="eyes-focus" style={{ display: "none" }}>
                <ellipse cx="49" cy="59" rx="4.6" ry="3.4" fill="currentColor" />
                <ellipse cx="71" cy="59" rx="4.6" ry="3.4" fill="currentColor" />
              </g>
              <path
                data-part="eyes-closed"
                style={{ display: "none" }}
                d="M44 58 q5 4 10 0 M66 58 q5 4 10 0"
                stroke="currentColor"
                strokeWidth="2.8"
                fill="none"
                strokeLinecap="round"
              />
              <path
                data-part="eyes-x"
                style={{ display: "none" }}
                d="M45 54l8 8M53 54l-8 8M67 54l8 8M75 54l-8 8"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          </g>
          <path
            data-part="arc"
            style={{ display: "none" }}
            d="M98 24 Q156 70 116 160"
            fill="none"
            stroke={RED}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
