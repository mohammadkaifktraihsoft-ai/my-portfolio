"use client";

import { useRef } from "react";

import SKILLS from "../data/skills";
import SkillBar from "./SkillBar";
import useInView from "../hooks/useInView";

export default function SkillsSection() {
  const ref = useRef();
  const inView = useInView(ref);

  return (
    <section
      id="skills"
      ref={ref}
      className={`skills-section ${inView ? "in-view" : ""}`}
    >
      {/* BACKGROUND */}

      <div className="skills-bg-glow glow-left"></div>
      <div className="skills-bg-glow glow-right"></div>

      <div className="skills-grid-bg"></div>

      {/* CONTENT */}

      <div className="skills-container">
        {/* HEADING */}

        <div className="skills-heading">
          <span className="skills-tag">
            ✦ TECH STACK
          </span>

          <h2 className="skills-title">
            Technologies I use
            <span> to build products</span>
          </h2>

          <p className="skills-description">
            Modern frontend frameworks, scalable
            backend systems, API architecture, and
            cloud-ready deployment workflows.
          </p>
        </div>

        {/* SKILLS */}

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className="skill-card-wrapper"
              style={{
                transitionDelay: `${i * 0.08}s`,
              }}
            >
              <SkillBar
                skill={skill}
                inView={inView}
                i={i}
              />
            </div>
          ))}
        </div>

        {/* EXTRA TECH */}

        <div className="tech-stack">
          {[
            "Next.js",
            "React",
            "TypeScript",
            "Node.js",
            "Python",
            "Django",
            "PostgreSQL",
            "Docker",
            "AWS",
            "Git",
            "REST API",
            "Tailwind",
          ].map((tech) => (
            <div key={tech} className="tech-pill">
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}