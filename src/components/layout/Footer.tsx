import { bookConsultation, contactEmail } from "../../data/contact";
import Label from "../ui/Label";
import Logo from "../ui/Logo";
import type { PublicPage } from "../../types";

const pages: [PublicPage, string][] = [
  ["home", "Home"],
  ["services", "Services"],
  ["properties", "Properties"],
  ["about", "About"],
];

function Footer({ go }: { go: (p: PublicPage) => void }) {
  return (
    <footer>
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p>
            Property staging, makeovers and rental preparation across Singapore.
          </p>
        </div>
        <div>
          <Label>Explore</Label>
          {pages.map(([id, text]) => (
            <button onClick={() => go(id)} key={id}>
              {text}
            </button>
          ))}
        </div>
        <div>
          <Label>Contact</Label>
          <button onClick={bookConsultation}>Book consultation</button>
          <button onClick={bookConsultation}>{contactEmail}</button>
          <button onClick={() => window.alert("Demo: opening WhatsApp.")}>
            WhatsApp
          </button>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© 2025 Haus Makeover. Prototype.</span>
        <span>Singapore · SAMPLE CONTENT</span>
      </div>
    </footer>
  );
}

export default Footer;
