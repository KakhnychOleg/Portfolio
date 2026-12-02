"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Icon } from "@/components/ui/Icons";
import type { IndustryList, ServiceTree } from "@/i18n/content";

export interface NavData {
  services: ServiceTree;
  industries: IndustryList;
  links: { href: string; label: string }[];
  labels: Record<
    | "services"
    | "industries"
    | "contact"
    | "faq"
    | "allServices"
    | "servicesLabel"
    | "industriesLabel"
    | "industriesText"
    | "featuredLabel"
    | "featuredTitle"
    | "featuredText"
    | "featuredCta"
    | "menu"
    | "closeMenu"
    | "mainNav"
    | "mobileNav"
    | "cta"
    | "home"
    | "language"
    | "bookCall"
    | "back"
    | "allIndustries",
    string
  >;
  servicesHref: string;
  industriesHref: string;
  contactHref: string;
  faqHref: string;
  homeHref: string;
  bookingUrl: string;
}

type Panel = "services" | "industries";

/** True when `href` is the current page or one of its children. */
export function isCurrent(pathname: string, href: string) {
  return href === pathname || (href.length > 3 && pathname.startsWith(`${href}/`));
}

/**
 * Desktop navigation: two mega panels (disclosure buttons, not ARIA menus) and plain links.
 * Opens on click, and on hover with a short intent delay; closes on Escape, outside click,
 * focus leaving the nav, and navigation.
 */
export function NavMenus({ data }: { data: NavData }) {
  const pathname = usePathname() ?? "/";
  // Keyed by path, so a navigation closes the panel without an effect.
  const [state, setState] = useState<{ panel: Panel; path: string } | null>(null);
  const open = state?.path === pathname ? state.panel : null;
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const buttons = useRef<Record<Panel, HTMLButtonElement | null>>({
    services: null,
    industries: null,
  });

  const set = (panel: Panel | null) => {
    window.clearTimeout(timer.current);
    setState(panel ? { panel, path: pathname } : null);
  };
  const later = (panel: Panel | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(panel), ms);
  };

  useEffect(() => {
    if (!open) return;
    const inside = (t: EventTarget | null) => navRef.current?.contains(t as Node) ?? false;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setState(null);
      buttons.current[open]?.focus();
    };
    const onPointer = (e: PointerEvent) => !inside(e.target) && setState(null);
    const onFocus = (e: FocusEvent) => !inside(e.target) && setState(null);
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

  const onEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") later(e.currentTarget.dataset.panel as Panel, 90);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") later(null, 220);
  };
  const trigger = (panel: Panel, label: string) => (
    <button
      ref={(el) => {
        buttons.current[panel] = el;
      }}
      type="button"
      className="nav-trigger"
      aria-expanded={open === panel}
      aria-controls={`mega-${panel}`}
      onClick={() => set(open === panel ? null : panel)}
    >
      {label}
      <Icon id="i-chev" />
    </button>
  );

  const close = () => set(null);
  const current = (href: string) => (isCurrent(pathname, href) ? "page" : undefined);

  return (
    <nav ref={navRef} className="main-nav" aria-label={data.labels.mainNav}>
      <ul>
        <li data-panel="services" onPointerEnter={onEnter} onPointerLeave={onLeave}>
          {trigger("services", data.labels.services)}
          <div
            id="mega-services"
            className={`mega${open === "services" ? " open" : ""}`}
            inert={open !== "services"}
          >
            <div className="mega-in mega-grid">
              <div className="mega-cols">
                {data.services.map((g) => (
                  <div key={g.group} className="mega-col">
                    <p className="mega-h">{g.name}</p>
                    <ul>
                      {g.items.map((s) => (
                        <li key={s.slug}>
                          <a href={s.href} aria-current={current(s.href)} onClick={close}>
                            {s.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <aside className="mega-feature">
                <p className="label">{data.labels.featuredLabel}</p>
                <b>{data.labels.featuredTitle}</b>
                <p>{data.labels.featuredText}</p>
                <a className="btn btn-accent" href="#contact" onClick={close}>
                  {data.labels.featuredCta} <Arrow />
                </a>
              </aside>
            </div>
            <div className="mega-in mega-foot">
              <span>{data.labels.servicesLabel}</span>
              <a href={data.servicesHref} onClick={close}>
                {data.labels.allServices} <Arrow />
              </a>
            </div>
          </div>
        </li>
        <li data-panel="industries" onPointerEnter={onEnter} onPointerLeave={onLeave}>
          {trigger("industries", data.labels.industries)}
          <div
            id="mega-industries"
            className={`mega${open === "industries" ? " open" : ""}`}
            inert={open !== "industries"}
          >
            <div className="mega-in mega-ind">
              <div>
                <p className="label">{data.labels.industriesLabel}</p>
                <p className="mega-intro">{data.labels.industriesText}</p>
                <a className="btn btn-ghost" href={data.industriesHref} onClick={close}>
                  {data.labels.industries} <Arrow />
                </a>
              </div>
              <ul>
                {data.industries.map((i) => (
                  <li key={i.slug}>
                    <a href={i.href} aria-current={current(i.href)} onClick={close}>
                      <b>{i.name}</b>
                      <span>{i.short}</span>
                    </a>
                  </li>
                ))}
              </ul>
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
