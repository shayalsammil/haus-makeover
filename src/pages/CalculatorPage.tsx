import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";

function CalculatorPage() {
  const [cost, setCost] = useState("12000");
  const [value, setValue] = useState("850000");
  const [uplift, setUplift] = useState("2");
  const gain = (+value || 0) * ((+uplift || 0) / 100);
  const net = gain - (+cost || 0);
  return (
    <main>
      <PageHero
        label="Planning tool"
        title="Illustrative ROI calculator."
        copy="Explore a simple property makeover scenario. This demo is not financial or property advice."
      />
      <section className="section shell calculator-grid">
        <div className="form-card">
          <Badge>DEMO TOOL</Badge>
          <h2>Your assumptions</h2>
          <div className="fields">
            <label>
              Project cost (S$)
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
              />
            </label>
            <label>
              Estimated sale value (S$)
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </label>
            <label>
              Assumed value uplift (%)
              <input
                type="number"
                value={uplift}
                onChange={(e) => setUplift(e.target.value)}
              />
            </label>
          </div>
          <Button
            kind="secondary"
            onClick={() => {
              setCost("12000");
              setValue("850000");
              setUplift("2");
            }}
          >
            Reset assumptions
          </Button>
        </div>
        <div className="result-card">
          <Label>Illustrative result</Label>
          <h2>S${gain.toLocaleString()}</h2>
          <p>Potential gross uplift based on your assumptions</p>
          <div className="result-lines">
            <div>
              <span>Less project cost</span>
              <b>− S${(+cost || 0).toLocaleString()}</b>
            </div>
            <div>
              <span>Illustrative net difference</span>
              <b>S${net.toLocaleString()}</b>
            </div>
            <div>
              <span>Simple return on cost</span>
              <b>{+cost ? Math.round((net / +cost) * 100) : 0}%</b>
            </div>
          </div>
          <div className="notice dark">
            Illustrative only. Actual sale value, rental income and project
            outcomes may differ. Haus Makeover makes no guarantee of return.
          </div>
        </div>
      </section>
    </main>
  );
}

export default CalculatorPage;
