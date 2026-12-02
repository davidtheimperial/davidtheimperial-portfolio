import { site, socials } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <p className="section-label">03 — Contact</p>
            <h2>Let&apos;s build something together</h2>
            <p className="section-subtitle">
              Have a project in mind, a question, or just want to say hello? My
              inbox is open.
            </p>
            <a className="email-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${site.email}`}>
                Send me an email <span aria-hidden="true">→</span>
              </a>
              <CopyEmail email={site.email} />
            </div>
            <div className="socials" aria-label="Social links">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
