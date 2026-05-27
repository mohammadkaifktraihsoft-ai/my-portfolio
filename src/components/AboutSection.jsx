"use client";

import { useRef } from "react";
import useInView from "../hooks/useInView";
import { FaReact } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { CgPerformance } from "react-icons/cg";
import { FaFigma } from "react-icons/fa";
import { useEffect, useState } from "react";

function CountUp({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 1800;

    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);

        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}
export default function AboutSection() {
  const ref = useRef();
  const inView = useInView(ref);

  return (
    <section
      id="about"
      ref={ref}
      className={`about-section ${inView ? "in-view" : ""}`}
    >
      {/* BACKGROUND */}

      <div className="about-bg-glow about-glow1"></div>
      <div className="about-bg-glow about-glow2"></div>

      <div className="about-grid-lines"></div>

      {/* CONTENT */}

      <div className="about-container">
        {/* LEFT SIDE */}

        <div className="about-left">
          <span className="about-tag">
            ✦ ABOUT ME
          </span>

          <h2 className="about-title">
            Building premium
            <span> digital experiences</span>
          </h2>

          <p className="about-text">
            I’m a full-stack developer experienced in
            React, TypeScript, Python, and Django.
            I build responsive interfaces backed by
            resilient APIs so your product feels
            modern and launches quickly.
          </p>

          <p className="about-text secondary">
            My work combines motion, glassmorphism,
            3D-inspired interactions, and scalable
            backend systems to create modern web
            products with premium visual quality.
          </p>

          {/* STATS */}

          <div className="about-stats">
            <div className="stat-card">
              <h3>
                <CountUp end={20} suffix="+" />
              </h3>

              <span>
                Projects
              </span>
            </div>

            <div className="stat-card">
              <h3>
                <CountUp end={3} suffix="+" />
              </h3>

              <span>
                Years Experience
              </span>
            </div>

            <div className="stat-card">
              <h3>
                <CountUp end={10} suffix="+" />
              </h3>

              <span>
                Clients
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="about-right">
          <div className="glass-card">
            <div className="card-icon">
              <FaReact />
            </div>

            <h3>Full-stack delivery</h3>

            <p>
              From front-end interface to backend API
              architecture and deployment.
            </p>
          </div>

          <div className="glass-card">
            <div className="card-icon">
              <FaFigma />
            </div>

            <h3>Motion-driven UI</h3>

            <p>
              Premium scroll animations, hover
              transitions, and parallax experiences.
            </p>
          </div>

          <div className="glass-card">
            <div className="card-icon">
              <CgPerformance />
            </div>

            <h3>Performance focused</h3>

            <p>
              Fast-loading responsive products built
              for real-world scalability.
            </p>
          </div>

          <div className="glass-card">
            <div className="card-icon">
              <FaPython />
            </div>

            <h3>Backend systems</h3>

            <p>
              Secure Django APIs with scalable
              database architecture and deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}