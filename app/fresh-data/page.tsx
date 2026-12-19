import { getPostById } from "@/services/posts.service";

export default async function FreshPage() {
  const post = await getPostById(1);

  return (
    <>
      <h1>Fresh data</h1>
      <p>Fetched at {new Date().toISOString()}</p>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </>
  );
}
