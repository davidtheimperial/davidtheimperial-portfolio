import { site, socials } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-head">
              <span className="section-index section-index-light">03 / Contact</span>
              <span className="contact-available">
                <span className="pulse-dot" aria-hidden="true" /> Available to talk
              </span>
            </div>

            <h2 className="contact-title">
              Have an idea?
              <br />
              <em>Let&apos;s build it.</em>
            </h2>
            <p className="contact-sub">
              Have a project in mind, a question, or just want to say hello? My inbox is open.
            </p>

            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
              <span className="email-arrow" aria-hidden="true">↗</span>
            </a>

            <div className="contact-actions">
              <a className="btn btn-light" href={`mailto:${site.email}`}>
                Send an email <span aria-hidden="true">→</span>
              </a>
              <CopyEmail email={site.email} />
            </div>

            <div className="social-row" aria-label="Social links">
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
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
