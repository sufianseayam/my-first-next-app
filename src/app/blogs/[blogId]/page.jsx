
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

const BlogDetail = async({params}) => {
const {blogId} =await params
const blog=blogs.find(blog=> blog.id===parseInt(blogId)
)
console.log('show mw blog',blog);
    return (
        <div>
            <h3 className='text-2xl '>blog detail coming soon</h3>
            {blog && <div>
               <h2 className="text-3xl font-bold mb-2 p-4">{blog.title}</h2>
               <p className="text-2xl font-bold p-2"> {blog.author}</p>
                
                </div>}
        </div>
    );
};

export default BlogDetail;