import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";

const navItems = [
  { id: "introduction", label: "Introduction", icon: "fa-solid fa-sparkles" },
  { id: "about", label: "About", icon: "fa-solid fa-user-astronaut" },
  { id: "timeline", label: "Timeline", icon: "fa-solid fa-timeline" },
  { id: "projects", label: "Projects", icon: "fa-solid fa-layer-group" },
  { id: "publications", label: "Publications", icon: "fa-solid fa-book-open" },
  { id: "skills", label: "Skills", icon: "fa-solid fa-microchip" },
  { id: "contact", label: "Contact", icon: "fa-solid fa-paper-plane" }
];

export default function Sidebar({ activeSection, theme, onToggleTheme }) {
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
        <div className="sidebar-top-controls">
          <span className="status-pill">
            <span className="status-dot" /> Available for AI / ML
          </span>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon"} />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="avatar-halo">
            <div className="avatar-circle">{personal.initials}</div>
          </div>
          <h1 className="sidebar-name">{personal.fullName}</h1>
          <span className="sidebar-role">{personal.role}</span>
          <a href={`mailto:${personal.email}`} className="sidebar-email">
            <i className="fa-regular fa-envelope" /> {personal.email}
          </a>
        </div>

        <nav className="sidebar-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={isActive ? "active" : ""}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <span className="nav-indicator" />
                    <span className="nav-label">{item.label}</span>
                  </button>
                </li>
              );
            })}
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
          <p>Built with React &bull; Hosted on GitHub Pages</p>
        </div>
      </aside>
    </>
  );
}