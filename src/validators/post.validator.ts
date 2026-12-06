import type { Post } from "../types/post.types";
import { PostSchema } from "../types/post.types";

export function validatePost(post: unknown): asserts post is Post {
  PostSchema.parse(post);
}
