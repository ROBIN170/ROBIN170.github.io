import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="dev-section">
      <span className="section-meta">My Work</span>
      <h2 className="section-heading">Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((proj, idx) => (
          <article
            key={idx}
            className="project-card"
            style={{ borderTopColor: proj.accent }}
          >
            <span className="project-category">{proj.category}</span>
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <div className="project-tags">
              {proj.tags.map((tag, tIdx) => (
                <span key={tIdx} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {proj.linkLabel}{" "}
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
