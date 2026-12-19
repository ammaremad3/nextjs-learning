"use client";

export default function BooksError() {
  return (
    <>
      <p role="alert">Failed to load books.</p>
      <form action="/books" method="get">
        <button>Retry</button>
      </form>
    </>
  );
}
