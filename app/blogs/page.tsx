
import { getBlogs } from "../services/blogs";
import Link from "next/link";

export const instant = false;

export default async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;

  const allBlogs = await getBlogs();

  const filteredBlogs = filter
    ? allBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(filter.toLowerCase())
      )
    : allBlogs;

  const sortedBlogs = [...filteredBlogs].sort(
    (a, b) => b.likes - a.likes
  );

  return (
    <div>
      <h1>Blogs</h1>

      <Link href="/blogs/new">Create New Blog</Link>

      <form action="/blogs" method="GET">
        <input
          type="text"
          name="filter"
          placeholder="Search blogs by title..."
          defaultValue={filter || ""}
        />

        <button type="submit">Search</button>
      </form>

      {sortedBlogs.map((blog) => (
        <div key={blog.id}>
          <h2>
            <Link href={`/blogs/${blog.id}`}>
              {blog.title}
            </Link>
          </h2>

          <p>Author: {blog.author}</p>

          <p>
            URL: <a href={blog.url}>{blog.url}</a>
          </p>

          <p>Likes: {blog.likes}</p>
        </div>
      ))}

      {sortedBlogs.length === 0 && (
        <p>No blogs found matching "{filter}".</p>
      )}
    </div>
  );
}
