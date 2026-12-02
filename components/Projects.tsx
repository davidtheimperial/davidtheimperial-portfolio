import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <Reveal>
          <p className="section-label">02 — Work</p>
          <h2>Selected projects</h2>
          <p className="section-subtitle">
            Open-source work I&apos;ve built and continue to grow.
          </p>
        </Reveal>

        <div className={`projects-grid${projects.length === 1 ? " single" : ""}`}>
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 80}>
              <article className="project-card">
                <a
                  className={`project-visual ${project.accent}`}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title}`}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </a>
                <div className="project-body">
                  <div className="project-meta">
                    <span>Project {String(index + 1).padStart(2, "0")}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      className="project-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live site <span aria-hidden="true">↗</span>
                    </a>
                    {project.repo && (
                      <a
                        className="project-link project-link-secondary"
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
