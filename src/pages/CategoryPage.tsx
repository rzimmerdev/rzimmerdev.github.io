import { useParams } from "react-router-dom";
import PostList from "@/components/PostList";
import { getCategories } from "@/lib/posts";
import { useTitle } from "@/lib/useTitle";
import NotFoundPage from "./NotFoundPage";

export default function CategoryPage() {
  const { category: slug } = useParams();
  const category = getCategories().find((candidate) => candidate.slug === slug);
  useTitle(category && `Category: ${category.name}`);

  if (!category) return <NotFoundPage />;
  return (
    <section className="page">
      <h1>{category.name}</h1>
      <PostList posts={category.posts} />
    </section>
  );
}
