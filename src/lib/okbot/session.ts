/**
 * When OK-bot shows up on his own: about once in three browser sessions, on a random eligible
 * page of that session, and never again after he appeared or was thrown away. Storage access is
 * wrapped in try/catch: private modes and strict privacy settings may throw on sessionStorage.
 */

export interface Store {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const KEYS = {
  /** "1" or "0": this session drew him or not. */
  roll: "okbot:roll",
  /** Eligible pages seen in a session that drew him, before he appeared. */
  views: "okbot:views",
  seen: "okbot:seen",
  gone: "okbot:gone",
} as const;

export const CHANCE = 0.35;

function read(store: Store | null, key: string): string | null {
  try {
    return store?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function write(store: Store | null, key: string, value: string): void {
  try {
    store?.setItem(key, value);
  } catch {
    // Storage full or blocked: he may show up again, which is harmless.
  }
}

/** sessionStorage, or null where reading it throws. */
export function sessionStore(): Store | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Decides whether he appears on this eligible page. A session draws him with `chance`; then he
 * picks the first or the second eligible page at random, so he is not always on the landing page.
 */
export function shouldAppear(store: Store | null, rand: () => number, chance = CHANCE): boolean {
  if (!store) return false;
  if (read(store, KEYS.seen) || read(store, KEYS.gone)) return false;
  let roll = read(store, KEYS.roll);
  if (roll === null) {
    roll = rand() < chance ? "1" : "0";
    write(store, KEYS.roll, roll);
  }
  if (roll !== "1") return false;
  const views = Number(read(store, KEYS.views) ?? 0) + 1;
  write(store, KEYS.views, String(views));
  return views >= 2 || rand() < 0.5;
}

export const markSeen = (store: Store | null) => write(store, KEYS.seen, "1");
export const markGone = (store: Store | null) => write(store, KEYS.gone, "1");
export const isGone = (store: Store | null) => read(store, KEYS.gone) === "1";

/** Window event that wakes him up (?okbot=1 uses the same path). */
export const WAKE_EVENT = "okbot:wake";
/** Window event from the command palette: release a bug for him to hunt. */
export const BUG_EVENT = "okbot:bug";
