import { useEffect, useState } from "react";
import { site } from "../data/site";
import { Link } from "../lib/router";
import { External } from "./ui";
import { Marquee } from "./Marquee";

const nav = [
  { label: "Work", to: "/#work" },
  { label: "Film", to: "/#film" },
  { label: "Experience", to: "/#experience" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Close the full-screen menu with Escape, and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="header-row">
        <Link to="/" className="wordmark" aria-label="Lorith Karthikeyan, home" onClick={() => setOpen(false)}>
          LK
        </Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "site-nav is-open" : "site-nav"}>
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} download>
                Résumé
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <Marquee text="Lorith Karthikeyan ✳ Chennai ✳" className="tail" reverse />
      <div className="site-footer">
        <div className="wrap footer-row">
          <p>
            {site.fullName}, {site.location}
          </p>
          <ul className="link-list" style={{ margin: 0 }}>
            {site.links.map((l) => (
              <li key={l.href}>
                <External href={l.href}>{l.label}</External>
              </li>
            ))}
          </ul>
          <p>Built with React, TypeScript and Vite. Hosted on Netlify.</p>
        </div>
      </div>
    </footer>
  );
}
