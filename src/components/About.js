import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import TiltCard from "./TiltCard";

export default function About() {
  const { about } = portfolioData;
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`dev-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <span className="section-meta">About Us / Who Am I?</span>
      <h2 className="section-heading">About Me</h2>
      <p className="about-summary">{about.summary}</p>

      <div className="expertise-grid">
        {about.expertise.map((item, idx) => (
          <TiltCard
            key={idx}
            accentColor={item.accent}
            className="expertise-card"
            style={{
              borderBottomColor: item.accent,
              transitionDelay: `${idx * 90}ms`
            }}
          >
            <div
              className="expertise-icon"
              style={{
                backgroundColor: item.accent,
                boxShadow: `0 10px 24px -4px ${item.accent}88`
              }}
            >
              <i className={item.icon} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </TiltCard>
        ))}
      </div>

      <div className="languages-box">
        <h3 className="subsection-title">Languages</h3>
        <div className="languages-grid">
          {about.languages.map((lang, idx) => (
            <div key={idx} className="language-item">
              <div className="language-header">
                <span className="language-name">{lang.name}</span>
                <span className="language-level">{lang.level}</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: isVisible ? `${lang.proficiency}%` : "0%",
                    transitionDelay: `${200 + idx * 150}ms`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}