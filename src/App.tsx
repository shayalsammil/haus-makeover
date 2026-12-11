import { useState, useMemo, useRef, useLayoutEffect, useEffect } from "react";
import Chat from "./components/layout/Chat";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import useScrollReveal from "./hooks/useScrollReveal";
import AboutPage from "./pages/AboutPage";
import Home from "./pages/Home";
import PropertiesPage from "./pages/PropertiesPage";
import ServicesPage from "./pages/ServicesPage";
import type { PublicPage } from "./types";

const PAGES: PublicPage[] = ["home", "services", "properties", "about"];

// Each page lives at its own hash URL (#/services, #/properties, #/about; home is #/),
// so the back button works and pages can be linked to and shared.
const pageFromHash = (): PublicPage => {
  const id = window.location.hash.replace(/^#\/?/, "");
  return PAGES.includes(id as PublicPage) ? (id as PublicPage) : "home";
};
const hashFor = (p: PublicPage) => (p === "home" ? "#/" : `#/${p}`);

export default function App() {
  const [page, setPage] = useState<PublicPage>(pageFromHash);
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (p: PublicPage) => {
    // Same page clicked again: the hash doesn't change, so scroll up here.
    if (p === page) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Setting the hash adds a history entry and fires hashchange -> setPage.
    window.location.hash = hashFor(p);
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
