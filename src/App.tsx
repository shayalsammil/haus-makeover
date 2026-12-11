import { useState, useMemo, useRef, useLayoutEffect } from "react";
import Chat from "./components/layout/Chat";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import useScrollReveal from "./hooks/useScrollReveal";
import AboutPage from "./pages/AboutPage";
import Home from "./pages/Home";
import PropertiesPage from "./pages/PropertiesPage";
import ServicesPage from "./pages/ServicesPage";
import type { PublicPage } from "./types";

export default function App() {
  const [page, setPage] = useState<PublicPage>("home");
  const go = (p: PublicPage) => {
    setPage(p);
    // Same page clicked again: no re-render happens, so scroll up here.
    if (p === page) window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // New page: jump to the top before it paints, so the visitor always starts at
  // the top and the scroll-reveal triggers are measured from there.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);
  const content = useMemo(() => {
    if (page === "services") return <ServicesPage />;
    if (page === "properties") return <PropertiesPage />;
    if (page === "about") return <AboutPage />;
    return <Home go={go} />;
  }, [page]);
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollReveal(contentRef, [page]);
  return (
    <div>
      <Header page={page} go={go} />
      <div ref={contentRef}>{content}</div>
      <Footer go={go} />
      <Chat />
    </div>
  );
}
