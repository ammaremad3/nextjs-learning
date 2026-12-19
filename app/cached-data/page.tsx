import { cacheLife } from "next/cache";
import { getPostById } from "@/services/posts.service";

async function getCachedPost() {
  "use cache";
  cacheLife({ revalidate: 60 });
  const post = await getPostById(1);
  return { post, time: new Date().toISOString() };
}

export default async function CachedPage() {
  const { post, time } = await getCachedPost();

  return (
    <>
      <h1>Cached data</h1>
      <p>Fetched at {time}</p>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </>
  );
}
