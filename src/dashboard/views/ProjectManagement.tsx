import { useState } from "react";
import Badge from "../../components/ui/Badge";
import DashTitle from "../DashTitle";

function ProjectManagement() {
  const [view, setView] = useState("kanban");
  const cols: [string, string[]][] = [
    ["Planned", ["Novena Investor Makeover", "Queenstown Staging"]],
    ["In Progress", ["River Valley Staging", "Bukit Merah Refresh"]],
    ["Awaiting Client", ["East Coast Handover"]],
    ["Completed", ["Serangoon Rental Reset"]],
  ];
  return (
    <div className="dash-content">
      <DashTitle
        title="Project management"
        copy="Milestones, deadlines and assignments across active work."
        action="New project"
        onAction={() => window.alert("Demo: create project form opened.")}
      />
      <div className="view-toggle">
        <button
          className={view === "list" ? "active" : ""}
          onClick={() => setView("list")}
        >
          List
        </button>
        <button
          className={view === "kanban" ? "active" : ""}
          onClick={() => setView("kanban")}
        >
          Kanban
        </button>
      </div>
      {view === "kanban" ? (
        <div className="kanban">
          {cols.map((c, ci) => (
            <section key={c[0]}>
              <div className="kanban-head">
                <b>{c[0]}</b>
                <span>{c[1].length}</span>
              </div>
              {c[1].map((x, i) => (
                <button
                  className="kanban-card"
                  onClick={() => window.alert(`${x}: project details opened.`)}
                  key={x}
                >
                  <Badge
                    tone={ci === 1 ? "blue" : ci === 3 ? "green" : "amber"}
                  >
                    HM-P0{91 - ci * 2 - i}
                  </Badge>
                  <h4>{x}</h4>
                  <p>
                    {["Condominium", "HDB"][i % 2]} ·{" "}
                    {["Eve Tang", "Sean Chua"][i % 2]}
                  </p>
                  <div className="progress">
                    <i style={{ width: `${20 + ci * 23}%` }} />
                  </div>
                  <small>Next milestone · {14 + ci * 2} Nov</small>
                </button>
              ))}
            </section>
          ))}
        </div>
      ) : (
        <div className="table-panel">
          <table>
            <thead>
              <tr>
                <th>Project</th>
                <th>Client</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Deadline</th>
              </tr>
            </thead>
            <tbody>
              {cols.flatMap((c) =>
                c[1].map((x) => (
                  <tr key={x}>
                    <td>
                      <b>{x}</b>
                    </td>
                    <td>Sample Client</td>
                    <td>
                      <Badge>{c[0]}</Badge>
                    </td>
                    <td>65%</td>
                    <td>18 Nov</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProjectManagement;
