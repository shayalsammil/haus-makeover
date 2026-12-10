import { useState } from "react";
import Badge from "../components/ui/Badge";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import Logo from "../components/ui/Logo";
import DashboardPage from "./DashboardPage";
import Login from "./Login";
import { navItems } from "../data/dashboardNav";
import type { DashPage } from "../types";

function Dashboard({ exit }: { exit: () => void }) {
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState<DashPage>("overview");
  const [sidebar, setSidebar] = useState(false);
  if (!logged) return <Login onLogin={() => setLogged(true)} exit={exit} />;
  return (
    <div className="dashboard">
      <aside className={sidebar ? "dash-sidebar open" : "dash-sidebar"}>
        <div className="dash-logo">
          <Logo />
        </div>
        <nav>
          {navItems.map((x) => (
            <button
              className={page === x[0] ? "active" : ""}
              onClick={() => {
                setPage(x[0]);
                setSidebar(false);
              }}
              key={x[0]}
            >
              <Icon name={x[2]} />
              {x[1]}
            </button>
          ))}
        </nav>
        <div className="staff-card">
          <span>ET</span>
          <div>
            <b>Eve Tang</b>
            <small>Administrator</small>
          </div>
          <button onClick={() => setLogged(false)}>Log out</button>
        </div>
      </aside>
      <main className="dash-main">
        <header className="dash-header">
          <button className="dash-menu" onClick={() => setSidebar(!sidebar)}>
            <Icon name="menu" />
          </button>
          <div>
            <Label>Staff workspace</Label>
            <strong>{navItems.find((x) => x[0] === page)?.[1]}</strong>
          </div>
          <div className="dash-actions">
            <Badge>SAMPLE DATA</Badge>
            <button
              onClick={() => window.alert("No new notifications in this demo.")}
            >
              <Icon name="message" />
            </button>
            <button onClick={exit}>View website</button>
          </div>
        </header>
        <DashboardPage page={page} />
      </main>
    </div>
  );
}

export default Dashboard;
