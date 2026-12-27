import { notFound } from "next/navigation";
import { getBlogById } from "../../services/blogs";
export const instant = false
const BlogPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const blog = getBlogById(Number(id));

  if (!blog) {
    notFound();
  }

  return (
    <div>
      <h1>{blog.title}</h1>

      <p>Author: {blog.author}</p>

      <p>
        URL: <a href={blog.url}>{blog.url}</a>
      </p>

      <p>Likes: {blog.likes}</p>
    </div>
  );
};

export default BlogPage;