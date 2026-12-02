"use client";

import { ChannelIcon, Icon } from "@/components/ui/Icons";
import type { Channel } from "@/content/types";
import { usePopover } from "@/hooks/usePopover";

export function ContactMenu({
  channels,
  label,
  title,
}: {
  channels: Channel[];
  label: string;
  title: string;
}) {
  const { open, toggle, close, buttonRef, popRef, onItemsKeyDown } = usePopover();
  return (
    <div className="contact-menu">
      <button
        ref={buttonRef}
        type="button"
        className="contact-toggle"
        aria-expanded={open}
        aria-controls="contact-pop"
        aria-haspopup="menu"
        aria-label={label}
        onClick={toggle}
      >
        <Icon id="i-chat" />
      </button>
      <div
        ref={popRef}
        id="contact-pop"
        className={`contact-pop${open ? " open" : ""}`}
        role="menu"
        aria-label={label}
        onKeyDown={onItemsKeyDown}
      >
        <p aria-hidden="true">{title}</p>
        {channels.map((c) => (
          <a key={c.id} role="menuitem" href={c.href} tabIndex={open ? 0 : -1} onClick={close}>
            <ChannelIcon id={c.id} />
            <span>
              <strong>{c.name}</strong>
              <small>{c.value}</small>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
