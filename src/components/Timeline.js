import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Timeline() {
  const { experience, education } = portfolioData;
  const [filter, setFilter] = useState("all");
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className={`dev-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header-flex">
        <div>
          <span className="section-meta">Experience &amp; Education</span>
          <h2 className="section-heading">Timeline</h2>
        </div>

        <div className="filter-pill-group" role="tablist" aria-label="Filter timeline">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`filter-pill-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({experience.length + education.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "experience"}
            className={`filter-pill-btn ${filter === "experience" ? "active" : ""}`}
            onClick={() => setFilter("experience")}
          >
            Experience ({experience.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "education"}
            className={`filter-pill-btn ${filter === "education" ? "active" : ""}`}
            onClick={() => setFilter("education")}
          >
            Education ({education.length})
          </button>
        </div>
      </div>

      {(filter === "all" || filter === "experience") && (
        <div className="timeline-block">
          <h3 className="subsection-title">Work Experience</h3>
          <div className="timeline-container">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="timeline-entry"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div
                  className="timeline-marker"
                  style={{
                    backgroundColor: exp.color,
                    boxShadow: `0 0 0 5px var(--bg-surface), 0 0 18px ${exp.color}99`
                  }}
                >
                  <i className="fa-solid fa-briefcase" />
                </div>
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h4>{exp.role}</h4>
                      <span className="timeline-org">{exp.company}</span>
                    </div>
                    <div className="timeline-meta">
                      <span className="timeline-period">{exp.period}</span>
                      <span className="timeline-loc">
                        <i className="fa-solid fa-location-dot" /> {exp.location}
                      </span>
                    </div>
                  </div>
                  <ul className="timeline-bullets">
                    {exp.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(filter === "all" || filter === "education") && (
        <div className="timeline-block" style={{ marginTop: filter === "all" ? "3rem" : 0 }}>
          <h3 className="subsection-title">Education</h3>
          <div className="timeline-container">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="timeline-entry"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div
                  className="timeline-marker"
                  style={{
                    backgroundColor: edu.color,
                    boxShadow: `0 0 0 5px var(--bg-surface), 0 0 18px ${edu.color}99`
                  }}
                >
                  <i className="fa-solid fa-graduation-cap" />
                </div>
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h4>{edu.degree}</h4>
                      <span className="timeline-org">{edu.institution}</span>
                    </div>
                    <div className="timeline-meta">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="timeline-loc">
                        <i className="fa-solid fa-location-dot" /> {edu.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}