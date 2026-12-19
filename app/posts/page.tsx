import { getPosts } from "@/services/posts.service";

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <>
      <h1>Posts</h1>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
    </>
  );
}
