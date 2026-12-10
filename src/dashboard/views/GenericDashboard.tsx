import { useState } from "react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import DashTitle from "../DashTitle";
import type { DashPage } from "../../types";

function GenericDashboard({ page }: { page: DashPage }) {
  const content: Record<string, [string, string, string[]]> = {
    clients: [
      "Client management",
      "A complete view of clients, properties and activity.",
      [
        "Rachel Ong · 2 properties",
        "Marcus Lim · 1 property",
        "Nur Aisyah · 1 property",
        "David Koh · 3 properties",
      ],
    ],
    referrals: [
      "Referral management",
      "Track referrers and introductions. Rewards and commissions are disabled.",
      [
        "REF-108 · Alicia Ng · HMFR-A102",
        "REF-107 · Thomas Lee · HMFR-T834",
        "REF-106 · Sarah Goh · HMFR-S293",
      ],
    ],
    portfolio: [
      "Portfolio management",
      "Create, preview and publish public project stories.",
      [
        "Four-room listing refresh · Published",
        "Vacant unit staging · Draft",
        "Rental-ready reset · Published",
        "Investor makeover · Unpublished",
      ],
    ],
    settings: [
      "Workspace settings",
      "Manage staff roles, services, FAQs and integrations.",
      [
        "Staff roles & permissions",
        "Services",
        "FAQ management",
        "AI assistant settings",
        "Contact details",
        "Integration placeholders",
      ],
    ],
  };
  const [title, copy, items] = content[page];
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(false);
  return (
    <div className="dash-content">
      <DashTitle
        title={title}
        copy={copy}
        action={
          page === "settings"
            ? undefined
            : `New ${page === "clients" ? "client" : page === "referrals" ? "referral" : "project"}`
        }
        onAction={() => window.alert("Demo create form opened.")}
      />
      <div className="generic-layout">
        <section className="panel list-panel">
          <div className="search-box">
            <Icon name="search" />
            <input placeholder={`Search ${page}…`} />
          </div>
          {items.map((x, i) => (
            <button
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
              key={x}
            >
              <span>
                {page === "settings" ? (
                  <Icon name="settings" />
                ) : (
                  x.split(" ")[0].slice(0, 2)
                )}
              </span>
              <div>
                <b>{x}</b>
                <small>Updated 2 days ago · SAMPLE DATA</small>
              </div>
              <Icon name="arrow" />
            </button>
          ))}
        </section>
        <section className="panel detail-panel">
          <Badge>SAMPLE DATA</Badge>
          <h2>{items[active]}</h2>
          <p>View and update the information associated with this record.</p>
          <div className="fields">
            <label>
              Internal name
              <input defaultValue={items[active].split(" · ")[0]} />
            </label>
            <label>
              Status
              <select>
                <option>Active</option>
                <option>Draft</option>
                <option>Archived</option>
              </select>
            </label>
            <label>
              Notes
              <textarea defaultValue="Sample notes and activity context appear here." />
            </label>
            {page === "settings" && (
              <label className="check-field">
                <input type="checkbox" defaultChecked /> Enabled for staff
                workspace
              </label>
            )}
          </div>
          <div className="activity-mini">
            <h4>Recent activity</h4>
            <p>Record updated by Eve Tang · 2 days ago</p>
            <p>Note added by Sean Chua · 5 days ago</p>
          </div>
          <Button
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 1200);
            }}
          >
            {saved ? "Saved" : "Save changes"}
          </Button>{" "}
          <Button
            kind="secondary"
            onClick={() => window.confirm("Discard unsaved changes?")}
          >
            Cancel
          </Button>
        </section>
      </div>
    </div>
  );
}

export default GenericDashboard;
