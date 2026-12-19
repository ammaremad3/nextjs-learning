import Link from "next/link";
import { getBooks } from "@/services/books.service";

export default async function BooksPage({ searchParams }: PageProps<"/books">) {
  const { state } = await searchParams;
  const books = await getBooks(typeof state === "string" ? state : undefined);

  return (
    <>
      <h1>Books</h1>
      {books.length === 0 && <p>No books found</p>}
      {books.map((book) => (
        <p key={book.id}>
          <Link href={"/books/" + book.id}>{book.title}</Link> by {book.author}
        </p>
      ))}
    </>
  );
}
