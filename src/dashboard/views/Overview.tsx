import Icon from "../../components/ui/Icon";
import Label from "../../components/ui/Label";
import DashTitle from "../DashTitle";

function Overview() {
  const cards = [
    ["Total enquiries", "248", "+12%"],
    ["New leads", "18", "+4"],
    ["Consultations", "12", "This week"],
    ["Proposals", "9", "3 pending"],
    ["Active projects", "14", "On track"],
    ["Conversion rate", "31%", "+2.4%"],
  ];
  return (
    <div className="dash-content">
      <DashTitle
        title="Good morning, Eve."
        copy="Here’s what’s happening across Haus today."
        action="New enquiry"
        onAction={() => window.alert("Demo: new enquiry modal opened.")}
      />
      <div className="metric-grid">
        {cards.map((x, i) => (
          <button
            onClick={() => window.alert(`${x[0]} detail view — sample data`)}
            className="metric-card"
            key={x[0]}
          >
            <span>
              <Icon name={i % 2 ? "users" : "chart"} />
            </span>
            <Label>{x[0]}</Label>
            <strong>{x[1]}</strong>
            <small>{x[2]}</small>
          </button>
        ))}
      </div>
      <div className="dash-two">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Enquiry trend</h3>
              <p>Last 6 months</p>
            </div>
            <button onClick={() => window.alert("Date filter opened.")}>
              6 months <Icon name="chevron" />
            </button>
          </div>
          <div className="chart-bars">
            {[42, 58, 47, 70, 61, 84].map((x, i) => (
              <div key={i}>
                <span style={{ height: `${x}%` }} />
                <small>{["May", "Jun", "Jul", "Aug", "Sep", "Oct"][i]}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Lead sources</h3>
              <p>Current month</p>
            </div>
            <button onClick={() => window.alert("Lead source details opened.")}>
              View all
            </button>
          </div>
          <div className="source-list">
            {[
              ["Website", "42%", 42],
              ["Referrals", "28%", 28],
              ["WhatsApp", "18%", 18],
              ["Social", "12%", 12],
            ].map((x) => (
              <button
                key={x[0] as string}
                onClick={() => window.alert(`${x[0]} leads filtered.`)}
              >
                <div>
                  <span>{x[0]}</span>
                  <b>{x[1]}</b>
                </div>
                <i>
                  <em style={{ width: `${x[2]}%` }} />
                </i>
              </button>
            ))}
          </div>
        </section>
      </div>
      <div className="dash-two lower">
        <section className="panel">
          <div className="panel-head">
            <h3>Recent activity</h3>
            <button
              onClick={() => window.alert("Full activity history opened.")}
            >
              View all
            </button>
          </div>
          <div className="activity-list">
            {[
              "New enquiry from Marcus Lim",
              "Proposal sent to David Koh",
              "Project HM-P089 moved to In Progress",
              "Consultation booked with Rachel Ong",
            ].map((x, i) => (
              <button
                onClick={() => window.alert("Activity detail opened.")}
                key={x}
              >
                <span>{["ML", "DK", "P", "RO"][i]}</span>
                <div>
                  <b>{x}</b>
                  <small>
                    {i + 1} hour{i ? "s" : ""} ago · Eve Tang
                  </small>
                </div>
              </button>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <h3>Upcoming deadlines</h3>
            <button onClick={() => window.alert("Calendar view opened.")}>
              Calendar
            </button>
          </div>
          {[
            "Staging install · River Valley",
            "Client review · Queenstown",
            "Portfolio publish · Bukit Merah",
          ].map((x, i) => (
            <button
              className="deadline"
              onClick={() => window.alert("Deadline detail opened.")}
              key={x}
            >
              <span>
                <b>{12 + i * 2}</b> NOV
              </span>
              <div>
                <b>{x}</b>
                <small>{["Tomorrow", "In 3 days", "In 5 days"][i]}</small>
              </div>
            </button>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Overview;
