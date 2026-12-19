import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookById } from "@/services/books.service";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function BookDetailsPage({ params }: Props) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const bookId = Number(id);

  const book = await getBookById(bookId);
  if (!book) {
    notFound();
  }

  return (
    <section>
      <Link href="/books">← Back to Books</Link>
      <p>Book #{book.id}</p>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
    </section>
  );
}
