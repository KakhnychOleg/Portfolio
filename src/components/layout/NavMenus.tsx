"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon } from "@/components/ui/Icons";
import type { ExpertiseList } from "@/i18n/content";

export interface NavData {
  expertise: ExpertiseList;
  links: { href: string; label: string }[];
  labels: Record<
    | "expertise"
    | "contact"
    | "allExpertise"
    | "expertiseLabel"
    | "featuredLabel"
    | "featuredTitle"
    | "featuredText"
    | "featuredCta"
    | "menu"
    | "closeMenu"
    | "mainNav"
    | "mobileNav"
    | "cta"
    | "book"
    | "home"
    | "language"
    | "back",
    string
  >;
  expertiseHref: string;
  contactHref: string;
  homeHref: string;
  bookingUrl: string;
}

/** True when `href` is the current page or one of its children. */
export function isCurrent(pathname: string, href: string) {
  return href === pathname || (href.length > 3 && pathname.startsWith(`${href}/`));
}

/**
 * Desktop navigation: one mega panel (a disclosure button, not an ARIA menu) and plain links.
 * Opens on click, and on hover with a short intent delay; closes on Escape, outside click,
 * focus leaving the nav, and navigation.
 */
export function NavMenus({ data }: { data: NavData }) {
  const pathname = usePathname() ?? "/";
  // Keyed by path, so a navigation closes the panel without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const navRef = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  const set = (next: boolean) => {
    window.clearTimeout(timer.current);
    setOpenAt(next ? pathname : null);
  };
  const later = (next: boolean, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(next), ms);
  };

  useEffect(() => {
    if (!open) return;
    const inside = (t: EventTarget | null) => navRef.current?.contains(t as Node) ?? false;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => !inside(e.target) && setOpenAt(null);
    const onFocus = (e: FocusEvent) => !inside(e.target) && setOpenAt(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") later(true, 90);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") later(false, 220);
  };
  const close = () => set(false);
  const current = (href: string) => (isCurrent(pathname, href) ? "page" : undefined);
  const { labels } = data;

  return (
    <nav ref={navRef} className="main-nav" aria-label={labels.mainNav}>
      <ul>
        <li onPointerEnter={onEnter} onPointerLeave={onLeave}>
          <button
            ref={button}
            type="button"
            className="nav-trigger"
            aria-expanded={open}
            aria-controls="mega-expertise"
            onClick={() => set(!open)}
          >
            {labels.expertise}
            <Icon id="i-chev" />
          </button>
          <div id="mega-expertise" className={`mega${open ? " open" : ""}`} inert={!open}>
            <div className="mega-in mega-grid">
              <ul className="mega-list">
                {data.expertise.map((x) => (
                  <li key={x.slug}>
                    <a href={x.href} aria-current={current(x.href)} onClick={close}>
                      <b>{x.name}</b>
                      <span>{x.short}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <aside className="mega-feature">
                <p className="label">{labels.featuredLabel}</p>
                <b>{labels.featuredTitle}</b>
                <p>{labels.featuredText}</p>
                <a className="btn btn-accent" href="#contact" onClick={close}>
                  {labels.featuredCta} <Arrow />
                </a>
              </aside>
            </div>
            <div className="mega-in mega-foot">
              <span>{labels.expertiseLabel}</span>
              <a href={data.expertiseHref} onClick={close}>
                {labels.allExpertise} <Arrow />
              </a>
            </div>
          </div>
        </li>
        {data.links.map((l) => (
          <li key={l.href}>
            <a href={l.href} aria-current={current(l.href)}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
