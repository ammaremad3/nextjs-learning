import type { Book } from "@/types/book";

const mockBooks: Book[] = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  { id: 3, title: "Design Patterns", author: "Erich Gamma" },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks(state?: string): Promise<Book[]> {
  await delay(2000);

  if (state === "error") {
    throw new Error("Failed to fetch books");
  }

  if (state === "empty") {
    return [];
  }

  return mockBooks;
}

export async function getBookById(id: number): Promise<Book | undefined> {
  await delay(1000);
  return mockBooks.find((book) => book.id === id);
}
