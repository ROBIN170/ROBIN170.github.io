import React, { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";
import HeroCanvas from "./HeroCanvas";

const spotlightRoles = [
  "Machine Learning Engineer",
  "AI Researcher & GNN Specialist",
  "Speech & NLP Developer",
  "Full-Stack Web Developer"
];

export default function Introduction() {
  const { personal, experience, projects, publications, education } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = spotlightRoles[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentWord.length) {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % spotlightRoles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const highlights = [
    {
      value: `${experience.length}`,
      label: "Industry Roles",
      icon: "fa-solid fa-briefcase"
    },
    {
      value: `${projects.length}`,
      label: "Featured Projects",
      icon: "fa-solid fa-rocket"
    },
    {
      value: `${publications.length}`,
      label: "Springer Nature Paper",
      icon: "fa-solid fa-award"
    },
    {
      value: `${education.length}`,
      label: "Academic Degrees",
      icon: "fa-solid fa-graduation-cap"
    }
  ];

  return (
    <section id="introduction" className="hero-section">
      <HeroCanvas />
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-kicker-row">
          <span className="hero-badge">
            <i className="fa-solid fa-terminal" /> Hello, I'm
          </span>
          <span className="hero-typewriter" aria-live="polite">
            {displayedText}
            <span className="cursor-blink">|</span>
          </span>
        </div>

        <h1 className="hero-title">{personal.fullName}</h1>
        <p className="hero-subtitle">{personal.tagline}</p>

        <div className="hero-actions">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-dev"
          >
            <span>View CV</span>
            <i className="fa-solid fa-download" />
          </a>
          <a href="#projects" className="btn-outline-dev">
            <span>View Projects</span>
            <i className="fa-solid fa-arrow-right" />
          </a>
        </div>

        <div className="hero-stats-grid">
          {highlights.map((item, idx) => (
            <div key={idx} className="hero-stat-card">
              <div className="hero-stat-icon">
                <i className={item.icon} />
              </div>
              <div>
                <div className="hero-stat-value">{item.value}</div>
                <div className="hero-stat-label">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
      </a>
    </section>
  );
}