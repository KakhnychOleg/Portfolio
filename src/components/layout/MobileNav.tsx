"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow, ChannelIcon, Icon } from "@/components/ui/Icons";
import { BookLink } from "@/components/ui/BookingDialog";
import type { Channel } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { LangSwitch } from "./LangSwitch";
import { type NavData, isCurrent } from "./NavMenus";

/** Screens of the menu, by id: "root" and "expertise". */
type Screen = "root" | "expertise";

interface Panel {
  id: Screen;
  title: string;
  /** Short line under the title on nested screens. */
  text?: string;
}

/**
 * Full-screen navigation for widths where the main nav is hidden (≤ 1100px).
 * A modal <dialog> (the browser traps focus and closes it on Escape) holding a drill-down menu:
 * Menu → Expertise. The nested screen slides in with a Back button, its title and the path to it,
 * so the long list never piles up on the first screen.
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
  const panels = useRef<Partial<Record<Screen, HTMLElement | null>>>({});
  const pathname = usePathname() ?? "/";
  const [path, setPath] = useState<Screen[]>(["root"]);
  const { labels } = data;

  function close() {
    dialog.current?.close();
  }

  function open(id: Screen) {
    setPath((p) => [...p, id]);
    requestAnimationFrame(() => {
      panels.current[id]?.querySelector<HTMLElement>("[data-focus]")?.focus();
    });
  }

  function back() {
    setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));
    requestAnimationFrame(() => {
      panels.current[path[path.length - 2]]?.querySelector<HTMLElement>("[data-focus]")?.focus();
    });
  }

  function stateOf(id: Screen): "active" | "behind" | "ahead" {
    const i = path.indexOf(id);
    if (i === path.length - 1) return "active";
    if (i >= 0) return "behind";
    return "ahead";
  }

  function link(href: string, label: string) {
    return (
      <a href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined} onClick={close}>
        {label}
      </a>
    );
  }

  const all: Panel[] = [
    { id: "root", title: labels.menu },
    { id: "expertise", title: labels.expertise, text: labels.expertiseLabel },
  ];

  function body(id: Screen) {
    if (id === "root") {
      return (
        <ul className="mnav-list">
          <li>
            <button type="button" onClick={() => open("expertise")}>
              {labels.expertise}
              <ChevronRight aria-hidden="true" />
            </button>
          </li>
          {data.links.map((l) => (
            <li key={l.href}>{link(l.href, l.label)}</li>
          ))}
          <li>{link(data.contactHref, labels.contact)}</li>
        </ul>
      );
    }
    return (
      <ul className="mnav-list">
        {data.expertise.map((e) => (
          <li key={e.slug}>
            <a href={e.href} onClick={close}>
              <span>
                <strong>{e.name}</strong>
                <small>{e.short}</small>
              </span>
            </a>
          </li>
        ))}
        <li className="mnav-all">
          <a href={data.expertiseHref} onClick={close}>
            {labels.allExpertise} <Arrow />
          </a>
        </li>
      </ul>
    );
  }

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
        onClose={() => setPath(["root"])}
      >
        <div className="mnav-top">
          {/* Plain text, not <Logo>: OK-bot animates the header mark only. */}
          <a className="logo" href={data.homeHref} aria-label={labels.home} onClick={close}>
            OK<b>.</b>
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
                      <ChevronLeft aria-hidden="true" />
                      <span className="sr-only">{labels.back}</span>
                    </button>
                    <p className="mnav-path" aria-hidden="true">
                      {trail.map((id) => all.find((x) => x.id === id)?.title).join(" / ")}
                    </p>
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
            <BookLink url={data.bookingUrl} className="btn btn-ghost">
              {labels.book} <Arrow />
            </BookLink>
            <a className="btn btn-accent" href="#contact" onClick={close}>
              {labels.cta} <Arrow />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
