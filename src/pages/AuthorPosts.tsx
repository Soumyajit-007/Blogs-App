
import { useParams } from "react-router-dom";
import { posts } from "../data/posts";
import { BlogCard } from "../components/BlogCard";

export const AuthorPosts = () => {
  const { authorId } = useParams();
  const authorPosts = posts.filter(p => p.authorId === Number(authorId));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Posts by {authorPosts[0]?.authorName || "Author"}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {authorPosts.map(post => <BlogCard key={post.id} post={post} />)}
      </div>
    </div>
  );
};