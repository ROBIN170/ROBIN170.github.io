import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import TiltCard from "./TiltCard";

export default function Publications() {
  const { publications, certifications } = portfolioData;
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="publications"
      ref={sectionRef}
      className={`dev-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <span className="section-meta">Research &amp; Credentials</span>
      <h2 className="section-heading">Publications &amp; Certifications</h2>

      <div className="pub-grid">
        {publications.map((pub, idx) => (
          <TiltCard key={idx} accentColor="#38bdf8" className="pub-card">
            <span className="pub-badge">
              <i className="fa-solid fa-book-open" /> Peer-Reviewed Publication
            </span>
            <h3>{pub.title}</h3>
            <p className="pub-authors">{pub.authors}</p>
            <p className="pub-venue">
              {pub.institution} &bull; <strong>{pub.venue}</strong>
            </p>
            <a
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <span>{pub.linkLabel}</span>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </TiltCard>
        ))}

        {certifications.map((cert, idx) => (
          <TiltCard key={idx} accentColor="#34d399" className="pub-card cert-card">
            <span className="pub-badge cert-badge">
              <i className="fa-solid fa-certificate" /> Certification
            </span>
            <h3>{cert.title}</h3>
            <p className="pub-authors">{cert.issuer}</p>
            <p className="pub-venue">{cert.description}</p>
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <span>{cert.linkLabel}</span>
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}