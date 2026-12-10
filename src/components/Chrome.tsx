import { useState } from "react";
import { Link } from "../lib/router";
import { site } from "../data/site";
import { External } from "./ui";

const nav = [
  { label: "Work", to: "/#work" },
  { label: "Film", to: "/#film" },
  { label: "Experience", to: "/#experience" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="wrap header-row">
        <Link to="/" className="wordmark" aria-label="Lorith Karthikeyan, home" onClick={() => setOpen(false)}>
          <span aria-hidden="true">LK</span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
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
              <a href={site.resume} className="nav-resume" download>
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
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>
          {site.fullName}, {site.location}
        </p>
        <ul className="footer-links">
          {site.links.map((l) => (
            <li key={l.href}>
              <External href={l.href}>{l.label}</External>
            </li>
          ))}
        </ul>
        <p className="footer-note">Built with React, TypeScript and Vite. Hosted on Netlify.</p>
      </div>
    </footer>
  );
}
