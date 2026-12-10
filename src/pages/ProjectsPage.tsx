import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import Placeholder from "../components/ui/Placeholder";

function ProjectsPage() {
  const filters = [
    "All",
    "HDB",
    "Condominium",
    "Landed",
    "Staging",
    "Makeover",
    "Rental Preparation",
  ];
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<number | null>(null);
  const projects = [
    ["HDB", "Four-room listing refresh", "Makeover", "Bukit Merah"],
    ["Condominium", "Vacant unit staging", "Staging", "River Valley"],
    ["Landed", "Rental-ready reset", "Rental Preparation", "Serangoon Gardens"],
    ["HDB", "Resale presentation", "Staging", "Queenstown"],
    ["Condominium", "Investor makeover", "Makeover", "Novena"],
    ["Landed", "Pre-listing refresh", "Makeover", "East Coast"],
  ];
  const shown = projects.filter((p) => filter === "All" || p.includes(filter));
  return (
    <main>
      <PageHero
        label="Project library"
        title="Spaces prepared with purpose."
        copy="Explore representative project scenarios. All examples and outcomes are clearly marked as sample data."
      />
      <section className="section shell">
        <div className="filter-bar">
          {filters.map((x) => (
            <button
              className={filter === x ? "active" : ""}
              onClick={() => setFilter(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {shown.map((p, i) => (
            <button
              className="project-card"
              onClick={() => setSelected(projects.indexOf(p))}
              key={p[1]}
            >
              <Placeholder
                label={`${p[0].toUpperCase()} — ${p[2].toUpperCase()}`}
              />
              <div>
                <Badge>SAMPLE DATA</Badge>
                <h3>{p[1]}</h3>
                <p>
                  {p[3]} · {p[0]}
                </p>
                <span className="text-link">
                  View case study <Icon name="arrow" />
                </span>
              </div>
            </button>
          ))}
        </div>
        {shown.length === 0 && (
          <div className="empty">No sample projects match this filter.</div>
        )}
      </section>
      {selected !== null && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal wide" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <Icon name="close" />
            </button>
            <Badge>SAMPLE DATA</Badge>
            <h2>{projects[selected][1]}</h2>
            <div className="before-after">
              <Placeholder label="BEFORE" />
              <Placeholder label="AFTER" />
            </div>
            <div className="case-meta">
              <div>
                <Label>Objective</Label>
                <p>
                  Improve visual consistency and prepare the home for a
                  confident market launch.
                </p>
              </div>
              <div>
                <Label>Work completed</Label>
                <p>
                  Repairs, paint coordination, furniture staging and final
                  styling.
                </p>
              </div>
              <div>
                <Label>Timeline</Label>
                <p>14 working days — sample only.</p>
              </div>
              <div>
                <Label>Illustrative outcome</Label>
                <p>
                  More listing enquiries in week one. Not a guaranteed result.
                </p>
              </div>
            </div>
            <Button onClick={() => setSelected(null)}>Close case study</Button>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProjectsPage;
