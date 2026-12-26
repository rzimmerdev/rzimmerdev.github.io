import { Link } from "react-router-dom";
import { formatDate, getAllPosts, type PostMeta } from "@/lib/posts";
import { useTitle } from "@/lib/useTitle";

export default function ArchivesPage() {
  useTitle("Archives");
  const byYear = new Map<string, PostMeta[]>();
  for (const post of getAllPosts()) {
    const year = post.date.slice(0, 4);
    byYear.set(year, [...(byYear.get(year) ?? []), post]);
  }
  return (
    <section className="page">
      <h1>Archives</h1>
      {[...byYear].map(([year, posts]) => (
        <div key={year} className="group">
          <h2>{year}</h2>
          <ul className="archive-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <Link to={`/posts/${post.slug}/`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
