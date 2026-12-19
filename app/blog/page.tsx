import Link from "next/link";
import { redirect } from "next/navigation";
import { getPosts } from "@/services/posts.service";

interface Props {
  searchParams: Promise<{
    page?: string | string[];
  }>;
}

const POSTS_PER_PAGE = 10;

export default async function BlogPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Number(page ?? 1);
  if (
    page !== undefined &&
    (typeof page !== "string" || !/^[1-9]\d*$/.test(page))
  )
    redirect("/blog?page=1");
  const posts = await getPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  if (currentPage > totalPages) redirect("/blog?page=" + totalPages);
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <section>
      <h1>Blog</h1>
      <p>
        Page {currentPage} of {totalPages}
      </p>
      {posts.slice(start, start + POSTS_PER_PAGE).map((post) => (
        <article key={post.id}>
          <span>Post #{post.id}</span>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
      <nav>
        {hasPrevious ? (
          <Link href={`/blog?page=${currentPage - 1}`}>Previous</Link>
        ) : (
          <span>Previous</span>
        )}
        <span>
          {currentPage} / {totalPages}
        </span>
        {hasNext ? (
          <Link href={`/blog?page=${currentPage + 1}`}>Next</Link>
        ) : (
          <span>Next</span>
        )}
      </nav>
    </section>
  );
}
