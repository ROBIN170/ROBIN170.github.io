import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Contact({ onCopy }) {
  const { personal } = portfolioData;
  const [sectionRef, isVisible] = useScrollReveal();

  const handleCopy = (value, label) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value);
    }
    if (onCopy) {
      onCopy(`${label} copied to clipboard!`);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`dev-section contact-section reveal-section ${isVisible ? "is-visible" : ""}`}
    >
      <span className="section-meta">Get In Touch</span>
      <h2 className="section-heading">Contact</h2>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-envelope" />
          </div>
          <div className="contact-card-body">
            <h4>Email</h4>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
          </div>
          <button
            type="button"
            className="copy-icon-btn"
            onClick={() => handleCopy(personal.email, "Email")}
            title="Copy email"
            aria-label="Copy email address"
          >
            <i className="fa-regular fa-copy" />
          </button>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-phone" />
          </div>
          <div className="contact-card-body">
            <h4>Phone</h4>
            <a href={`tel:${personal.phone.replace(/\s+/g, "")}`}>
              {personal.phone}
            </a>
          </div>
          <button
            type="button"
            className="copy-icon-btn"
            onClick={() => handleCopy(personal.phone, "Phone number")}
            title="Copy phone number"
            aria-label="Copy phone number"
          >
            <i className="fa-regular fa-copy" />
          </button>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-location-dot" />
          </div>
          <div className="contact-card-body">
            <h4>Location</h4>
            <p>{personal.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}