import type { PostCardData } from "@/i18n/blog";

/** A post card with a generated cover: no stock images, one pattern per category. */
export function PostCard({ post, featured }: { post: PostCardData; featured?: boolean }) {
  return (
    <article className={`post-card${featured ? " featured" : ""}`}>
      <a
        href={post.href}
        className="post-cover"
        data-cat={post.category}
        aria-hidden="true"
        tabIndex={-1}
      >
        <span>{post.categoryLabel}</span>
      </a>
      <div className="post-body">
        <p className="post-meta">
          <span className="pill">{post.categoryLabel}</span>
          <time dateTime={post.date}>{post.dateLabel}</time>
          <span>{post.minutes}</span>
        </p>
        <h3>
          <a href={post.href}>{post.title}</a>
        </h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}

export function PostGrid({ posts }: { posts: PostCardData[] }) {
  return (
    <div className="post-grid">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
