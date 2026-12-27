let blogs = [
  {
    id: 1,
    title: "React Basics",
    author: "Abebe Kebede",
    url: "https://react.dev",
    likes: 25,
  },
  {
    id: 2,
    title: "Learning Next.js",
    author: "Hana Mohammed",
    url: "https://nextjs.org",
    likes: 40,
  },
  {
    id: 3,
    title: "JavaScript Fundamentals",
    author: "Dawit Alemu",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    likes: 15,
  },
];

export const getBlogs = () => {
  return blogs;
};

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id);
};

export const addBlog = (title: string, author: string, url: string) => {
  const newBlog = {
    id: Date.now(),
    title,
    author,
    url,
    likes: 0,
  };

  blogs.push(newBlog);

  return newBlog;
};

export const likeBlogById = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id);

  if (!blog) return;

  blog.likes += 1;
};