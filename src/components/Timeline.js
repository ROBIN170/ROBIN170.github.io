import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Timeline() {
  const { experience, education } = portfolioData;

  return (
    <section id="timeline" className="dev-section">
      <span className="section-meta">Experience &amp; Education</span>
      <h2 className="section-heading">Timeline</h2>

      <h3 className="subsection-title">Work Experience</h3>
      <div className="timeline-container">
        {experience.map((exp, idx) => (
          <div key={idx} className="timeline-entry">
            <div
              className="timeline-marker"
              style={{ backgroundColor: exp.color }}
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

      <h3 className="subsection-title" style={{ marginTop: "3rem" }}>
        Education
      </h3>
      <div className="timeline-container">
        {education.map((edu, idx) => (
          <div key={idx} className="timeline-entry">
            <div
              className="timeline-marker"
              style={{ backgroundColor: edu.color }}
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
    </section>
  );
}
