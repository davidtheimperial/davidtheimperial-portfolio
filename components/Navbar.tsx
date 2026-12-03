"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((node): node is Element => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function goToLink(href: string) {
    setMenuOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label={`${site.name}, back to top`}>
            <span className="brand-mark" aria-hidden="true">D</span>
            <span className="brand-name">david<span className="brand-dot">.</span></span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.href ? "is-active" : ""}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-cta" href="#contact">
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
          </div>

          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu-overlay${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav className="menu-links" aria-label="Mobile navigation">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => goToLink(link.href)}
              style={{ transitionDelay: `${menuOpen ? 90 + index * 60 : 0}ms` }}
            >
              <span className="menu-index">0{index + 1}</span>
              {link.label}
              <span className="menu-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <div className="menu-footer">
          <span>{site.email}</span>
          <span>Mandalay · Yangon</span>
        </div>
      </div>
    </>
  );
}
