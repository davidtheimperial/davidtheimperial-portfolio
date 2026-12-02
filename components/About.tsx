import { site, testimony } from "@/lib/data";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <p className="section-label">01 — About</p>
            <h2>A little about me</h2>
            <p className="section-subtitle">{site.aboutIntro}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="prose">
              {site.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal>
          <article className="testimony" aria-labelledby="testimony-heading">
            <div className="testimony-inner">
              <p className="section-label">{testimony.label}</p>
              <h3 id="testimony-heading">{testimony.heading}</h3>
              {testimony.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <blockquote className="verse">
                “{testimony.verse.text}”
                <cite>— {testimony.verse.reference}</cite>
              </blockquote>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
