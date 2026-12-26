import { Link } from "react-router-dom";
import { formatDate, slugify, type PostMeta } from "@/lib/posts";

export default function PostList({ posts, excerpts = true }: { posts: PostMeta[]; excerpts?: boolean }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link className="post-title" to={`/posts/${post.slug}/`}>
            {post.title}
          </Link>
          {excerpts && post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}
          <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.categories.map((name) => (
              <Link key={name} className="chip" to={`/categories/${slugify(name)}/`}>
                {name}
              </Link>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}
