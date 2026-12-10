import { useState } from "react";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import { services } from "../data/services";
import type { PublicPage } from "../types";

function ServicesPage({ go }: { go: (p: PublicPage) => void }) {
  const [selected, setSelected] = useState(0);
  const s = services[selected];
  return (
    <main>
      <PageHero
        label="Services"
        title="The right work, for the right property goal."
        copy="Focused property solutions with practical scopes, coordinated delivery and clear outcomes."
      />
      <section className="section shell services-detail">
        <div className="service-tabs">
          {services.map((x, i) => (
            <button
              className={selected === i ? "active" : ""}
              onClick={() => setSelected(i)}
              key={x[0]}
            >
              <span>0{i + 1}</span>
              {x[0]}
            </button>
          ))}
        </div>
        <div className="service-content">
          <Label>Service 0{selected + 1}</Label>
          <h2>{s[0]}</h2>
          <p className="lead">{s[1]}</p>
          <div className="detail-grid">
            <div>
              <h4>Best suited for</h4>
              <p>
                {selected === 0
                  ? "Owners and agents preparing a vacant property for sale."
                  : "Owners seeking an efficient, professionally coordinated property reset."}
              </p>
            </div>
            <div>
              <h4>What it can support</h4>
              <ul>
                <li>Stronger first impressions</li>
                <li>More cohesive presentation</li>
                <li>A clearer route to market</li>
              </ul>
            </div>
          </div>
          <h4>How it works</h4>
          <div className="mini-steps">
            {["Assess", "Plan", "Prepare", "Handover"].map((x, i) => (
              <span key={x}>
                <b>{i + 1}</b>
                {x}
              </span>
            ))}
          </div>
          <div className="notice">
            Every property is different. Scope and timeline are confirmed after
            consultation. No pricing is displayed online.
          </div>
          <Button onClick={() => go("contact")}>
            Enquire about {s[0].toLowerCase()} <Icon name="arrow" />
          </Button>
        </div>
      </section>
    </main>
  );
}

export default ServicesPage;
