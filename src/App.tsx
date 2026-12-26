import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "@/components/Sidebar";
import { site } from "@/lib/site";
import AboutPage from "@/pages/AboutPage";
import CvPage from "@/pages/CvPage";
import NotFoundPage from "@/pages/NotFoundPage";
// import ArchivesPage from "@/pages/ArchivesPage";
// import CategoriesPage from "@/pages/CategoriesPage";
// import CategoryPage from "@/pages/CategoryPage";
// import HomePage from "@/pages/HomePage";
// import PostPage from "@/pages/PostPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Sidebar />
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} <a href={site.github}>{site.author}</a>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/about/" replace />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="cv" element={<CvPage />} />
        {/* <Route index element={<HomePage />} /> */}
        {/* <Route path="posts/:slug" element={<PostPage />} /> */}
        {/* <Route path="categories" element={<CategoriesPage />} /> */}
        {/* <Route path="categories/:category" element={<CategoryPage />} /> */}
        {/* <Route path="archives" element={<ArchivesPage />} /> */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
