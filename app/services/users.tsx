
import { db } from "../../db/index";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

export const getUsers = async () => {
  return await db.select().from(users);
};
export const getUserById = async (id: number) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.id, id));

  return result[0];
};