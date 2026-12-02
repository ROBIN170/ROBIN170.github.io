import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Introduction from "./components/Introduction";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./App.css";

const SECTIONS = [
  { id: "introduction", label: "Introduction", icon: "fa-solid fa-house", shortcut: "1" },
  { id: "about", label: "About", icon: "fa-solid fa-user", shortcut: "2" },
  { id: "timeline", label: "Timeline", icon: "fa-solid fa-timeline", shortcut: "3" },
  { id: "projects", label: "Projects", icon: "fa-solid fa-layer-group", shortcut: "4" },
  { id: "publications", label: "Publications", icon: "fa-solid fa-book-open", shortcut: "5" },
  { id: "skills", label: "Skills", icon: "fa-solid fa-microchip", shortcut: "6" },
  { id: "contact", label: "Contact", icon: "fa-solid fa-paper-plane", shortcut: "7" }
];

function App() {
  const [activeSection, setActiveSection] = useState("introduction");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const spotlightRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const triggerToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      triggerToast(`Switched to ${next === "dark" ? "Midnight Dark" : "Clean Light"} theme`);
      return next;
    });
  }, [triggerToast]);

  const scrollToSection = useCallback((id) => {
    setPaletteOpen(false);
    setPaletteQuery("");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      setScrollProgress(progress);
      setShowBackToTop(scrollY > 420);

      const triggerOffset = scrollY + 210;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= triggerOffset) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    let rafId = null;
    const handlePointerMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
          spotlightRef.current.style.setProperty("--my", `${e.clientY}px`);
          spotlightRef.current.style.opacity = "1";
        }
      });
    };

    const handlePointerLeave = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const commandActions = useMemo(() => {
    const navActions = SECTIONS.map((sec) => ({
      id: `nav-${sec.id}`,
      label: `Go to ${sec.label}`,
      hint: `Section #${sec.shortcut}`,
      icon: sec.icon,
      onSelect: () => scrollToSection(sec.id)
    }));

    return [
      ...navActions,
      {
        id: "action-theme",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        icon: theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon",
        onSelect: () => {
          setPaletteOpen(false);
          toggleTheme();
        }
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address (ngeukeurobinson@gmail.com)",
        hint: "Contact",
        icon: "fa-regular fa-copy",
        onSelect: () => {
          setPaletteOpen(false);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText("ngeukeurobinson@gmail.com");
          }
          triggerToast("Email copied to clipboard!");
        }
      }
    ];
  }, [scrollToSection, theme, toggleTheme, triggerToast]);

  const filteredCommands = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return commandActions;
    return commandActions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [commandActions, paletteQuery]);

  const ringRadius = 19;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (scrollProgress / 100) * ringCircumference;

  return (
    <div className="dev-portfolio-layout">
      <style>{`
        .app-cursor-aura {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 900;
          opacity: 0;
          transition: opacity 0.35s ease;
          background: radial-gradient(
            520px circle at var(--mx, 50vw) var(--my, 50vh),
            rgba(56, 189, 248, 0.08),
            transparent 70%
          );
        }
        .app-floating-dock {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.65rem;
          z-index: 1250;
        }
        .dock-action-btn {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.25);
          background: rgba(15, 23, 42, 0.88);
          backdrop-filter: blur(12px);
          color: #f8fafc;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.95rem;
          box-shadow: 0 10px 25px rgba(2, 6, 23, 0.45);
          transition: transform 0.22s ease, border-color 0.22s ease, color 0.22s ease;
        }
        .dock-action-btn:hover {
          transform: translateY(-3px);
          border-color: #38bdf8;
          color: #38bdf8;
        }
        .progress-ring-btn {
          position: relative;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: none;
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(12px);
          color: #38bdf8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 28px rgba(56, 189, 248, 0.3);
          transition: transform 0.22s ease;
        }
        .progress-ring-btn:hover {
          transform: translateY(-3px) scale(1.05);
        }
        .progress-ring-svg {
          position: absolute;
          inset: 0;
          transform: rotate(-90deg);
        }
        .cmd-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(2, 6, 23, 0.72);
          backdrop-filter: blur(8px);
          z-index: 3000;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 12vh 1rem 1rem;
        }
        .cmd-modal {
          width: 100%;
          max-width: 520px;
          background: #0f172a;
          color: #f8fafc;
          border: 1px solid rgba(56, 189, 248, 0.35);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 25px 60px rgba(2, 6, 23, 0.85);
        }
        .cmd-input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.95rem 1.2rem;
          border-bottom: 1px solid rgba(148, 163, 184, 0.16);
        }
        .cmd-input-row input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #f8fafc;
          font-family: inherit;
          font-size: 0.95rem;
        }
        .cmd-list {
          max-height: 320px;
          overflow-y: auto;
          padding: 0.5rem;
        }
        .cmd-item {
          width: 100%;
          background: transparent;
          border: none;
          color: #e2e8f0;
          padding: 0.7rem 0.9rem;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: inherit;
          font-size: 0.88rem;
          cursor: pointer;
          text-align: left;
          transition: background 0.18s ease, color 0.18s ease;
        }
        .cmd-item:hover {
          background: rgba(56, 189, 248, 0.14);
          color: #38bdf8;
        }
        .cmd-item-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cmd-hint {
          font-size: 0.72rem;
          color: #94a3b8;
          background: rgba(30, 41, 59, 0.9);
          padding: 0.18rem 0.55rem;
          border-radius: 6px;
        }
      `}</style>

      <div ref={spotlightRef} className="app-cursor-aura" aria-hidden="true" />

      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Sidebar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="dev-main-content">
        <Introduction />
        <About />
        <Timeline />
        <Projects />
        <Publications />
        <Skills />
        <Contact onCopy={triggerToast} />
      </main>

      <div className="app-floating-dock" aria-label="Quick actions">
        <button
          type="button"
          className="dock-action-btn"
          onClick={() => setPaletteOpen(true)}
          title="Quick Navigation (Ctrl+K)"
          aria-label="Open quick navigation"
        >
          <i className="fa-solid fa-terminal" />
        </button>

        <button
          type="button"
          className="dock-action-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-label="Toggle color theme"
        >
          <i className={theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon"} />
        </button>

        {showBackToTop && (
          <button
            type="button"
            className="progress-ring-btn"
            onClick={scrollToTop}
            title="Back to top"
            aria-label="Back to top"
          >
            <svg className="progress-ring-svg" width="46" height="46">
              <circle
                cx="23"
                cy="23"
                r={ringRadius}
                fill="transparent"
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth="3"
              />
              <circle
                cx="23"
                cy="23"
                r={ringRadius}
                fill="transparent"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                strokeLinecap="round"
              />
            </svg>
            <i className="fa-solid fa-arrow-up" />
          </button>
        )}
      </div>

      {paletteOpen && (
        <div
          className="cmd-backdrop"
          onClick={() => setPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation palette"
        >
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <i className="fa-solid fa-magnifying-glass" style={{ color: "#38bdf8" }} />
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Jump to section or run quick action..."
              />
              <span className="cmd-hint">ESC</span>
            </div>
            <div className="cmd-list">
              {filteredCommands.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  className="cmd-item"
                  onClick={cmd.onSelect}
                >
                  <span className="cmd-item-left">
                    <i className={cmd.icon} />
                    <span>{cmd.label}</span>
                  </span>
                  <span className="cmd-hint">{cmd.hint}</span>
                </button>
              ))}
              {filteredCommands.length === 0 && (
                <div style={{ padding: "1rem", textAlign: "center", color: "#94a3b8", fontSize: "0.86rem" }}>
                  No matching sections or actions.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="floating-toast" role="status" aria-live="polite">
          <i className="fa-solid fa-circle-check" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;