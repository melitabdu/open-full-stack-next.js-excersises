import { getBlogs } from "../services/blogs";
import Link from "next/link";

export default function Blogs() {
  const blogs = getBlogs();

  // Sort blogs by likes in descending order
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes);

  return (
    <div>
      <h1>Blogs</h1>

      <Link href="/blogs/new">Create New Blog</Link>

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
    </div>
  );
}