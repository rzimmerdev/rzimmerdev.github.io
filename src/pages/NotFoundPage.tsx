import { Link } from "react-router-dom";
import { useTitle } from "@/lib/useTitle";

export default function NotFoundPage() {
  useTitle("Not found");
  return (
    <section className="page">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <p>
        <Link to="/about/">Back to About</Link>
      </p>
    </section>
  );
}
