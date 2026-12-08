import { useState } from "react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const categories = ["All", "Power BI", "SQL & BI", "Python & SQL"];
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section container">
      <h2 className="section-title">Featured Projects</h2>
      <p className="section-desc">
        Real datasets cleaned, modeled, and visualized with source code on GitHub.
      </p>

      <div className="filter-row">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="project-card">
            <div>
              <div className="project-period">{project.period}</div>
              <h3>{project.title}</h3>
              <div className="tag-list">
                {project.tools.map((tool) => (
                  <span key={tool} className="tag">
                    {tool}
                  </span>
                ))}
              </div>
              <p className="project-summary">{project.summary}</p>
            </div>

            <div className="project-footer">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-cyan"
              >
                View GitHub ↗
              </a>
              <button
                onClick={() => setActiveProject(project)}
                className="details-btn"
              >
                Key Work →
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="project-period">{activeProject.period}</div>
            <h3>{activeProject.title}</h3>
            <ul>
              {activeProject.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: "12px" }}>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Open Repository ↗
              </a>
              <button
                onClick={() => setActiveProject(null)}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}