import { expect } from "@playwright/test";
import type { Post } from "../types/post.types";

export function validatePost(post: unknown): asserts post is Post {
  expect(post).toHaveProperty("id");
  expect(post).toHaveProperty("userId");
  expect(post).toHaveProperty("title");
  expect(post).toHaveProperty("body");

  expect((post as Record<string, unknown>).id).toEqual(expect.any(Number));
  expect((post as Record<string, unknown>).userId).toEqual(expect.any(Number));
  expect((post as Record<string, unknown>).title).toEqual(expect.any(String));
  expect((post as Record<string, unknown>).body).toEqual(expect.any(String));
}
