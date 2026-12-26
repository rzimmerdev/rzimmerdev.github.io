import PostList from "@/components/PostList";
import { getAllPosts } from "@/lib/posts";
import { useTitle } from "@/lib/useTitle";

export default function HomePage() {
  useTitle();
  return (
    <section className="page">
      <h1 className="visually-hidden">Posts</h1>
      <PostList posts={getAllPosts()} />
    </section>
  );
}
