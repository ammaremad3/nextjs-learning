import { getPosts } from "@/services/posts.service";

async function getComments(): Promise<{ id: number }[]> {
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/comments", {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Failed to load comments");
  return response.json();
}

export default async function ParallelFetchingPage() {
  const [posts, comments] = await Promise.all([getPosts(), getComments()]);

  return (
    <>
      <h1>Parallel fetching</h1>
      <p>Posts: {posts.length}</p>
      <p>Comments: {comments.length}</p>
    </>
  );
}
