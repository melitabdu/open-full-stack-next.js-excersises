
import { db } from "../../db/index";
import { blogs } from "../../db/schema";
import { eq, sql } from "drizzle-orm";

export const getBlogs = async () => {
  return await db.select().from(blogs);
};

export const getBlogById = async (id: number) => {
  const result = await db
    .select()
    .from(blogs)
    .where(eq(blogs.id, id));

  return result[0];
};

export const addBlog = async (
  title: string,
  author: string,
  url: string
) => {
  const result = await db
    .insert(blogs)
    .values({
      title,
      author,
      url,
      likes: 0,
    })
    .returning();

  return result[0];
};

export const likeBlogById = async (id: number) => {
  const result = await db
    .update(blogs)
    .set({
      likes: sql`${blogs.likes} + 1`,
    })
    .where(eq(blogs.id, id))
    .returning();

  return result[0];
};
