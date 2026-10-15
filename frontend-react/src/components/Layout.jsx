import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Footer from "./Footer.jsx";
import Sidebar from "./Sidebar.jsx";

/** La cornice di tutte le pagine: sidebar a sinistra, pagina e footer a destra */
export default function Layout() {
  const { pathname } = useLocation();

  // Cambiando pagina si riparte dall'alto, come in un sito normale
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Sidebar />
      <div className="page">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}
