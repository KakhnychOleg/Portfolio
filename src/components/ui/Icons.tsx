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
        {/* Simple Icons, CC0. Scaled down to weigh the same as its neighbours. */}
        <path
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          fill="currentColor"
          transform="translate(1.8 1.8) scale(.85)"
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
