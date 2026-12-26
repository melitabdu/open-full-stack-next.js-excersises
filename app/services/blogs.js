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

export const addBlog = (title, author, url) => {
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