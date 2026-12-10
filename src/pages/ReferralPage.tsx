import { useState } from "react";
import type { FormEvent } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import PageHero from "../components/ui/PageHero";
import { services } from "../data/services";

function ReferralPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!form.get("referrer") || !form.get("customer") || !form.get("privacy"))
      setError(true);
    else setSent(true);
  };
  return (
    <main>
      <PageHero
        label="Referral"
        title="Introduce someone to Haus."
        copy="Share a few details and our team will reach out respectfully. No rewards or commissions apply."
      />
      <section className="section shell narrow">
        {sent ? (
          <div className="success-card">
            <span className="success-icon">
              <Icon name="check" />
            </span>
            <h2>Referral received.</h2>
            <p>
              Thanks for the introduction. This is a demo confirmation and no
              data has been stored.
            </p>
            <Button onClick={() => setSent(false)}>
              Make another referral
            </Button>
          </div>
        ) : (
          <form className="form-card" onSubmit={submit}>
            <Badge>DEMO FORM</Badge>
            <h2>Referral details</h2>
            <div className="fields two">
              <label>
                Your name
                <input
                  name="referrer"
                  className={error ? "error" : ""}
                  placeholder="Referrer full name"
                />
              </label>
              <label>
                Your contact
                <input placeholder="Email or mobile" />
              </label>
              <label>
                Customer name
                <input
                  name="customer"
                  className={error ? "error" : ""}
                  placeholder="Customer full name"
                />
              </label>
              <label>
                Customer contact
                <input placeholder="Email or mobile" />
              </label>
              <label>
                Property type
                <select>
                  <option>Choose one</option>
                  <option>HDB</option>
                  <option>Condominium</option>
                  <option>Landed</option>
                </select>
              </label>
              <label>
                Service
                <select>
                  <option>Choose one</option>
                  {services.map((x) => (
                    <option key={x[0]}>{x[0]}</option>
                  ))}
                </select>
              </label>
              <label className="wide-field">
                Notes
                <textarea placeholder="Context that may help our team" />
              </label>
              <label className="check-field wide-field">
                <input name="privacy" type="checkbox" /> I confirm I have
                permission to share these details.
              </label>
            </div>
            {error && (
              <div className="error-banner">
                Please provide both names and acknowledge the privacy statement.
              </div>
            )}
            <Button type="submit">
              Submit referral <Icon name="arrow" />
            </Button>
          </form>
        )}
      </section>
    </main>
  );
}

export default ReferralPage;
