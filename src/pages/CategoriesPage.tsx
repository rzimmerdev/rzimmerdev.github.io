import { Link } from "react-router-dom";
import PostList from "@/components/PostList";
import { getCategories } from "@/lib/posts";
import { useTitle } from "@/lib/useTitle";

export default function CategoriesPage() {
  useTitle("Categories");
  return (
    <section className="page">
      <h1>Categories</h1>
      {getCategories().map(({ name, slug, posts }) => (
        <div key={slug} className="group">
          <h2>
            <Link to={`/categories/${slug}/`}>{name}</Link> <span className="count">{posts.length}</span>
          </h2>
          <PostList posts={posts} excerpts={false} />
        </div>
      ))}
    </section>
  );
}
