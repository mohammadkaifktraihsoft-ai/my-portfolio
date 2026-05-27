"use client";

import PROJECTS from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      {/* BACKGROUND */}

      <div className="projects-bg-glow glow-one"></div>
      <div className="projects-bg-glow glow-two"></div>

      <div className="projects-grid-bg"></div>

      {/* CONTENT */}

      <div className="projects-container">
        {/* HEADING */}

        <div className="projects-heading">
          <span className="projects-tag">
            ✦ FEATURED PROJECTS
          </span>

          <h2 className="projects-title">
            Selected work showing
            <span> design & engineering</span>
          </h2>

          <p className="projects-description">
            Full-stack products focused on premium
            UI, backend scalability, and smooth user
            experiences.
          </p>
        </div>

        {/* PROJECT GRID */}

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}