import { useState, useMemo } from "react";
import Chat from "./components/layout/Chat";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Dashboard from "./dashboard/Dashboard";
import AboutPage from "./pages/AboutPage";
import CalculatorPage from "./pages/CalculatorPage";
import ContactPage from "./pages/ContactPage";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import ReferralPage from "./pages/ReferralPage";
import ResourcesPage from "./pages/ResourcesPage";
import ServicesPage from "./pages/ServicesPage";
import type { PublicPage } from "./types";

export default function App() {
  const [mode, setMode] = useState<"public" | "dashboard">("public");
  const [page, setPage] = useState<PublicPage>("home");
  const go = (p: PublicPage) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const content = useMemo(() => {
    if (page === "home") return <Home go={go} />;
    if (page === "services") return <ServicesPage go={go} />;
    if (page === "projects") return <ProjectsPage />;
    if (page === "about") return <AboutPage go={go} />;
    if (page === "resources") return <ResourcesPage go={go} />;
    if (page === "contact") return <ContactPage />;
    if (page === "referral") return <ReferralPage />;
    return <CalculatorPage />;
  }, [page]);
  if (mode === "dashboard") return <Dashboard exit={() => setMode("public")} />;
  return (
    <div>
      <Header page={page} go={go} />
      {content}
      <Footer go={go} dashboard={() => setMode("dashboard")} />
      <Chat go={go} />
    </div>
  );
}
