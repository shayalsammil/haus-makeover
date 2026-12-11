import { useState } from "react";
import SectionTitle from "./ui/SectionTitle";

function Faq() {
  const [open, setOpen] = useState(0);
  const faqs = [
    [
      "Which service is right for my property?",
      "We will start with your objective, property condition and timeline, then recommend the most practical route.",
    ],
    [
      "Do you provide renovation services?",
      "Our makeover work is focused on targeted, market-ready improvements rather than major structural renovation.",
    ],
    [
      "How quickly can you start?",
      "Timelines vary by scope and availability. Let us know your preferred date when you get in touch.",
    ],
  ];
  return (
    <section className="section shell faq-section">
      <SectionTitle
        eyebrow="Frequently asked"
        title="A few things owners ask us."
      />
      <div className="faq-list">
        {faqs.map((x, i) => (
          <div className="faq" key={x[0]}>
            <button
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{x[0]}</span>
              <span className="faq-icon" aria-hidden="true" />
            </button>
            {/* Kept mounted so the height can transition (grid 0fr -> 1fr). */}
            <div
              className={open === i ? "faq-answer open" : "faq-answer"}
              inert={open !== i}
            >
              <div>
                <p>{x[1]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Faq;
