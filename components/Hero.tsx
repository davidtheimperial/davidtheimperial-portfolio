import Image from "next/image";
import { site } from "@/lib/data";
import { LiveClock } from "./LiveClock";
import { MagneticLink } from "./MagneticLink";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <Reveal className="hero-copy" delay={0}>
          <span className="eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            {site.availability}
          </span>

          <h1 className="hero-title">
            {site.heroLines.map((line) => (
              <span className="title-line" key={line}>
                <span>{line}</span>
              </span>
            ))}
            <span className="title-line title-accent">
              <span>{site.heroAccent}</span>
            </span>
          </h1>

          <p className="hero-lede">{site.intro}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore my work <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
            <MagneticLink href="#contact" className="btn btn-ghost">
              Say hello <span aria-hidden="true">→</span>
            </MagneticLink>
          </div>

          <div className="hero-meta">
            <span className="meta-place">
              <span aria-hidden="true">⌖</span> {site.location}
            </span>
            <span className="meta-sep" aria-hidden="true" />
            <LiveClock />
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={160}>
          <div className="portrait-wrap">
            <TiltCard className="portrait-frame">
              <div className="portrait-media">
                <Image
                  src="/portrait.png"
                  alt={site.name}
                  fill
                  priority
                  sizes="(max-width: 900px) 460px, 420px"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
              <span className="frame-tag frame-tag-top">FIG. 01</span>
              <span className="frame-tag frame-tag-bottom">{site.shortName} / 2026</span>
              <div className="portrait-note">
                <span className="note-label">Currently</span>
                <span>Building in the open</span>
              </div>
              <span className="frame-shine" aria-hidden="true" />
            </TiltCard>
            <div className="orbit-ring" aria-hidden="true">
              <span className="orbit-star">✳</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="hero-foot container">
        <span className="scroll-cue">
          <span className="scroll-line" aria-hidden="true" />
          Scroll to explore
        </span>
        <span className="hero-foot-note">Designed &amp; built with intent</span>
      </div>
    </section>
  );
}
