const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface FeedItem {
  title: string;
  description: string;
  url: string;
  date: string;
  category: string;
}

/** RSS 2.0 document. Dates are ISO YYYY-MM-DD and become RFC 822. */
export function rssFeed(f: {
  title: string;
  description: string;
  url: string;
  self: string;
  language: string;
  items: FeedItem[];
}): string {
  const items = f.items
    .map(
      (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.url)}</link>
      <guid isPermaLink="true">${esc(i.url)}</guid>
      <description>${esc(i.description)}</description>
      <category>${esc(i.category)}</category>
      <pubDate>${new Date(`${i.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(f.title)}</title>
    <link>${esc(f.url)}</link>
    <description>${esc(f.description)}</description>
    <language>${f.language}</language>
    <atom:link href="${esc(f.self)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}
