import { useState } from "react";
import Faq from "../components/Faq";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import Placeholder from "../components/ui/Placeholder";
import type { PublicPage } from "../types";

function ResourcesPage({ go }: { go: (p: PublicPage) => void }) {
  const [article, setArticle] = useState<number | null>(null);
  const articles = [
    "How to prepare a vacant home for viewings",
    "Staging or makeover: where should you begin?",
    "A landlord’s rental preparation checklist",
  ];
  return (
    <main>
      <PageHero
        label="Ideas & resources"
        title="Practical guidance for property owners."
        copy="Simple explainers for preparing, presenting and caring for your property."
      />
      <section className="section shell">
        <div className="resource-grid">
          {articles.map((x, i) => (
            <button
              className="resource-card"
              onClick={() => setArticle(i)}
              key={x}
            >
              <Placeholder label={`RESOURCE ARTICLE 0${i + 1}`} />
              <Label>
                {["Selling", "Planning", "Renting"][i]} · 5 min read
              </Label>
              <h3>{x}</h3>
              <span className="text-link">
                Read article <Icon name="arrow" />
              </span>
            </button>
          ))}
        </div>
      </section>
      <Faq go={go} />
      {article !== null && (
        <div className="modal-backdrop" onClick={() => setArticle(null)}>
          <article
            className="modal article-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setArticle(null)}>
              <Icon name="close" />
            </button>
            <Label>Resource · 5 min read</Label>
            <h2>{articles[article]}</h2>
            <Placeholder label="ARTICLE HEADER IMAGE" />
            <p className="lead">
              A clear plan helps keep property preparation focused, timely and
              aligned with your goal.
            </p>
            <h3>Start with the outcome</h3>
            <p>
              Consider who the property needs to appeal to, when it should be
              ready, and which existing elements can be retained.
            </p>
            <h3>Prioritise visible essentials</h3>
            <p>
              Address repairs, lighting, cleaning and visual consistency before
              adding decorative details.
            </p>
            <div className="notice">
              General information only. Every property and market situation is
              different.
            </div>
          </article>
        </div>
      )}
    </main>
  );
}

export default ResourcesPage;
