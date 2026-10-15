import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import ArticlePage from "./pages/ArticlePage.jsx";
import EditorPage from "./pages/EditorPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Le pagine del blog: ogni URL mostra un componente dentro il Layout
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="articoli/:slug" element={<ArticlePage />} />
        <Route path="gestione" element={<AdminPage />} />
        <Route path="gestione/nuovo" element={<EditorPage />} />
        <Route path="gestione/:slug" element={<EditorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
