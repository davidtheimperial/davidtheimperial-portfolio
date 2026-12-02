import { site } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label={`${site.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">
            {site.shortName.charAt(0)}
          </span>
          <span>{site.shortName}</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            Menu <span aria-hidden="true">⌄</span>
          </summary>
          <div className="mobile-menu-panel">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#contact">Let&apos;s talk ↗</a>
          </div>
        </details>
      </div>
    </header>
  );
}
