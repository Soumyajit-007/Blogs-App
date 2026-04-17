import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout.tsx";
import { Home } from "./pages/Home";
import { BlogDetail } from "./pages/BlogDetail";
import { AuthorPosts } from "./pages/AuthorPosts";
import { NotFound } from "./pages/NotFound.tsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog/:id" element={<BlogDetail />} />
          <Route path="author/:authorId" element={<AuthorPosts />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;