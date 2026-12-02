import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="dev-section">
      <span className="section-meta">My Specialty</span>
      <h2 className="section-heading">Technical &amp; Professional Skills</h2>

      <div className="skills-grid">
        {skills.map((group, idx) => (
          <div key={idx} className="skill-group-card">
            <h3 style={{ borderLeftColor: group.color }}>{group.category}</h3>
            <div className="skill-pills">
              {group.items.map((skill, sIdx) => (
                <span key={sIdx} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
