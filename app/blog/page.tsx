import Link from "next/link";
import { blogPosts } from "../data/blog";

export default function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  // ambil category dari URL (?category=design)
  const category = searchParams.category;

  // filter blog berdasarkan kategori
  const filteredBlogs = category
    ? blogPosts.filter(
        (post) =>
          post.category.toLowerCase() === category.toLowerCase()
      )
    : blogPosts;

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-6">
        Blog Posts
      </h1>

      {/* MENU FILTER KATEGORI */}
      <div className="flex space-x-4 mb-6 border-white">
        <Link
          href="/blog"
          className={`${
            !category ? " " : ""
          } text-white hover:transition-colors duration-300  hover:bg-white hover:text-black px-6 rounded`}
        >
          All
        </Link>

        <Link
          href="/blog?category=programming"
          className={`${
            category === "programming" ? "font-bold underline" : ""
          } text-white hover:transition-colors duration-300  hover:bg-white hover:text-black px-6 rounded`}
        >
          Programming
        </Link>

        <Link
          href="/blog?category=design hover:transform hover:scale-105"
          className={`${
            category === "design" ? "font-bold underline" : ""
          } text-white hover:transition-colors duration-300  hover:bg-white hover:text-black px-6 rounded`}
        >
          Design
        </Link>
      </div>

      {/* LIST BLOG */}
      <div className="space-y-6">
        {filteredBlogs.map((post) => (
          <div key={post.id} className="border border-white p-4 rounded-lg">
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-xl font-semibold text-white hover:underline">
                {post.title}
              </h2>
            </Link>

            <p className="text-white text-sm">{post.date}</p>
            <p className="mt-2 text-white">{post.excerpt}</p>
          </div>
        ))}
      </div>
    </main>
  );
}