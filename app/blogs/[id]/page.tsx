
import { notFound } from "next/navigation";
import Link from "next/link";
import { getUserByUsername } from "../../services/users";

export const instant = false;

export default async function UserPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const user = await getUserByUsername(username);

  if (!user) {
    notFound();
  }

  return (
    <div>
      <h1>{user.name}</h1>

      <h2>Added blogs</h2>

      {user.blogs.map((blog) => (
        <div key={blog.id}>
          <Link href={`/blogs/${blog.id}`}>
            {blog.title}
          </Link>
        </div>
      ))}
    </div>
  );
}
