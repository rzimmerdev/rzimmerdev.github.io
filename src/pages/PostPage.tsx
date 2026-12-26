import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "katex/dist/katex.min.css";
import { formatDate, getPost, slugify, type Post } from "@/lib/posts";
import { useTitle } from "@/lib/useTitle";
import NotFoundPage from "./NotFoundPage";

export default function PostPage() {
  const { slug = "" } = useParams();
  const [post, setPost] = useState<Post | null | undefined>();

  useEffect(() => {
    let current = true;
    getPost(slug).then((loaded) => current && setPost(loaded ?? null));
    return () => {
      current = false;
    };
  }, [slug]);

  useTitle(post?.title);

  if (post === undefined) return null;
  if (post === null) return <NotFoundPage />;

  return (
    <div className="post-layout">
      <article className="page post">
        <header>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.categories.map((name) => (
              <Link key={name} className="chip" to={`/categories/${slugify(name)}/`}>
                {name}
              </Link>
            ))}
          </p>
        </header>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
      {post.headings.length > 0 && (
        <nav className="toc" aria-label="Table of contents">
          <p className="toc-title">Contents</p>
          <ul>
            {post.headings.map((heading) => (
              <li key={heading.id} className={heading.depth === 3 ? "toc-sub" : undefined}>
                <a href={`#${heading.id}`}>{heading.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
