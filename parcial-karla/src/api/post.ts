import { fetcher } from "../utils/fetcher";
import type { Post, NewPost } from "../types/index";

export const getPosts = () => fetcher<Post[]>("/posts");

export const createPost = (input: NewPost) =>
  fetcher<Post>("/posts", { method: "POST", body: JSON.stringify(input) });

export const updatePost = (id: number, changes: Partial<Post>) =>
  fetcher<Post>(`/posts/${id}`, { method: "PATCH", body: JSON.stringify(changes) });

export const deletePost = (id: number) =>
  fetcher<void>(`/posts/${id}`, { method: "DELETE" });
