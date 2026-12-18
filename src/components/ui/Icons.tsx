import type { Channel } from "@/content/types";

/** SVG symbols used across the page: arrow, chat, menu and simplified brand icons. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="arrow" viewBox="0 0 16 16">
        <path d="M4 12L12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </symbol>
      <symbol id="i-chat" viewBox="0 0 24 24">
        <path
          d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="8.5" cy="9.5" r="1.1" fill="currentColor" />
        <circle cx="12" cy="9.5" r="1.1" fill="currentColor" />
        <circle cx="15.5" cy="9.5" r="1.1" fill="currentColor" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="i-tg" viewBox="0 0 24 24">
        <path
          d="M21.5 4.2L2.9 11.4c-.9.4-.9 1.6.1 1.9l4.6 1.4 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.4 4.8 3.5c.6.4 1.4.1 1.6-.6l3.1-14.8c.2-.9-.7-1.6-1.5-1.3zM9.6 14.4l-.4 3.6-1.4-4.4 9.6-6.1z"
          fill="currentColor"
        />
      </symbol>
      <symbol id="i-wa" viewBox="0 0 24 24">
        <path
          d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.1 7.6c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.2 2.6 4.1 6.4 5.6 3.1 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4l-2.4-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.7.1-.3 0-.5 0-.7z"
          fill="currentColor"
          transform="translate(1.6 1.6) scale(.86)"
        />
      </symbol>
      <symbol id="i-vb" viewBox="0 0 24 24">
        <path
          d="M12 2.6c-4.6 0-8.3 2.4-8.3 7.7 0 3.2 1.3 5.3 3.4 6.6v3.6c0 .5.6.8 1 .4l2.7-2.7c.4 0 .8.1 1.2.1 4.6 0 8.3-2.4 8.3-7.9S16.6 2.6 12 2.6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.3 7.4c-.3-.3-.8-.3-1.1 0l-.6.6c-.5.5-.5 1.4.2 2.7.7 1.3 1.8 2.6 3.1 3.6 1.2.9 2.3 1.2 2.8.8l.7-.6c.3-.3.3-.8 0-1.1l-1-.9c-.3-.3-.7-.3-1 0l-.4.4c-.6-.3-1.5-1.1-1.9-1.8l.4-.4c.3-.3.3-.7 0-1z"
          fill="currentColor"
        />
        <path
          d="M12.8 6.8a3 3 0 0 1 2.6 2.6M12.8 5.2a4.5 4.5 0 0 1 4.2 4.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="i-ph" viewBox="0 0 24 24">
        <path
          d="M6.6 3.5H9l1.4 4-1.9 1.3a10.5 10.5 0 0 0 6.6 6.6l1.3-1.9 4 1.4v2.4a2.2 2.2 0 0 1-2.4 2.2A16.5 16.5 0 0 1 4.4 5.9 2.2 2.2 0 0 1 6.6 3.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-ml" viewBox="0 0 24 24">
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M3.8 6.5l8.2 6.2 8.2-6.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-chev" viewBox="0 0 16 16">
        <path
          d="M4 6l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M15.5 15.5L20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="i-close" viewBox="0 0 24 24">
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="i-globe" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </symbol>
      <symbol id="i-in" viewBox="0 0 24 24">
        <path
          d="M5 9.5h3V19H5zM6.5 4.6a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM10.4 9.5h2.9v1.3c.4-.8 1.4-1.6 3-1.6 3.1 0 3.7 2 3.7 4.7V19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3z"
          fill="currentColor"
        />
      </symbol>
      <symbol id="i-gh" viewBox="0 0 24 24">
        <path
          d="M12 3.3a8.7 8.7 0 0 0-2.75 16.96c.44.08.6-.19.6-.42v-1.5c-2.43.53-2.94-1.04-2.94-1.04-.4-1-.97-1.27-.97-1.27-.8-.54.06-.53.06-.53.87.06 1.33.9 1.33.9.78 1.33 2.04.95 2.54.72.08-.56.3-.95.55-1.17-1.94-.22-3.98-.97-3.98-4.32 0-.95.34-1.73.9-2.34-.1-.22-.39-1.1.08-2.3 0 0 .73-.23 2.4.9a8.3 8.3 0 0 1 4.36 0c1.66-1.13 2.4-.9 2.4-.9.47 1.2.17 2.08.08 2.3.56.61.9 1.39.9 2.34 0 3.36-2.05 4.1-4 4.31.31.27.6.8.6 1.62v2.4c0 .23.15.5.6.42A8.7 8.7 0 0 0 12 3.3z"
          fill="currentColor"
        />
      </symbol>
    </svg>
  );
}

export function Icon({ id, viewBox = "0 0 24 24" }: { id: string; viewBox?: string }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} width="1em" height="1em">
      <use href={`#${id}`} />
    </svg>
  );
}

/** The round arrow badge at the end of buttons. */
export function Arrow() {
  return (
    <i>
      <Icon id="arrow" viewBox="0 0 16 16" />
    </i>
  );
}

/** Brand-coloured round icon for a contact channel. */
export function ChannelIcon({ id }: { id: Channel["id"] }) {
  return (
    <span className={`ch ${id}`} aria-hidden="true">
      <Icon id={`i-${id}`} />
    </span>
  );
}

export function LinkedInIcon() {
  return (
    <span className="ch in" aria-hidden="true">
      <Icon id="i-in" />
    </span>
  );
}

export function GitHubIcon() {
  return (
    <span className="ch in" aria-hidden="true">
      <Icon id="i-gh" />
    </span>
  );
}
