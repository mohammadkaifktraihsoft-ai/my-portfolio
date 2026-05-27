"use client";

import { useEffect, useState } from "react";

export default function SkillBar({ skill, inView, i }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;

    const duration = 1400;
    const increment = skill.level / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= skill.level) {
        start = skill.level;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [inView, skill.level]);

  return (
    <div
      className="skill-bar"
      style={{
        transitionDelay: `${i * 0.08}s`,
      }}
    >
      {/* TOP */}

      <div className="skill-top">
        <div className="skill-info">
          <div
            className="skill-icon"
            style={{
              background: `${skill.color}20`,
              borderColor: `${skill.color}40`,
            }}
          >
            {skill.icon}
          </div>

          <div>
            <h3>{skill.name}</h3>

            <span>Professional</span>
          </div>
        </div>

        {/* ANIMATED PERCENT */}

        <div
          className="skill-percent"
          style={{
            color: skill.color,
          }}
        >
          {count}%
        </div>
      </div>

      {/* BAR */}

      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: inView ? `${skill.level}%` : "0%",
            background: `
              linear-gradient(
                90deg,
                ${skill.color},
                #ffffff00,
                ${skill.color}
              )
            `,
            backgroundSize: "200% 100%",
            boxShadow: `0 0 25px ${skill.color}66`,
          }}
        >
          {/* MOVING SHINE */}

          <div className="skill-shine"></div>
        </div>
      </div>
    </div>
  );
}