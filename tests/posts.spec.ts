import { expect, test } from "@playwright/test";
import { PostsClient } from "../src/clients/posts.client";
import { buildNewPost, buildPost } from "../src/data/post.builder";
import { validatePost } from "../src/validators/post.validator";

test("GET /posts returns a list of posts", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const result = await postsClient.getPosts();

  expect(result.status).toBe(200);

  const posts = result.data;

  if (!posts) {
    throw new Error("Expected the posts response to contain data");
  }

  expect(Array.isArray(posts)).toBe(true);
  expect(posts.length).toBeGreaterThan(0);

  // console.log("API Response:", JSON.stringify(posts[0], null, 2));

  const firstPost = posts[0];

  validatePost(firstPost);

  expect(firstPost.id).toBe(1);
});

test("GET /posts/9999 returns 404 for a missing post", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const result = await postsClient.getPost(9999);

  expect(result.status).toBe(404);
  expect(result.data).toBeUndefined();
});

test("GET /posts/1 returns a single post", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const result = await postsClient.getPost(1);

  expect(result.status).toBe(200);

  const post = result.data;

  // console.log("Single Post Response:", JSON.stringify(post, null, 2));

  validatePost(post);

  expect(post.id).toBe(1);
});

test("DELETE /posts/1 returns a successful response", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const result = await postsClient.deletePost(1);

  // console.log("DELETE Status:", result.status);
  // console.log("DELETE Response:", result.data);

  expect(result.status).toBe(200);
  expect(await result.data).toEqual({});
});

test("POST /posts creates a new post", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const newPost = buildNewPost();

  const result = await postsClient.createPost(newPost);

  expect(result.status).toBe(201);

  const createdPost = result.data;

  // console.log("POST Response:", JSON.stringify(createdPost, null, 2));

  validatePost(createdPost);

  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);
  expect(createdPost.userId).toBe(newPost.userId);
  expect(createdPost.id).toBeGreaterThan(0);
});

test("PUT /posts/1 updates a post", async ({ request }) => {
  const postsClient = new PostsClient(request);
  const updatedPost = buildPost({
    title: "Updated API Testing Title",
    body: "Testing a full resource update with PUT.",
  });

  const result = await postsClient.updatePost(updatedPost);

  expect(result.status).toBe(200);

  const returnedPost = result.data;

  // console.log("PUT Response:", JSON.stringify(returnedPost, null, 2));

  validatePost(returnedPost);

  expect(returnedPost.id).toBe(updatedPost.id);
  expect(returnedPost.title).toBe(updatedPost.title);
  expect(returnedPost.body).toBe(updatedPost.body);
  expect(returnedPost.userId).toBe(updatedPost.userId);
});

test("PATCH /posts/1 partially updates a post", async ({ request }) => {
  const postsClient = new PostsClient(request);

  const originalResult = await postsClient.getPost(1);

  expect(originalResult.status).toBe(200);

  const originalPost = originalResult.data;

  validatePost(originalPost);

  const patchData = {
    title: "Partially Updated API Testing Title",
  };

  const result = await postsClient.patchPost(1, patchData);

  expect(result.status).toBe(200);

  const returnedPost = result.data;

  validatePost(returnedPost);

  expect(returnedPost.id).toBe(originalPost.id);
  expect(returnedPost.title).toBe(patchData.title);
  expect(returnedPost.body).toBe(originalPost.body);
  expect(returnedPost.userId).toBe(originalPost.userId);
});

test("post validator rejects invalid post data", () => {
  expect(() =>
    validatePost({
      id: "not a number",
      userId: 1,
      title: "Example title",
      body: "Example body",
    }),
  ).toThrow();
});
