import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import Label from "../components/ui/Label";
import PageHero from "../components/ui/PageHero";
import Placeholder from "../components/ui/Placeholder";
import SectionTitle from "../components/ui/SectionTitle";
import type { PublicPage } from "../types";

function AboutPage({ go }: { go: (p: PublicPage) => void }) {
  return (
    <main>
      <PageHero
        label="About Haus"
        title="Property experience, made more human."
        copy="Haus Makeover was built to help Singapore property owners navigate preparation and presentation with clarity."
      />
      <section className="section shell story-grid">
        <Placeholder label="SEAN & EVE — FOUNDER PORTRAIT" tall />
        <div>
          <SectionTitle
            eyebrow="Our story"
            title="Practical thinking. Personal care."
          />
          <p>
            We believe a property performs best when every improvement has a
            purpose. Our role is to bring the people, details and decisions
            together — keeping owners informed throughout.
          </p>
          <div className="values">
            <div>
              <b>01</b>
              <h3>Clarity first</h3>
              <p>Straightforward recommendations and transparent scopes.</p>
            </div>
            <div>
              <b>02</b>
              <h3>Value minded</h3>
              <p>
                Spend where it supports the objective, not for its own sake.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section pale">
        <div className="shell">
          <SectionTitle
            eyebrow="Meet the founders"
            title="Hands-on from the start."
          />
          <div className="founder-grid">
            <article>
              <Placeholder label="SEAN CHUA — PORTRAIT" />
              <h3>Sean Chua</h3>
              <Label>Co-founder · Property strategy</Label>
              <p>
                Sean focuses on objectives, opportunity and practical project
                direction.
              </p>
            </article>
            <article>
              <Placeholder label="EVE TANG — PORTRAIT" />
              <h3>Eve Tang</h3>
              <Label>Co-founder · Creative direction</Label>
              <p>
                Eve brings together details, styling and the experience of every
                handover.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="cta-block shell">
        <Label>Start a conversation</Label>
        <h2>Let’s see what your property could become.</h2>
        <Button kind="light" onClick={() => go("contact")}>
          Book a consultation <Icon name="arrow" />
        </Button>
      </section>
    </main>
  );
}

export default AboutPage;
