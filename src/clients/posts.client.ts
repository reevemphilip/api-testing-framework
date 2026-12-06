import type { APIRequestContext, APIResponse } from "@playwright/test";
import { z } from "zod";
import type { NewPost, Post } from "../types/post.types";
import { PostSchema } from "../types/post.types";

export type ApiResult<T> = {
  status: number;
  data: T | undefined;
};

export class PostsClient {
  constructor(private readonly request: APIRequestContext) {}

  private async readResponse<T>(
    response: APIResponse,
    schema: z.ZodType<T>,
  ): Promise<ApiResult<T>> {
    if (!response.ok()) {
      return {
        status: response.status(),
        data: undefined,
      };
    }

    return {
      status: response.status(),
      data: schema.parse(await response.json()),
    };
  }

  async getPosts(): Promise<ApiResult<Post[]>> {
    const response = await this.request.get("/posts");
    return this.readResponse(response, z.array(PostSchema));
  }

  async getPost(id: number): Promise<ApiResult<Post>> {
    const response = await this.request.get(`/posts/${id}`);
    return this.readResponse(response, PostSchema);
  }

  async createPost(post: NewPost): Promise<ApiResult<Post>> {
    const response = await this.request.post("/posts", { data: post });
    return this.readResponse(response, PostSchema);
  }

  async updatePost(post: Post): Promise<ApiResult<Post>> {
    const response = await this.request.put(`/posts/${post.id}`, {
      data: post,
    });
    return this.readResponse(response, PostSchema);
  }

  async patchPost(
    id: number,
    updates: Partial<NewPost>,
  ): Promise<ApiResult<Post>> {
    const response = await this.request.patch(`/posts/${id}`, {
      data: updates,
    });
    return this.readResponse(response, PostSchema);
  }

  async deletePost(id: number): Promise<ApiResult<unknown>> {
    const response = await this.request.delete(`/posts/${id}`);
    return this.readResponse(response, z.unknown());
  }
}
