"use client";
import { useState } from "react";
import type { Post } from "@/types/post";
import { createPost, updatePost, deletePost } from "@/services/posts.service";

interface Props {
  initialPosts: Post[];
}

export default function PostManager({ initialPosts }: Props) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isBusy = isSubmitting || deletingId !== null;

  function handleEdit(post: Post) {
    setEditingId(post.id);
    setTitle(post.title);
    setBody(post.body);
    setError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setTitle("");
    setBody("");
    setError("");
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      `Are you sure you want to delete Post #${id}?`,
    );
    if (!confirmed) return;
    setError("");
    setDeletingId(id);
    try {
      if (id > 0) await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Please fill in both title and body.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    const data = { title: title.trim(), body: body.trim() };
    try {
      if (editingId !== null) {
        const changes =
          editingId < 0 ? data : await updatePost(editingId, data);
        setPosts(
          posts.map((post) =>
            post.id === editingId ? { ...post, ...changes } : post,
          ),
        );
        setEditingId(null);
      } else {
        const post = await createPost({ ...data, userId: 1 });
        const localId = Math.min(0, ...posts.map((post) => post.id)) - 1;
        setPosts([{ ...post, id: localId }, ...posts]);
      }
      setTitle("");
      setBody("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : editingId !== null
            ? "Failed to update post."
            : "Failed to create post.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <p>Changes are simulated and disappear on reload.</p>
      <form onSubmit={handleSubmit}>
        <h2>{editingId !== null ? "Edit Post" : "Create New Post"}</h2>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
          disabled={isBusy}
        />
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your post content..."
          disabled={isBusy}
        />
        {error && <p>{error}</p>}
        <button type="submit" disabled={isBusy}>
          {isSubmitting
            ? "Saving..."
            : editingId !== null
              ? "Update Post"
              : "Create Post"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={handleCancelEdit} disabled={isBusy}>
            Cancel
          </button>
        )}
      </form>
      <p>Total Posts: {posts.length}</p>
      {posts.map((post) => {
        const isDeletingThis = deletingId === post.id;
        return (
          <article key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button
              type="button"
              onClick={() => handleEdit(post)}
              disabled={isBusy}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => handleDelete(post.id)}
              disabled={isBusy}
            >
              {isDeletingThis ? "Deleting..." : "Delete"}
            </button>
          </article>
        );
      })}
    </>
  );
}
