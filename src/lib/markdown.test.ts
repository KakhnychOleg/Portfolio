import { describe, expect, it } from "vitest";
import { readingTime, renderMarkdown, slugify } from "./markdown";

const localize = (p: string) => `/ua${p}`;

describe("renderMarkdown", () => {
  it("builds ids and a table of contents from ## and ### headings", () => {
    const { html, toc } = renderMarkdown(
      "## Why it matters\n\ntext\n\n### Під капотом\n\n## Why it matters",
      localize,
    );
    expect(toc).toEqual([
      { id: "why-it-matters", text: "Why it matters", depth: 2 },
      { id: "під-капотом", text: "Під капотом", depth: 3 },
      { id: "why-it-matters-2", text: "Why it matters", depth: 2 },
    ]);
    expect(html).toContain('<h2 id="why-it-matters">');
  });

  it("localizes internal links and opens external ones in a new tab", () => {
    const { html } = renderMarkdown("[a](/services/bug-fixing) [b](https://web.dev/)", localize);
    expect(html).toContain('href="/ua/services/bug-fixing"');
    expect(html).toContain('href="https://web.dev/" target="_blank" rel="noopener"');
  });

  it("makes code blocks keyboard-focusable and escapes them", () => {
    const { html } = renderMarkdown("~~~html\n<b>x</b>\n~~~", localize);
    expect(html).toContain('<pre tabindex="0"><code class="language-html">&lt;b&gt;x&lt;/b&gt;');
  });

  it("escapes raw HTML", () => {
    const { html } = renderMarkdown('<script>alert("x")</script>', localize);
    expect(html).not.toContain("<script>");
  });
});

describe("helpers", () => {
  it("slugifies any script", () => {
    expect(slugify("Core Web Vitals: LCP & INP")).toBe("core-web-vitals-lcp-inp");
  });
  it("estimates reading time", () => {
    expect(readingTime("word ".repeat(440))).toBe(2);
    expect(readingTime("short")).toBe(1);
  });
});
