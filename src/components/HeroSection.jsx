"use client";
import { FaPython } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
export default function HeroSection({ mouse, scrollY }) {
  const tx = mouse.x * 20;
  const ty = mouse.y * 20;

  return (
    <section className="hero-section" id="home">
      {/* BACKGROUND */}
      <div className="hero-bg">
        {/* ORBS */}

        <div
          className="orb orb1"
          style={{
            transform: `translate(${tx * 0.4}px, ${ty * 0.4}px)`,
          }}
        />

        <div
          className="orb orb2"
          style={{
            transform: `translate(${tx * -0.3}px, ${ty * -0.3}px)`,
          }}
        />

        {/* GRID */}

        <div
          className="grid-layer"
          style={{
            transform: `translate(${tx * 0.15}px, ${
              scrollY * 0.1
            }px)`,
          }}
        />

        {/* 3D FACE STRUCTURE */}

        <div
          className="face-structure"
          style={{
            transform: `
              translate(${tx * 0.3}px, ${ty * 0.3}px)
              rotateY(${tx * 0.08}deg)
              rotateX(${ty * -0.08}deg)
            `,
          }}
        >
          <div className="face-circle face1"></div>
          <div className="face-circle face2"></div>
          <div className="face-circle face3"></div>
          <div className="face-circle face4"></div>

          <div className="face-line line1"></div>
          <div className="face-line line2"></div>
          <div className="face-line line3"></div>

          <div className="face-grid"></div>
        </div>
      </div>

      {/* CONTENT */}

      <div
        className="hero-content"
        style={{
          transform: `
            perspective(1200px)
            rotateX(${ty * -0.2}deg)
            rotateY(${tx * 0.2}deg)
          `,
        }}
      >
        <span className="hero-tag">
          ✦ FULL STACK DEVELOPER
        </span>

        <h1 className="hero-title">
          MOHAMMED
          <span> KAIF</span>
        </h1>

        <p className="hero-subtitle">
          Building modern web experiences with
          React, Next.js, Python & Django.
        </p>

        <div className="hero-buttons">
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="primary-btn"
          >
            View Projects
          </button>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="secondary-btn"
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* FLOATING ELEMENTS */}

      <div className="floating-card floating1">
        <FaReact /> React Developer
      </div>

      <div className="floating-card floating2">
        <FaPython /> Python Backend
      </div>

      {/* SCROLL INDICATOR */}

      <div className="scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}