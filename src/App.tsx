import { useState, useMemo } from "react";
import Chat from "./components/layout/Chat";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import AboutPage from "./pages/AboutPage";
import Home from "./pages/Home";
import PropertiesPage from "./pages/PropertiesPage";
import ServicesPage from "./pages/ServicesPage";
import type { PublicPage } from "./types";

export default function App() {
  const [page, setPage] = useState<PublicPage>("home");
  const go = (p: PublicPage) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const content = useMemo(() => {
    if (page === "services") return <ServicesPage />;
    if (page === "properties") return <PropertiesPage />;
    if (page === "about") return <AboutPage />;
    return <Home go={go} />;
  }, [page]);
  return (
    <div>
      <Header page={page} go={go} />
      {content}
      <Footer go={go} />
      <Chat />
    </div>
  );
}
