"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  type KeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { type Locale, locales, switchLocale } from "@/i18n/config";
import { type Command, searchCommands } from "@/lib/command-search";
import { WAKE_EVENT } from "@/lib/okbot/session";
import { Icon } from "./Icons";

export interface PaletteLabels {
  open: string;
  dialog: string;
  placeholder: string;
  results: string;
  empty: string;
  hint: string;
  copied: string;
  copyFailed: string;
}

const noSubscribe = () => () => {};
/** "⌘K" on Apple devices, "Ctrl K" elsewhere; the server renders "⌘K" and the client corrects it. */
const shortcutLabel = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K");

/** True when the key press starts in a text field, so "/" types instead of opening the palette. */
function isTyping(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

/**
 * ⌘K / Ctrl+K command palette. A modal <dialog> (the browser traps focus, closes on Escape and
 * returns focus to where it was) with a combobox: the input keeps focus and points at the active
 * option through aria-activedescendant, so screen readers announce the option as you move.
 */
export function CommandPalette({
  commands,
  labels,
  locale,
  email,
}: {
  commands: Command[];
  labels: PaletteLabels;
  locale: Locale;
  email: string;
}) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("");
  const shortcut = useSyncExternalStore(noSubscribe, shortcutLabel, () => "⌘K");
  const listId = useId();

  const results = useMemo(() => searchCommands(commands, query), [commands, query]);
  const optionId = (i: number) => `${listId}-${i}`;

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setStatus("");
    dialog.showModal();
    inputRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  // Global shortcuts: ⌘K / Ctrl+K toggles, "/" opens unless you are typing in a field.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      } else if (e.key === "/" && !e.metaKey && !e.ctrlKey && !isTyping(e.target)) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Keep the active option in view while moving with the keyboard.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  async function run(command: Command) {
    if (command.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(email);
        setStatus(labels.copied.replace("{email}", email));
      } catch {
        setStatus(labels.copyFailed.replace("{email}", email));
      }
      return; // stay open so the confirmation can be read
    }
    close();
    if (command.action === "wake-ninja") {
      window.dispatchEvent(new Event(WAKE_EVENT));
    } else if (command.action === "switch-language") {
      const other = locales.find((l) => l !== locale) ?? locale;
      window.location.assign(switchLocale(pathname, other));
    } else if (command.href && (command.external || command.download)) {
      const a = Object.assign(document.createElement("a"), {
        href: command.href,
        ...(command.external ? { target: "_blank", rel: "noopener" } : { download: "" }),
      });
      a.click();
    } else if (command.href) {
      router.push(command.href);
    }
  }

  function onInputKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    const move = (i: number) => {
      e.preventDefault();
      setActive((i + results.length) % results.length);
    };
    if (e.key === "ArrowDown") move(active + 1);
    else if (e.key === "ArrowUp") move(active - 1);
    else if (e.key === "Home" && e.ctrlKey) move(0);
    else if (e.key === "End" && e.ctrlKey) move(results.length - 1);
    else if (e.key === "Enter") {
      e.preventDefault();
      const command = results[active];
      if (command) void run(command);
    }
  }

  return (
    <>
      <button type="button" className="palette-toggle" onClick={open} aria-label={labels.open}>
        <Icon id="i-search" />
        <kbd aria-hidden="true">{shortcut}</kbd>
      </button>
      <dialog
        ref={dialogRef}
        className="palette"
        aria-label={labels.dialog}
        // A click on the backdrop lands on the <dialog> itself: close then.
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="palette-box">
          <div className="palette-field">
            <Icon id="i-search" />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={results.length ? optionId(active) : undefined}
              aria-label={labels.placeholder}
              placeholder={labels.placeholder}
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
                setStatus("");
              }}
              onKeyDown={onInputKeyDown}
            />
            <kbd aria-hidden="true">Esc</kbd>
          </div>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={labels.results}
            className="palette-list"
          >
            {results.map((command, i) => (
              <li
                key={command.id}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                data-index={i}
                className="palette-item"
                onMouseMove={() => i !== active && setActive(i)}
                onClick={() => void run(command)}
              >
                <span className="palette-label">{command.label}</span>
                <span className="palette-group">{command.group}</span>
              </li>
            ))}
          </ul>
          {!results.length && <p className="palette-empty">{labels.empty}</p>}
          <p className="palette-foot" role="status" aria-live="polite">
            {status || labels.hint}
          </p>
        </div>
      </dialog>
    </>
  );
}
