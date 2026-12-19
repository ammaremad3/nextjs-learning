import Link from "next/link";

export default function StudentNotFound() {
  return (
    <>
      <h1>404</h1>
      <h2>Student Not Found</h2>
      <p>The requested student does not exist.</p>
      <Link href="/">Back to Home</Link>
    </>
  );
}
