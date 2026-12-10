import { useState } from "react";
import Label from "../../components/ui/Label";
import DashTitle from "../DashTitle";

function Analytics() {
  const [range, setRange] = useState("6 months");
  return (
    <div className="dash-content">
      <DashTitle
        title="Analytics"
        copy="Sample performance signals across leads, projects and referrals."
        action="Export report"
        onAction={() => window.alert("Demo report exported successfully.")}
      />
      <div className="analytics-filter">
        <Label>Date range</Label>
        {["30 days", "3 months", "6 months", "12 months"].map((x) => (
          <button
            className={range === x ? "active" : ""}
            onClick={() => setRange(x)}
            key={x}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="dash-two">
        <section className="panel">
          <h3>Enquiry trends</h3>
          <div className="line-chart">
            <svg viewBox="0 0 500 180" preserveAspectRatio="none">
              <polyline
                points="0,140 80,115 160,125 240,70 320,88 400,35 500,52"
                fill="none"
                stroke="#166273"
                strokeWidth="4"
              />
              <polyline
                points="0,160 80,145 160,150 240,125 320,130 400,100 500,112"
                fill="none"
                stroke="#BFD4D9"
                strokeWidth="4"
              />
            </svg>
          </div>
        </section>
        <section className="panel">
          <h3>Conversion funnel</h3>
          <div className="funnel">
            {[
              ["Enquiries", 248, 100],
              ["Qualified", 168, 78],
              ["Consultations", 92, 57],
              ["Proposals", 61, 40],
              ["Won", 38, 25],
            ].map((x) => (
              <button
                onClick={() => window.alert(`${x[0]} analytics opened.`)}
                key={x[0] as string}
                style={{ width: `${x[2]}%` }}
              >
                <span>{x[0]}</span>
                <b>{x[1]}</b>
              </button>
            ))}
          </div>
        </section>
      </div>
      <div className="metric-grid analytics-metrics">
        {[
          ["Top service", "Property Staging"],
          ["Avg. project time", "18 days"],
          ["Referral conversion", "36%"],
          ["Completed projects", "84"],
        ].map((x) => (
          <button
            className="metric-card"
            onClick={() => window.alert("Analytics detail opened.")}
            key={x[0]}
          >
            <Label>{x[0]}</Label>
            <strong>{x[1]}</strong>
            <small>SAMPLE DATA · {range}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Analytics;
