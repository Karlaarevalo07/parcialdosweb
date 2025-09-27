import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "../pages/Home";
import NewPost from "../pages/NewPost";
import NotFound from "../pages/NotFound";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <header style={{ padding: 12, borderBottom: "1px solid #ddd" }}>
        <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link to="/">Inicio</Link>
          <Link to="/nuevo">Nuevo</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nuevo" element={<NewPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
