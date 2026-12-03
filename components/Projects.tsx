import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { TiltCard } from "./TiltCard";

export function Projects() {
  return (
    <section className="section work-section" id="projects">
      <div className="container">
        <Reveal>
          <div className="section-head section-head-row">
            <div>
              <span className="section-index">02 / Work</span>
              <h2 className="section-title">Selected <em>work</em></h2>
            </div>
            <p className="section-note">Things I build in the open — and keep improving.</p>
          </div>
        </Reveal>

        <div className={`projects-grid${projects.length === 1 ? " single" : ""}`}>
          {projects.map((project, index) => {
            const host = (() => {
              try {
                return new URL(project.href).hostname;
              } catch {
                return "project";
              }
            })();

            return (
              <Reveal key={project.title} delay={index * 90}>
                <TiltCard className="project-card">
                  <a
                    className={`project-preview ${project.accent}`}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                  >
                    <div className="mock-browser">
                      <span className="mock-dots" aria-hidden="true"><i /><i /><i /></span>
                      <span className="mock-url">{host}</span>
                      <span className="mock-go" aria-hidden="true">↗</span>
                    </div>
                    <div className="preview-canvas">
                      <span className="preview-number" aria-hidden="true">0{index + 1}</span>
                      <div className="preview-ui" aria-hidden="true">
                        <span className="preview-pill" />
                        <span className="preview-line preview-line-long" />
                        <span className="preview-line preview-line-mid" />
                        <div className="preview-blocks">
                          <i /><i /><i />
                        </div>
                      </div>
                      <span className="preview-hint">Visit live site <span aria-hidden="true">↗</span></span>
                    </div>
                  </a>

                  <div className="project-info">
                    <div className="project-meta">
                      <span>Project 0{index + 1} / 0{projects.length}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <a href={project.href} target="_blank" rel="noopener noreferrer">
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                      {project.repo && (
                        <a className="link-muted" href={project.repo} target="_blank" rel="noopener noreferrer">
                          Source code <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <span className="card-spotlight" aria-hidden="true" />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
