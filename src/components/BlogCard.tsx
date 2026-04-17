import { Link } from "react-router-dom";
import type { BlogPost } from "../types/blog";

export const BlogCard = ({ post }: { post: BlogPost }) => (
  <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
    <h2 className="text-xl font-bold mb-2">{post.title}</h2>
    <p className="text-gray-600 mb-4">By {post.authorName}</p>
    <div className="flex gap-4">
      <Link to={`/blog/${post.id}`} className="text-blue-600 hover:underline">View Details</Link>
      <Link to={`/author/${post.authorId}`} className="text-gray-500 hover:underline text-sm italic">More by author</Link>
    </div>
  </div>
);