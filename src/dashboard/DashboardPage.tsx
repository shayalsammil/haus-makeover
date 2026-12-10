import Analytics from "./views/Analytics";
import GenericDashboard from "./views/GenericDashboard";
import LeadManagement from "./views/LeadManagement";
import Overview from "./views/Overview";
import ProjectManagement from "./views/ProjectManagement";
import type { DashPage } from "../types";

function DashboardPage({ page }: { page: DashPage }) {
  if (page === "overview") return <Overview />;
  if (page === "leads") return <LeadManagement />;
  if (page === "projects") return <ProjectManagement />;
  if (page === "analytics") return <Analytics />;
  return <GenericDashboard page={page} />;
}

export default DashboardPage;
