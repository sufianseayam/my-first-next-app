import Link from "next/link";


const BlogPage = () => {
const blogs = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    author: "John Doe",
    date: "2026-06-20",
    category: "Web Development",
    image: "https://picsum.photos/400/250?random=1",
    description:
      "Learn the basics of Next.js, including routing, layouts, and server-side rendering.",
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    author: "Sarah Smith",
    date: "2026-06-18",
    category: "React",
    image: "https://picsum.photos/400/250?random=2",
    description:
      "A beginner-friendly guide to useState, useEffect, and other commonly used React Hooks.",
  },
  {
    id: 3,
    title: "Tailwind CSS Tips and Tricks",
    author: "Michael Brown",
    date: "2026-06-15",
    category: "CSS",
    image: "https://picsum.photos/400/250?random=3",
    description:
      "Improve your UI development workflow with these practical Tailwind CSS techniques.",
  },
  {
    id: 4,
    title: "Building Full-Stack Apps with MERN",
    author: "Emily Johnson",
    date: "2026-06-12",
    category: "MERN Stack",
    image: "https://picsum.photos/400/250?random=4",
    description:
      "Explore how MongoDB, Express.js, React, and Node.js work together to build modern applications.",
  },
];



    return (
        <div>
            <h2 className="text-3xl font-bold mb-4 p-2">Blogs</h2>
            {
                blogs.map(blog => <div key={blog.id

                }>
                    <h3 className="text-3xl font-bold mb-2">{blog.title} </h3>
                    <Link href={`/blogs/${blog.id}`}>Show details</Link>


                </div> )
            }
        </div>
    );
};

export default BlogPage;