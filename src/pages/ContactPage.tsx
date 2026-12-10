import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import { fields } from "../data/contactFields";

function ContactPage() {
  const steps = [
    "Contact info",
    "Property info",
    "Service & goals",
    "Budget & timeline",
    "Review",
  ];
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState(false);
  const [done, setDone] = useState(false);
  const groups = [
    [0, 1, 2],
    [3, 4],
    [5, 6],
    [7, 8, 9],
  ];
  const next = () => {
    const needed = groups[step] || [];
    if (needed.some((i) => !data[fields[i][0]])) return setErrors(true);
    setErrors(false);
    setStep(Math.min(4, step + 1));
  };
  if (done)
    return (
      <main className="success-page">
        <div className="success-card">
          <span className="success-icon">
            <Icon name="check" size={32} />
          </span>
          <Label>Enquiry received</Label>
          <h1>Thank you. We’ll be in touch.</h1>
          <p>
            Your consultation request has been added to our sample workflow. A
            team member would usually respond within two working days.
          </p>
          <Badge>DEMO CONFIRMATION</Badge>
          <Button
            onClick={() => {
              setDone(false);
              setStep(0);
              setData({});
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </main>
    );
  return (
    <main>
      <PageHero
        label="Consultation"
        title="Tell us about your property."
        copy="A few details will help us prepare for a useful first conversation. No obligation, and no pricing required."
      />
      <section className="form-layout shell section">
        <aside>
          <Label>Your progress</Label>
          <div className="progress-list">
            {steps.map((x, i) => (
              <button
                className={`${i === step ? "active" : ""} ${i < step ? "done" : ""}`}
                onClick={() => i <= step && setStep(i)}
                key={x}
              >
                <span>
                  {i < step ? <Icon name="check" size={14} /> : i + 1}
                </span>
                {x}
              </button>
            ))}
          </div>
          <div className="contact-panel">
            <h4>Prefer to talk?</h4>
            <button
              onClick={() =>
                navigator.clipboard?.writeText("hello@hausmakeover.sg")
              }
            >
              hello@hausmakeover.sg
            </button>
            <button
              onClick={() =>
                window.alert("Demo: opening WhatsApp conversation.")
              }
            >
              WhatsApp us
            </button>
          </div>
        </aside>
        <div className="form-card">
          <Label>Step {step + 1} of 5</Label>
          <h2>{steps[step]}</h2>
          <p>
            {step < 4
              ? "Complete the fields below to continue."
              : "Check that these details look right before submitting."}
          </p>
          {step < 4 ? (
            <div className="fields">
              {groups[step].map((i) => (
                <label key={fields[i][0]}>
                  {fields[i][0]}
                  <input
                    className={errors && !data[fields[i][0]] ? "error" : ""}
                    value={data[fields[i][0]] || ""}
                    placeholder={fields[i][1]}
                    onChange={(e) =>
                      setData({ ...data, [fields[i][0]]: e.target.value })
                    }
                  />
                  {errors && !data[fields[i][0]] && (
                    <small>Please complete this field.</small>
                  )}
                </label>
              ))}
            </div>
          ) : (
            <div className="review-grid">
              {fields.map((x) => (
                <div key={x[0]}>
                  <Label>{x[0]}</Label>
                  <p>{data[x[0]] || "Not provided"}</p>
                </div>
              ))}
            </div>
          )}
          <div className="form-actions">
            {step > 0 ? (
              <Button kind="secondary" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : (
              <span />
            )}
            {step < 4 ? (
              <Button onClick={next}>
                Next step <Icon name="arrow" />
              </Button>
            ) : (
              <Button onClick={() => setDone(true)}>
                Submit enquiry <Icon name="check" />
              </Button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
