"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

interface Labels {
  title: string;
  text: string;
  open: string;
  close: string;
  loading: string;
  frameTitle: string;
}

/**
 * One booking popup for the whole page. Any `a[data-book]` opens it; without JavaScript the link
 * opens the Google Calendar booking page in a new tab. The calendar iframe loads only on first
 * open, so the third-party page costs nothing until someone wants to book.
 */
export function BookingDialog({ url, t }: { url: string; t: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [requested, setRequested] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.("a[data-book]");
      if (!link) return;
      e.preventDefault();
      // A modal opened from inside another modal (the mobile menu) must close that one first.
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((d) => d.close());
      setRequested(true);
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <dialog
      ref={dialog}
      className="book"
      aria-labelledby="book-title"
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
    >
      <div className="book-head">
        <div>
          <p className="book-title" id="book-title">
            {t.title}
          </p>
          <p className="book-text">{t.text}</p>
        </div>
        <button
          type="button"
          className="menu-toggle book-close"
          onClick={() => dialog.current?.close()}
        >
          <Icon id="i-close" />
          <span className="sr-only">{t.close}</span>
        </button>
      </div>
      <div className="book-frame">
        {!loaded && <p className="book-loading">{t.loading}</p>}
        {requested && <iframe src={url} title={t.frameTitle} onLoad={() => setLoaded(true)} />}
      </div>
      <a className="book-ext" href={url} target="_blank" rel="noopener">
        {t.open}
      </a>
    </dialog>
  );
}

/** A link that opens the booking popup (or the booking page when scripts are off). */
export function BookLink({
  url,
  className = "btn btn-ghost",
  children,
}: {
  url: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={url} className={className} target="_blank" rel="noopener" data-book="">
      {children}
    </a>
  );
}
