import type{ BlogPost } from "../types/blog";

export const posts: BlogPost[] = [
  { id: 1, title: "React for Beginners", content: "Full content here...", authorId: 101, authorName: "Jane Doe", date: "2023-10-01" },
  { id: 2, title: "Tailwind vs CSS", content: "Tailwind is utility-first...", authorId: 102, authorName: "John Smith", date: "2023-10-05" },
  { id: 3, title: "TypeScript Mastery", content: "Static typing is great...", authorId: 101, authorName: "Jane Doe", date: "2023-10-12" },
];