import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black text-blue-600 tracking-tight">
          BLOG.IO
        </Link>
        <div className="space-x-6 font-medium">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="text-gray-300">|</span>
          <span className="text-xs uppercase text-gray-400 tracking-widest">TS + Vite + Tailwind</span>
        </div>
      </div>
    </nav>
  );
};