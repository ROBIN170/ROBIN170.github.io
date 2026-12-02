import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";

const navItems = [
  { id: "introduction", label: "Introduction" },
  { id: "about", label: "About" },
  { id: "timeline", label: "Timeline" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" }
];

export default function Sidebar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { personal } = portfolioData;

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <button
        className="mobile-nav-toggle"
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <i className={mobileOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
      </button>

      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`dev-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-profile">
          <div className="avatar-circle">{personal.initials}</div>
          <h1 className="sidebar-name">{personal.fullName}</h1>
          <span className="sidebar-role">{personal.role}</span>
          <a href={`mailto:${personal.email}`} className="sidebar-email">
            <i className="fa-regular fa-envelope" /> {personal.email}
          </a>
        </div>

        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-socials">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub (ROBIN170)"
          >
            <i className="fa-brands fa-github" />
          </a>
          <a
            href={personal.socials.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitLab"
            title="GitLab (ROBIN1701)"
          >
            <i className="fa-brands fa-gitlab" />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in" />
          </a>
          <a
            href={personal.socials.email}
            aria-label="Email"
            title="Email"
          >
            <i className="fa-solid fa-envelope" />
          </a>
        </div>

        <div className="sidebar-footer">
          <p>
            Built with React &bull; Hosted on GitHub Pages
          </p>
        </div>
      </aside>
    </>
  );
}
