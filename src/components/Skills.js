import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sectionRef, isVisible] = useScrollReveal();

  const visibleGroups = skills.filter(
    (group) => activeCategory === "All" || group.category === activeCategory
  );

  const normalizedQuery = searchTerm.trim().toLowerCase();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`dev-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header-flex">
        <div>
          <span className="section-meta">My Specialty</span>
          <h2 className="section-heading">Technical &amp; Professional Skills</h2>
        </div>

        <div className="skill-search-box">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Highlight skill (e.g. Python, FastAPI)..."
            aria-label="Highlight a skill"
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>
      </div>

      <div className="filter-pill-group" style={{ marginBottom: "1.75rem" }}>
        <button
          type="button"
          className={`filter-pill-btn ${activeCategory === "All" ? "active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          All Categories
        </button>
        {skills.map((group) => (
          <button
            key={group.category}
            type="button"
            className={`filter-pill-btn ${activeCategory === group.category ? "active" : ""}`}
            onClick={() => setActiveCategory(group.category)}
          >
            {group.category}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {visibleGroups.map((group, idx) => (
          <div
            key={group.category}
            className="skill-group-card"
            style={{ transitionDelay: `${idx * 80}ms` }}
          >
            <h3 style={{ borderLeftColor: group.color }}>{group.category}</h3>
            <div className="skill-pills">
              {group.items.map((skill, sIdx) => {
                const isMatch =
                  normalizedQuery.length > 0 &&
                  skill.toLowerCase().includes(normalizedQuery);
                const isDimmed =
                  normalizedQuery.length > 0 && !isMatch;

                return (
                  <span
                    key={sIdx}
                    className={`skill-pill ${isMatch ? "skill-pill-match" : ""} ${
                      isDimmed ? "skill-pill-dimmed" : ""
                    }`}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}