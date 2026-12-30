
import { db } from "../../db";
import { eq } from "drizzle-orm";
import { users } from "../../db/schema";

export const getUsers = async () => {
  return await db.select().from(users);
};

export const getUserByUsername = async (username: string) => {
  return await db.query.users.findFirst({
    where: eq(users.username, username),
    with: {
      blogs: true,
    },
  });
};
