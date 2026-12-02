/** Fills `{name}` placeholders: fmt("Show {n} more", { n: 6 }) → "Show 6 more". */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
