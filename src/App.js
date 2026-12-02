import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Introduction from "./components/Introduction";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const sectionIds = [
      "introduction",
      "about",
      "timeline",
      "projects",
      "publications",
      "skills",
      "contact"
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="dev-portfolio-layout">
      <Sidebar activeSection={activeSection} />
      <main className="dev-main-content">
        <Introduction />
        <About />
        <Timeline />
        <Projects />
        <Publications />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
