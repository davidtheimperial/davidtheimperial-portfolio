import { site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>Built with Next.js</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
