import Label from "../ui/Label";
import Logo from "../ui/Logo";
import type { PublicPage } from "../../types";

function Footer({
  go,
  dashboard,
}: {
  go: (p: PublicPage) => void;
  dashboard: () => void;
}) {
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
          {(
            [
              "home",
              "services",
              "projects",
              "about",
              "resources",
            ] as PublicPage[]
          ).map((x) => (
            <button onClick={() => go(x)} key={x}>
              {x[0].toUpperCase() + x.slice(1)}
            </button>
          ))}
        </div>
        <div>
          <Label>Get in touch</Label>
          <button onClick={() => go("contact")}>Book consultation</button>
          <button onClick={() => go("referral")}>Refer a client</button>
          <button onClick={() => go("calculator")}>ROI calculator</button>
        </div>
        <div>
          <Label>Contact</Label>
          <button onClick={() => window.alert("Demo: opening email client.")}>
            hello@hausmakeover.sg
          </button>
          <button onClick={() => window.alert("Demo: opening WhatsApp.")}>
            WhatsApp
          </button>
          <button onClick={dashboard}>Staff login</button>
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
