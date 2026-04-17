// BlogDetail.tsx
import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";

export const BlogDetail = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <div className="text-center py-10">Post not found</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-500 mb-8 italic">Published on {post.date} by {post.authorName}</p>
      <div className="prose lg:prose-xl">{post.content}</div>
      <Link to="/" className="block mt-10 text-blue-600">← Back to Home</Link>
    </div>
  );
};