import { useState } from "react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Label from "../../components/ui/Label";
import DashTitle from "../DashTitle";
import { leads } from "../../data/leads";
import { services } from "../../data/services";

function LeadManagement() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const filtered = leads.filter(
    (x) =>
      x.join(" ").toLowerCase().includes(search.toLowerCase()) &&
      (status === "All statuses" || x[5] === status),
  );
  return (
    <div className="dash-content">
      <DashTitle
        title="Lead management"
        copy="Track, assign and progress every enquiry."
        action="Create lead"
        onAction={() => setSelected(-1)}
      />
      <div className="table-panel">
        <div className="table-tools">
          <div className="search-box">
            <Icon name="search" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads…"
            />
          </div>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All statuses</option>
            {[
              "New",
              "Contacted",
              "Consultation Booked",
              "Proposal Sent",
              "Won",
              "Lost",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearch("");
              setStatus("All statuses");
            }}
          >
            Clear filters
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Lead ID</th>
                <th>Customer</th>
                <th>Property</th>
                <th>Service</th>
                <th>Source</th>
                <th>Assigned</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((x, i) => (
                <tr key={x[0]}>
                  <td>
                    <b>{x[0]}</b>
                  </td>
                  <td>
                    <b>{x[1]}</b>
                    <small>customer@email.sg</small>
                  </td>
                  <td>{x[2]}</td>
                  <td>{x[3]}</td>
                  <td>{x[4]}</td>
                  <td>Eve Tang</td>
                  <td>
                    <Badge
                      tone={
                        x[5] === "Won"
                          ? "green"
                          : x[5] === "New"
                            ? "blue"
                            : "amber"
                      }
                    >
                      {x[5]}
                    </Badge>
                  </td>
                  <td>
                    <button onClick={() => setSelected(leads.indexOf(x))}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="empty">
            No leads match your search.{" "}
            <button onClick={() => setSearch("")}>Clear search</button>
          </div>
        )}
      </div>
      {selected !== null && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <form
            className="modal side-modal"
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
              setTimeout(() => {
                setSaved(false);
                setSelected(null);
              }, 900);
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
            >
              <Icon name="close" />
            </button>
            <Label>{selected < 0 ? "New lead" : leads[selected][0]}</Label>
            <h2>{selected < 0 ? "Create a lead" : leads[selected][1]}</h2>
            <div className="fields">
              <label>
                Customer name
                <input
                  required
                  defaultValue={selected < 0 ? "" : leads[selected][1]}
                />
              </label>
              <label>
                Service
                <select
                  defaultValue={
                    selected < 0 ? "Property Staging" : leads[selected][3]
                  }
                >
                  {services.map((x) => (
                    <option key={x[0]}>{x[0]}</option>
                  ))}
                </select>
              </label>
              <label>
                Assigned staff
                <select>
                  <option>Eve Tang</option>
                  <option>Sean Chua</option>
                </select>
              </label>
              <label>
                Status
                <select
                  defaultValue={selected < 0 ? "New" : leads[selected][5]}
                >
                  {[
                    "New",
                    "Contacted",
                    "Consultation Booked",
                    "Proposal Sent",
                    "Won",
                    "Lost",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Notes
                <textarea placeholder="Add an internal note" />
              </label>
            </div>
            <div className="activity-mini">
              <h4>Activity history</h4>
              <p>Lead created · Website · 2 days ago</p>
              <p>Assigned to Eve Tang · 1 day ago</p>
            </div>
            <div className="form-actions">
              <Button kind="secondary" onClick={() => setSelected(null)}>
                Cancel
              </Button>
              <Button type="submit">{saved ? "Saving…" : "Save lead"}</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default LeadManagement;
