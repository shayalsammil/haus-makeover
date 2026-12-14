import { useEffect, useRef, useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import Placeholder from "../components/ui/Placeholder";
import { sampleProperties } from "../data/sampleProperties";
import type { Property } from "../types";

// "live": from MongoDB via /api/properties. "sample": no API reachable (the static
// GitHub Pages build, or the database is down), so show the built-in examples.
type Source = "loading" | "live" | "sample";

function useProperties() {
  const [state, setState] = useState<{ source: Source; items: Property[] }>({
    source: "loading",
    items: [],
  });
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${import.meta.env.BASE_URL}api/properties`, { signal: ctrl.signal })
      .then((r) => {
        const json = r.headers.get("content-type")?.includes("application/json");
        if (!r.ok || !json) throw new Error(`API unavailable (${r.status})`);
        return r.json() as Promise<Property[]>;
      })
      .then((items) => setState({ source: "live", items }))
      .catch((err) => {
        if (ctrl.signal.aborted) return;
        console.info("[properties] using sample data:", err.message);
        setState({ source: "sample", items: sampleProperties });
      });
    return () => ctrl.abort();
  }, []);
  return state;
}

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
  const { source, items } = useProperties();
  const isSample = source === "sample";
  const [selected, setSelected] = useState<Property | null>(null);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const openCase = (p: Property) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setSelected(p);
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
  const shown = items.filter(
    (p) => filter === "All" || p.type === filter || p.service === filter,
  );
  const meta: [string, string | undefined][] = selected
    ? [
        ["Objective", selected.objective],
        ["Work completed", selected.workCompleted],
        ["Timeline", selected.timeline],
        [isSample ? "Illustrative outcome" : "Outcome", selected.outcome],
      ]
    : [];
  return (
    <main>
      <PageHero
        label="Properties"
        title="Spaces prepared with purpose."
        copy={
          isSample
            ? "Explore representative project scenarios. All examples and outcomes are clearly marked as sample data."
            : "Explore properties we have prepared, staged and refreshed across Singapore."
        }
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
              onClick={() => openCase(p)}
              key={p.id}
            >
              <Placeholder
                label={`${p.type.toUpperCase()} — ${p.service.toUpperCase()}`}
              />
              <div>
                {isSample ? <Badge>SAMPLE DATA</Badge> : <Badge>{p.service}</Badge>}
                <h3>{p.title}</h3>
                <p>{[p.area, p.type].filter(Boolean).join(" · ")}</p>
                <span className="text-link">
                  View case study <Icon name="arrow" />
                </span>
              </div>
            </button>
          ))}
        </div>
        {source === "loading" && (
          <div className="empty" aria-live="polite">
            Loading properties…
          </div>
        )}
        {source !== "loading" && shown.length === 0 && (
          <div className="empty">
            {items.length === 0
              ? "No properties have been added yet."
              : "No properties match this filter."}
          </div>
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
            {isSample ? (
              <Badge>SAMPLE DATA</Badge>
            ) : (
              selected && <Badge>{selected.service}</Badge>
            )}
            <h2 id="case-title">{selected?.title}</h2>
            <div className="before-after">
              <Placeholder label="BEFORE" />
              <Placeholder label="AFTER" />
            </div>
            <div className="case-meta">
              {meta.map(([label, value]) => (
                <div key={label}>
                  <Label>{label}</Label>
                  <p>{value || "Not provided."}</p>
                </div>
              ))}
            </div>
            <Button onClick={close}>Close case study</Button>
        </div>
      </div>
    </main>
  );
}

export default PropertiesPage;
