import { getPosts } from "@/services/posts.service";
import PostManager from "@/components/PostManager";

export default async function CrudPage() {
  const posts = await getPosts();

  return (
    <section>
      <h1>Posts CRUD Manager</h1>
      <PostManager initialPosts={posts} />
    </section>
  );
}
