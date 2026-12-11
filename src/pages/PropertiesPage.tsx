import { useEffect, useRef, useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import Placeholder from "../components/ui/Placeholder";

function PropertiesPage() {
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
  // `selected` keeps the last case study's content on screen while the modal
  // animates out; `open` drives the transition.
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const openCase = (i: number) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setSelected(i);
    setOpen(true);
  };
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
      triggerRef.current?.focus();
    };
  }, [open]);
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
        label="Properties"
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
          {shown.map((p) => (
            <button
              className="project-card"
              onClick={() => openCase(projects.indexOf(p))}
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
      <div
        className={open ? "modal-backdrop open" : "modal-backdrop"}
        onClick={close}
        inert={!open}
      >
        <div
          className="modal wide"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          onClick={(e) => e.stopPropagation()}
        >
            <button
              ref={closeRef}
              className="modal-close"
              aria-label="Close case study"
              onClick={close}
            >
              <Icon name="close" />
            </button>
            <Badge>SAMPLE DATA</Badge>
            <h2 id="case-title">{projects[selected][1]}</h2>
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
            <Button onClick={close}>Close case study</Button>
        </div>
      </div>
    </main>
  );
}

export default PropertiesPage;
