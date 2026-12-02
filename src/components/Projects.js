import React, { useMemo, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import TiltCard from "./TiltCard";

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedTag, setSelectedTag] = useState("All");
  const [sectionRef, isVisible] = useScrollReveal();

  const filterTags = useMemo(() => {
    const tags = new Set(["All"]);
    projects.forEach((p) => {
      p.tags.forEach((t) => tags.add(t));
    });
    return Array.from(tags);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTag === "All") return projects;
    return projects.filter((p) => p.tags.includes(selectedTag));
  }, [projects, selectedTag]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`dev-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header-flex">
        <div>
          <span className="section-meta">My Work</span>
          <h2 className="section-heading">Featured Projects</h2>
        </div>

        <div className="filter-pill-group" role="tablist" aria-label="Filter projects by technology">
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              role="tab"
              aria-selected={selectedTag === tag}
              className={`filter-pill-btn ${selectedTag === tag ? "active" : ""}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((proj, idx) => (
          <TiltCard
            key={proj.title}
            accentColor={proj.accent}
            className="project-card"
            style={{
              borderTopColor: proj.accent,
              transitionDelay: `${idx * 90}ms`
            }}
          >
            <div className="project-card-top">
              <span className="project-category">{proj.category}</span>
              <span
                className="project-index-badge"
                style={{ color: proj.accent, borderColor: `${proj.accent}55` }}
              >
                0{idx + 1}
              </span>
            </div>
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <div className="project-tags">
              {proj.tags.map((tag, tIdx) => (
                <button
                  key={tIdx}
                  type="button"
                  onClick={() => setSelectedTag(tag === selectedTag ? "All" : tag)}
                  className={`tag-pill ${selectedTag === tag ? "tag-pill-active" : ""}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <span>{proj.linkLabel}</span>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}