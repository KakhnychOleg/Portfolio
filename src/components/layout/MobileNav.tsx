"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow, ChannelIcon, Icon } from "@/components/ui/Icons";
import type { Channel } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { LangSwitch } from "./LangSwitch";
import { type NavData, isCurrent } from "./NavMenus";

/** Screens of the menu, by id: "root", "services", "industries" and one per service group. */
type Screen = string;

interface Panel {
  id: Screen;
  title: string;
  /** Short line under the title on nested screens. */
  text?: string;
}

/**
 * Full-screen navigation for widths where the main nav is hidden (≤ 1100px).
 * A modal <dialog> (the browser traps focus and closes it on Escape) holding a drill-down menu:
 * Menu → Services → a service group, and Menu → Industries. Each nested screen slides in with a
 * Back button, its title and the path to it, so long lists never pile up on one screen.
 */
export function MobileNav({
  data,
  channels,
  locale,
}: {
  data: NavData;
  channels: Channel[];
  locale: Locale;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panels = useRef<Record<Screen, HTMLElement | null>>({});
  const pathname = usePathname() ?? "/";
  const [path, setPath] = useState<Screen[]>(["root"]);
  const screen = path[path.length - 1];
  const { labels } = data;

  const current = (href: string) => (isCurrent(pathname, href) ? "page" : undefined);
  const close = () => dialog.current?.close();
  // After the state update, move focus to the new screen's heading for keyboard and screen readers.
  const focusPanel = (id: Screen) =>
    requestAnimationFrame(() =>
      panels.current[id]
        ?.querySelector<HTMLElement>("[data-focus]")
        ?.focus({ preventScroll: true }),
    );
  const go = (id: Screen) => {
    setPath((p) => [...p, id]);
    focusPanel(id);
  };
  const back = () => {
    const prev = path[path.length - 2] ?? "root";
    setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));
    focusPanel(prev);
  };

  const all: Panel[] = [
    { id: "root", title: labels.menu },
    { id: "services", title: labels.services },
    ...data.services.map((g) => ({ id: `g:${g.group}`, title: g.name, text: g.text })),
    { id: "industries", title: labels.industries },
  ];
  const titleOf = (id: Screen) => all.find((p) => p.id === id)?.title ?? "";
  const stateOf = (id: Screen) =>
    id === screen ? "active" : path.includes(id) ? "behind" : "ahead";

  const row = (id: Screen, label: string, count?: number) => (
    <li key={id}>
      <button type="button" className="mnav-row" onClick={() => go(id)}>
        <span>{label}</span>
        {count !== undefined && (
          <em className="mnav-count" aria-hidden="true">
            {count}
          </em>
        )}
        <Icon id="i-chev" />
      </button>
    </li>
  );

  const link = (href: string, label: string, hint?: string) => (
    <li key={href}>
      <a className="mnav-row" href={href} aria-current={current(href)} onClick={close}>
        <span>
          {label}
          {hint && <small>{hint}</small>}
        </span>
      </a>
    </li>
  );

  const body = (id: Screen) => {
    if (id === "root")
      return (
        <ul className="mnav-list">
          {row("services", labels.services)}
          {row("industries", labels.industries)}
          {data.links.map((l) => link(l.href, l.label))}
          {link(data.faqHref, labels.faq)}
          {link(data.contactHref, labels.contact)}
        </ul>
      );
    if (id === "services")
      return (
        <ul className="mnav-list sub">
          {data.services.map((g) => row(`g:${g.group}`, g.name, g.items.length))}
          {link(data.servicesHref, labels.allServices)}
        </ul>
      );
    if (id === "industries")
      return (
        <ul className="mnav-list sub">
          {data.industries.map((i) => link(i.href, i.name, i.short))}
          {link(data.industriesHref, labels.allIndustries)}
        </ul>
      );
    const group = data.services.find((g) => `g:${g.group}` === id);
    if (!group) return null;
    return (
      <ul className="mnav-list sub">{group.items.map((s) => link(s.href, s.name, s.short))}</ul>
    );
  };

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-haspopup="dialog"
        aria-controls="mobile-nav"
        aria-label={labels.menu}
        onClick={() => dialog.current?.showModal()}
      >
        <Icon id="i-menu" />
      </button>
      <dialog
        ref={dialog}
        id="mobile-nav"
        className="mnav"
        aria-label={labels.mobileNav}
        onClick={(e) => e.target === e.currentTarget && close()}
        // Every opening starts from the top-level menu.
        onClose={() => setPath(["root"])}
      >
        <div className="mnav-top">
          <a className="logo" href={data.homeHref} aria-label={labels.home} onClick={close}>
            OK<b>.</b>
            <span>Studio</span>
          </a>
          <LangSwitch locale={locale} label={labels.language} className="lang" />
          <button type="button" className="menu-toggle mnav-close" onClick={close}>
            <Icon id="i-close" />
            <span className="sr-only">{labels.closeMenu}</span>
          </button>
        </div>

        <nav className="mnav-body" aria-label={labels.mobileNav}>
          {all.map((p) => {
            const state = stateOf(p.id);
            const trail = path.slice(0, Math.max(0, path.indexOf(p.id)));
            return (
              <section
                key={p.id}
                ref={(el) => {
                  panels.current[p.id] = el;
                }}
                className="mnav-panel"
                data-state={state}
                inert={state !== "active"}
                aria-labelledby={`mnav-h-${p.id}`}
              >
                {p.id === "root" ? (
                  <h2 id="mnav-h-root" className="sr-only" tabIndex={-1} data-focus="">
                    {p.title}
                  </h2>
                ) : (
                  <div className="mnav-head">
                    <button type="button" className="mnav-back" onClick={back}>
                      <Icon id="i-chev" />
                      {labels.back}
                    </button>
                    {trail.length > 0 && (
                      <p className="mnav-trail">
                        {trail.map((x) => (
                          <span key={x}>{titleOf(x)}</span>
                        ))}
                      </p>
                    )}
                    <h2 id={`mnav-h-${p.id}`} tabIndex={-1} data-focus="">
                      {p.title}
                    </h2>
                    {p.text && <p className="mnav-text">{p.text}</p>}
                  </div>
                )}
                {body(p.id)}
              </section>
            );
          })}
        </nav>

        <div className="mnav-foot">
          <div className="mnav-channels">
            {channels.map((c) => (
              <a key={c.id} href={c.href} aria-label={c.name}>
                <ChannelIcon id={c.id} />
              </a>
            ))}
          </div>
          <div className="mnav-cta">
            <a
              className="btn btn-ghost"
              href={data.bookingUrl}
              target="_blank"
              rel="noopener"
              data-book=""
            >
              {labels.bookCall} <Arrow />
            </a>
            <a className="btn btn-accent" href="#contact" onClick={close}>
              {labels.cta} <Arrow />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
