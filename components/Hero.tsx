import Image from "next/image";

import { site } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <Reveal>
          <span className="badge">
            <span className="dot" aria-hidden="true" />
            {site.availability}
          </span>
          <h1>
            {site.heroHeadingTop}
            <br />
            <span className="serif">{site.heroHeadingAccent}</span>
          </h1>
          <p className="lede">{site.intro}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">
              View my work <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-secondary" href="#contact">
              Get in touch
            </a>
          </div>
          <p className="hero-location">
            <span aria-hidden="true">⌖</span> Based in {site.location} · {site.studying}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <div className="hero-card">
            <div className="portrait">
              <Image
                src="/portrait.png"
                alt={site.name}
                fill
                priority
                sizes="(max-width: 900px) 460px, 420px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <div className="hero-note">
              <span className="hero-note-label">Currently</span>
              <span>Building things that matter</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
