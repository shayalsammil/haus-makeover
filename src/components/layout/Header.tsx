import { useState } from "react";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Logo from "../ui/Logo";
import type { PublicPage } from "../../types";

function Header({
  page,
  go,
}: {
  page: PublicPage;
  go: (p: PublicPage) => void;
}) {
  const [open, setOpen] = useState(false);
  const links: [PublicPage, string][] = [
    ["home", "Home"],
    ["services", "Services"],
    ["projects", "Projects"],
    ["about", "About"],
    ["resources", "Resources"],
  ];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <button className="logo-button" onClick={() => go("home")}>
          <Logo />
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([id, text]) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              onClick={() => {
                go(id);
                setOpen(false);
              }}
            >
              {text}
            </button>
          ))}
          <Button
            onClick={() => {
              go("contact");
              setOpen(false);
            }}
          >
            Book consultation <Icon name="arrow" />
          </Button>
        </nav>
        <button
          className="menu-button"
          aria-label="Open menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>
    </header>
  );
}

export default Header;
