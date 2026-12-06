import { z } from "zod";

export const PostSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export type Post = z.infer<typeof PostSchema>;

export const NewPostSchema = PostSchema.omit({ id: true });
export type NewPost = z.infer<typeof NewPostSchema>;
