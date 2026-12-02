import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Introduction() {
  const { personal } = portfolioData;

  return (
    <section id="introduction" className="hero-section">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Hello, I'm</span>
        <h1 className="hero-title">{personal.fullName}</h1>
        <p className="hero-subtitle">{personal.tagline}</p>
        <div className="hero-actions">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-dev"
          >
            View CV <i className="fa-solid fa-download" />
          </a>
          <a href="#projects" className="btn-outline-dev">
            View Projects <i className="fa-solid fa-briefcase" />
          </a>
        </div>
      </div>
    </section>
  );
}
