import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Publications() {
  const { publications, certifications } = portfolioData;

  return (
    <section id="publications" className="dev-section">
      <span className="section-meta">Research &amp; Credentials</span>
      <h2 className="section-heading">Publications &amp; Certifications</h2>

      <div className="pub-grid">
        {publications.map((pub, idx) => (
          <div key={idx} className="pub-card">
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
              {pub.linkLabel}{" "}
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </div>
        ))}

        {certifications.map((cert, idx) => (
          <div key={idx} className="pub-card cert-card">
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
              {cert.linkLabel}{" "}
              <i className="fa-solid fa-arrow-up-right-from-square" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
