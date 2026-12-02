import { Marked, type Tokens } from "marked";

export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

/** URL-safe id that keeps letters of any script, so Ukrainian headings get readable anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain text of inline markdown, for heading ids and the table of contents. */
function plain(text: string): string {
  return text.replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/**
 * Renders a post body. Headings ## and ### get ids and form the table of contents; internal links
 * (starting with "/") get the locale prefix via `localize`; external links open in a new tab.
 * Post bodies are our own content, not user input, but raw HTML in them is still escaped.
 */
export function renderMarkdown(source: string, localize: (path: string) => string) {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const html = this.parser.parseInline(tokens);
        const text = plain(tokens.map((t) => t.raw).join(""));
        let id = slugify(text) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n + 1}`;
        if (depth === 2 || depth === 3) toc.push({ id, text, depth });
        const level = Math.min(Math.max(depth, 2), 4);
        return `<h${level} id="${id}">${html}</h${level}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const t = title ? ` title="${escape(title)}"` : "";
        if (href.startsWith("/")) return `<a href="${escape(localize(href))}"${t}>${text}</a>`;
        if (href.startsWith("#")) return `<a href="${escape(href)}"${t}>${text}</a>`;
        return `<a href="${escape(href)}"${t} target="_blank" rel="noopener">${text}</a>`;
      },
      // Scrollable regions must be reachable from the keyboard (WCAG 2.1.1).
      code({ text, lang }: Tokens.Code) {
        const cls = lang ? ` class="language-${escape(lang)}"` : "";
        return `<pre tabindex="0"><code${cls}>${escape(text)}</code></pre>\n`;
      },
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return escape(text);
      },
      table(token: Tokens.Table) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`);
        const rows = token.rows.map(
          (r) =>
            `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`,
        );
        return `<div class="table-wrap" tabindex="0"><table><thead><tr>${head.join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(source, { async: false });
  return { html, toc };
}

/** Minutes to read at about 220 words a minute, never less than 1. */
export function readingTime(source: string): number {
  const words = source
    .replace(/~~~[\s\S]*?~~~|```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return Math.max(1, Math.round(words.length / 220));
}
