import Faq from "../components/Faq";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import Placeholder from "../components/ui/Placeholder";
import SectionTitle from "../components/ui/SectionTitle";
import { bookConsultation } from "../data/contact";
import { services } from "../data/services";
import type { PublicPage } from "../types";

function Home({ go }: { go: (p: PublicPage) => void }) {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <Label>Property transformation, thoughtfully managed</Label>
          <h1>
            Transform your property.
            <br />
            <em>Maximise its potential.</em>
          </h1>
          <p>
            Strategic staging and practical makeovers for Singapore property
            owners, agents and investors.
          </p>
          <div className="button-row">
            <Button onClick={() => bookConsultation()}>
              Book a consultation <Icon name="arrow" />
            </Button>
            <Button kind="secondary" onClick={() => go("properties")}>
              Explore properties
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <Placeholder label="FEATURED PROPERTY — LIVING AREA" tall />
          <div className="glass hero-caption">
            <strong>Four-room HDB, Queenstown</strong>
            <span>Styled for resale in 14 days</span>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="split-heading">
          <SectionTitle
            eyebrow="What we do"
            title="Property potential, realised."
            copy="From the first walkthrough to final handover, we keep every decision focused on your property goals."
          />
          <Button kind="ghost" onClick={() => go("services")}>
            View all services <Icon name="arrow" />
          </Button>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <button
              className="service-card"
              onClick={() => go("services")}
              key={s[0]}
            >
              <h3>{s[0]}</h3>
              <p>{s[1]}</p>
              <span className="text-link">
                Learn more <Icon name="arrow" />
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="section pale">
        <div className="shell">
          <SectionTitle
            eyebrow="Selected work"
            title="Real spaces. Clear objectives."
            copy="Representative project concepts shown with sample data."
          />
          <div className="project-feature">
            <Placeholder label="BEFORE — HDB LIVING ROOM" />
            <Placeholder label="AFTER — STAGED LIVING ROOM" />
            <div className="glass project-summary">
              <Badge>SAMPLE DATA</Badge>
              <h3>Four-room HDB refresh</h3>
              <p>
                A light-touch makeover and styling plan created to improve
                listing presentation.
              </p>
              <dl>
                <div>
                  <dt>Timeline</dt>
                  <dd>14 days</dd>
                </div>
                <div>
                  <dt>Service</dt>
                  <dd>Makeover + staging</dd>
                </div>
              </dl>
              <Button onClick={() => go("properties")}>
                View case study
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="section shell">
        <SectionTitle
          center
          eyebrow="Our process"
          title="One clear path, start to finish."
        />
        <div className="steps">
          {[
            "Tell us about your property",
            "Walkthrough & practical plan",
            "Prepare, style & coordinate",
            "Review & handover",
          ].map((x, i) => (
            <div className="step" key={x}>
              <b>Step {i + 1}</b>
              <h3>{x}</h3>
              <p>
                {
                  [
                    "Share your goal, timeline and current challenges.",
                    "We scope priorities and recommend the right service.",
                    "Our team brings the plan together with clear updates.",
                    "Your refreshed property is ready for its next chapter.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="quote-section">
        <div className="shell quote-grid">
          <div>
            <Label>Why Haus</Label>
            <blockquote>
              “We help owners make confident property decisions — without
              overcomplicating the work.”
            </blockquote>
            <p>Sean Chua & Eve Tang, Co-founders</p>
          </div>
          <ul className="quote-stats">
            <li>Objective-led planning</li>
            <li>One accountable team</li>
            <li>Transparent updates</li>
          </ul>
        </div>
      </section>
      <Faq />
    </>
  );
}

export default Home;
