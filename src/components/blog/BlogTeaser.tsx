import { Head } from "@/components/page/Blocks";
import { Arrow } from "@/components/ui/Icons";
import type { PostCardData } from "@/i18n/blog";
import { PostGrid } from "./PostCard";

/** "From the blog" block for the home page and service pages: internal links that help search. */
export function BlogTeaser({
  posts,
  t,
  href,
  id = "blog-teaser",
}: {
  posts: PostCardData[];
  t: { label: string; title: string; all: string };
  href: string;
  id?: string;
}) {
  if (posts.length === 0) return null;
  return (
    <section className="sec wrap" aria-labelledby={id}>
      <div className="cases-head">
        <div>
          <Head label={t.label} title={t.title} id={id} />
        </div>
        <a className="btn btn-ghost" href={href}>
          {t.all} <Arrow />
        </a>
      </div>
      <PostGrid posts={posts} />
    </section>
  );
}
