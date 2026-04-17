import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.tsx";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="text-center py-10 text-gray-400 border-t mt-auto">
        &copy; 2026 My Vite Blog
      </footer>
    </div>
  );
};