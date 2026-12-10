import { useState } from "react";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import SectionTitle from "./ui/SectionTitle";
import type { PublicPage } from "../types";

function Faq({ go }: { go: (p: PublicPage) => void }) {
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
      "Timelines vary by scope and availability. Share your preferred date in the consultation form.",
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
            <button onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{x[0]}</span>
              <Icon name={open === i ? "close" : "plus"} />
            </button>
            {open === i && <p>{x[1]}</p>}
          </div>
        ))}
      </div>
      <Button kind="ghost" onClick={() => go("resources")}>
        View all FAQs <Icon name="arrow" />
      </Button>
    </section>
  );
}

export default Faq;
