import React from "react";
import { portfolioData } from "../data/portfolioData";

export default function Contact() {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="dev-section contact-section">
      <span className="section-meta">Get In Touch</span>
      <h2 className="section-heading">Contact</h2>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-envelope" />
          </div>
          <div>
            <h4>Email</h4>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-phone" />
          </div>
          <div>
            <h4>Phone</h4>
            <a href={`tel:${personal.phone.replace(/\s+/g, "")}`}>
              {personal.phone}
            </a>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-icon">
            <i className="fa-solid fa-location-dot" />
          </div>
          <div>
            <h4>Location</h4>
            <p>{personal.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
