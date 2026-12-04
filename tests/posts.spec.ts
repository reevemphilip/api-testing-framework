import { expect, test } from "@playwright/test";
import { validatePost } from "../src/validators/post.validator";

test("GET /posts returns a list of posts", async ({ request }) => {
  const response = await request.get("/posts");

  expect(response.status()).toBe(200);

  const posts = await response.json();

  console.log("API Response:", JSON.stringify(posts[0], null, 2));

  expect(Array.isArray(posts)).toBe(true);
  expect(posts.length).toBeGreaterThan(0);

  const firstPost = posts[0];

  validatePost(firstPost);

  expect(firstPost.id).toBe(1);
});

test("GET /posts/9999 returns 404 for a missing post", async ({ request }) => {
  const response = await request.get("/posts/9999");

  expect(response.status()).toBe(404);
});

test("GET /posts/1 returns a single post", async ({ request }) => {
  const response = await request.get("/posts/1");

  expect(response.status()).toBe(200);

  const post = await response.json();

  console.log("Single Post Response:", JSON.stringify(post, null, 2));

  validatePost(post);

  expect(post.id).toBe(1);
});

test("DELETE /posts/1 returns a successful response", async ({ request }) => {
  const response = await request.delete("/posts/1");

  console.log("DELETE Status:", response.status());
  console.log("DELETE Response:", await response.json());

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({});
});

test("POST /posts creates a new post", async ({ request }) => {
  const newPost = {
    title: "API Testing with Playwright",
    body: "Learning to validate API requests and responses.",
    userId: 1,
  };

  const response = await request.post("/posts", {
    data: newPost,
  });

  expect(response.status()).toBe(201);

  const createdPost = await response.json();

  console.log("POST Response:", JSON.stringify(createdPost, null, 2));

  validatePost(createdPost);

  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);
  expect(createdPost.userId).toBe(newPost.userId);
  expect(createdPost.id).toBeGreaterThan(0);
});

test("PUT /posts/1 updates a post", async ({ request }) => {
  const updatedPost = {
    id: 1,
    title: "Updated API Testing Title",
    body: "Testing a full resource update with PUT.",
    userId: 1,
  };

  const response = await request.put("/posts/1", {
    data: updatedPost,
  });

  expect(response.status()).toBe(200);

  const returnedPost = await response.json();

  console.log("PUT Response:", JSON.stringify(returnedPost, null, 2));

  validatePost(returnedPost);

  expect(returnedPost.id).toBe(updatedPost.id);
  expect(returnedPost.title).toBe(updatedPost.title);
  expect(returnedPost.body).toBe(updatedPost.body);
  expect(returnedPost.userId).toBe(updatedPost.userId);
});

test("PATCH /posts/1 partially updates a post", async ({ request }) => {
  const originalResponse = await request.get("/posts/1");

  expect(originalResponse.status()).toBe(200);

  const originalPost = await originalResponse.json();

  validatePost(originalPost);

  const patchData = {
    title: "Partially Updated API Testing Title",
  };

  const response = await request.patch("/posts/1", {
    data: patchData,
  });

  expect(response.status()).toBe(200);

  const returnedPost = await response.json();

  validatePost(returnedPost);

  expect(returnedPost.id).toBe(originalPost.id);
  expect(returnedPost.title).toBe(patchData.title);
  expect(returnedPost.body).toBe(originalPost.body);
  expect(returnedPost.userId).toBe(originalPost.userId);
});
