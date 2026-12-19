import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <h1>404 — Book Not Found</h1>
      <p>The book you are looking for does not exist.</p>
      <Link href="/books">Back to Books</Link>
    </section>
  );
}
