import { describe, expect, it } from "vitest";
import { rssFeed } from "./rss";

describe("rssFeed", () => {
  it("escapes text and formats dates", () => {
    const xml = rssFeed({
      title: "Blog & notes",
      description: "d",
      url: "https://x.dev/blog",
      self: "https://x.dev/blog/feed.xml",
      language: "en",
      items: [
        {
          title: "A <b>",
          description: "d",
          url: "https://x.dev/blog/a",
          date: "2026-11-27",
          category: "SEO",
        },
      ],
    });
    expect(xml).toContain("<title>Blog &amp; notes</title>");
    expect(xml).toContain("<title>A &lt;b&gt;</title>");
    expect(xml).toContain("<pubDate>Fri, 27 Nov 2026 00:00:00 GMT</pubDate>");
  });
});
