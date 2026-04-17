import { useSearchParams } from "react-router-dom";
import { posts } from "../data/posts.ts";
import { BlogCard } from "../components/BlogCard.tsx";

export const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get("sort") || "asc";

  const sortedPosts = [...posts].sort((a, b) => {
    return sortOrder === "asc" 
      ? a.title.localeCompare(b.title) 
      : b.title.localeCompare(a.title);
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Latest Posts</h1>
        <select 
          value={sortOrder} 
          onChange={(e) => setSearchParams({ sort: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="asc">Sort A-Z</option>
          <option value="desc">Sort Z-A</option>
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sortedPosts.map(post => <BlogCard key={post.id} post={post} />)}
      </div>
    </div>
  );
};