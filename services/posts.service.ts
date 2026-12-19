import type { Post } from "@/types/post";

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/posts";

export async function getPosts(): Promise<Post[]> {
  const response = await fetch(API_URL, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
}

export async function getPostById(id: number): Promise<Post> {
  const response = await fetch(`${API_URL}/${id}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch post with id ${id}`);
  }

  return response.json();
}

export async function createPost(data: Omit<Post, "id">): Promise<Post> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create post");
  }

  return response.json();
}

export async function updatePost(
  id: number,
  data: Partial<Omit<Post, "id">>,
): Promise<Post> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to update post with id ${id}`);
  }

  return response.json();
}

export async function deletePost(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete post with id ${id}`);
  }
}
