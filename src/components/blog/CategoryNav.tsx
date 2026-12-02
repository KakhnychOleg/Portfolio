import { blogCategories, posts } from "@/content/blog";
import type { Content } from "@/i18n/content";

export function CategoryNav({ content, current }: { content: Content; current?: string }) {
  const { t, href } = content;
  return (
    <nav className="blog-cats" aria-label={t.blog.label}>
      <a
        href={href("/blog")}
        className={`pill${current ? "" : " on"}`}
        aria-current={current ? undefined : "page"}
      >
        {t.blog.all}
      </a>
      {blogCategories
        .filter((c) => posts.some((p) => p.category === c))
        .map((c) => (
          <a
            key={c}
            href={href(`/blog/category/${c}`)}
            className={`pill${current === c ? " on" : ""}`}
            aria-current={current === c ? "page" : undefined}
          >
            {t.blog.categories[c]}
          </a>
        ))}
    </nav>
  );
}
