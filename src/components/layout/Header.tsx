import { useEffect, useState } from "react";
import { bookConsultation } from "../../data/contact";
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
    ["properties", "Properties"],
    ["about", "About"],
  ];
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
    <div
      className={open ? "menu-backdrop open" : "menu-backdrop"}
      aria-hidden="true"
      onClick={() => setOpen(false)}
    />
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
              bookConsultation();
              setOpen(false);
            }}
          >
            Book consultation <Icon name="arrow" />
          </Button>
        </nav>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
      </div>
    </header>
    </>
  );
}

export default Header;
