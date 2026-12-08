/** What a command does when it runs. Links navigate; actions are handled by the palette. */
export type CommandAction = "copy-email" | "switch-language" | "release-bug";

export interface Command {
  id: string;
  /** Localized group name shown next to the result: Pages, Projects, Expertise, Actions. */
  group: string;
  label: string;
  /** Extra words people may type that are not in the label (e.g. "resume" for "Download CV"). */
  keywords?: string[];
  href?: string;
  /** Opens in a new tab (external sites, messengers). */
  external?: boolean;
  /** Downloads the target instead of navigating (the CV). */
  download?: boolean;
  action?: CommandAction;
}

/** Lowercase, trimmed, accents removed: "Résumé" and "resume" compare equal. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/**
 * Optimal string alignment distance: the number of insertions, deletions, substitutions and
 * swaps of two neighbouring letters that turn `a` into `b` ("raect" → "react" is 1 swap).
 */
export function editDistance(a: string, b: string): number {
  // d[i][j] = distance between the first i letters of a and the first j letters of b.
  const d = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

/** Typos tolerated in a query word: none below 4 letters (too many false hits), then 1, then 2. */
export function allowedTypos(length: number): number {
  return length < 4 ? 0 : length <= 6 ? 1 : 2;
}

/**
 * True when `token` is `word`, or the start of it, with a few typos: "soldesk" ≈ "solodesk",
 * "reakt" ≈ "react". Comparing with prefixes too lets a half-typed, misspelled word match.
 */
export function fuzzyMatch(token: string, word: string): boolean {
  const max = allowedTypos(token.length);
  if (!max) return false;
  const candidates = [word, word.slice(0, token.length), word.slice(0, token.length + 1)];
  return candidates.some((w) => editDistance(token, w) <= max);
}

const splitWords = (text: string) => text.split(/[\s\-/.,&()]+/).filter(Boolean);

/**
 * How well a command matches the query; 0 means it does not match.
 * Every word of the query must appear somewhere (label or keywords). Matches in the label
 * outrank matches in keywords, word starts outrank matches in the middle of a word, and exact
 * matches outrank fuzzy ones, so a typo never pushes a correct result down.
 */
export function scoreCommand(command: Command, query: string): number {
  const q = normalize(query);
  if (!q) return 1;
  const label = normalize(command.label);
  const extra = normalize([command.group, ...(command.keywords ?? [])].join(" "));
  const labelWords = splitWords(label);
  const extraWords = splitWords(extra);
  let score = label.startsWith(q) ? 100 : 0;
  for (const token of q.split(/\s+/)) {
    if (labelWords.some((w) => w.startsWith(token))) score += 50;
    else if (label.includes(token)) score += 20;
    else if (extra.includes(token)) score += 10;
    else if (labelWords.some((w) => fuzzyMatch(token, w))) score += 5;
    else if (extraWords.some((w) => fuzzyMatch(token, w))) score += 2;
    else return 0;
  }
  return score;
}

/** Matching commands, best first; equal scores keep their original order. */
export function searchCommands(commands: Command[], query: string): Command[] {
  return commands
    .map((command, index) => ({ command, index, score: scoreCommand(command, query) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((r) => r.command);
}
