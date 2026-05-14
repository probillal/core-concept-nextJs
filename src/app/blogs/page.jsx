import Link from "next/link";

const BlogsPage = () => {
  const blogs = [
    {
      id: 1,
      title: "Getting Started with Next.js 16",
      slug: "getting-started-with-nextjs-16",
      author: "S M Billal Hossain",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      publishedDate: "2026-05-10",
      readTime: "5 min read",
      description:
        "Learn the basics of Next.js 16, including App Router, layouts, and modern React features.",
      tags: ["Next.js", "React", "Frontend"],
    },
    {
      id: 2,
      title: "Understanding TypeScript for Beginners",
      slug: "understanding-typescript-for-beginners",
      author: "S M Billal Hossain",
      category: "Programming",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      publishedDate: "2026-05-08",
      readTime: "7 min read",
      description:
        "A beginner-friendly introduction to TypeScript and how it improves JavaScript development.",
      tags: ["TypeScript", "JavaScript", "Coding"],
    },
    {
      id: 3,
      title: "How to Deploy a Next.js App on Vercel",
      slug: "deploy-nextjs-app-on-vercel",
      author: "S M Billal Hossain",
      category: "Deployment",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      publishedDate: "2026-05-05",
      readTime: "6 min read",
      description:
        "Step-by-step guide to deploying your Next.js application using Vercel and GitHub integration.",
      tags: ["Vercel", "Deployment", "Next.js"],
    },
    {
      id: 4,
      title: "Top 10 VS Code Extensions for Developers",
      slug: "top-vscode-extensions-for-developers",
      author: "S M Billal Hossain",
      category: "Tools",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      publishedDate: "2026-05-01",
      readTime: "4 min read",
      description:
        "Boost your productivity with these must-have VS Code extensions for modern web development.",
      tags: ["VS Code", "Developer Tools", "Productivity"],
    },
  ];
  return (
    <div>
      <h2>Blogs</h2>
      {blogs.map((blog) => (
        <div key={blog.id}>
          <h2 className="text-5xl text-red-600 my-5">{blog.title}</h2>
          <Link
            className="py-2 px-3 bg-amber-300 rounded-md"
            href={`/blogs/${blog.id}`}
          >
            Show Details
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BlogsPage;
