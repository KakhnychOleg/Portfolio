/** What a command does when it runs. Links navigate; actions are handled by the palette. */
export type CommandAction = "copy-email" | "switch-language";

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
 * How well a command matches the query; 0 means it does not match.
 * Every word of the query must appear somewhere (label or keywords). Matches in the label
 * outrank matches in keywords, and word starts outrank matches in the middle of a word.
 */
export function scoreCommand(command: Command, query: string): number {
  const q = normalize(query);
  if (!q) return 1;
  const label = normalize(command.label);
  const extra = normalize([command.group, ...(command.keywords ?? [])].join(" "));
  const labelWords = label.split(/[\s\-/.,&()]+/);
  let score = label.startsWith(q) ? 100 : 0;
  for (const token of q.split(/\s+/)) {
    if (labelWords.some((w) => w.startsWith(token))) score += 50;
    else if (label.includes(token)) score += 20;
    else if (extra.includes(token)) score += 10;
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
