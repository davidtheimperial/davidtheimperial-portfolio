import { site, testimony } from "@/lib/data";
import { Reveal } from "./Reveal";

const facts = [
  { label: "Based in", value: "Mandalay", sub: "Myanmar" },
  { label: "Studying in", value: "Yangon", sub: "Currently" },
  { label: "Focus", value: "Open source", sub: "Learning in public" },
];

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="section-index">01 / About</span>
            <h2 className="section-title">
              A little <em>about me</em>
            </h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <p className="about-lead">{site.aboutIntro}</p>
            <div className="about-rule" aria-hidden="true" />
            <p className="about-caption">Student · Builder · Believer</p>
          </Reveal>

          <Reveal delay={140}>
            <div className="about-prose">
              {site.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="facts-row">
            {facts.map((fact, index) => (
              <div className="fact" key={fact.label}>
                <span className="fact-index">0{index + 1}</span>
                <span className="fact-label">{fact.label}</span>
                <strong className="fact-value">{fact.value}</strong>
                <span className="fact-sub">{fact.sub}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <article className="testimony" aria-labelledby="testimony-heading">
            <div className="testimony-glow" aria-hidden="true" />
            <div className="testimony-rail" aria-hidden="true">
              <span>Faith</span>
              <span className="rail-line" />
              <span>✳</span>
            </div>
            <div className="testimony-body">
              <span className="section-index section-index-light">My story</span>
              <h3 id="testimony-heading">{testimony.heading}</h3>
              <div className="testimony-copy">
                {testimony.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <blockquote className="verse">
                <span className="quote-mark" aria-hidden="true">“</span>
                <span>{testimony.verse.text}</span>
                <cite>— {testimony.verse.reference}</cite>
              </blockquote>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
