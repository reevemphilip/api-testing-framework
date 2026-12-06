import type { NewPost, Post } from "../types/post.types";

export function buildNewPost(overrides: Partial<NewPost> = {}): NewPost {
  return {
    title: "API Testing with Playwright",
    body: "Learning to validate API requests and responses.",
    userId: 1,
    ...overrides,
  };
}

export function buildPost(overrides: Partial<Post> = {}): Post {
  return {
    id: 1,
    ...buildNewPost(overrides),
    ...overrides,
  };
}
