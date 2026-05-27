"use client";

export default function ProjectCard({
  project,
  index,
}) {
  return (
    <div
      className="project-card"
      style={{
        transitionDelay: `${index * 0.08}s`,
      }}
    >
      {/* TOP */}

      <div className="project-top">
        <div
          className="project-icon-box"
          style={{
            background: `
              linear-gradient(
                135deg,
                ${project.color}25,
                rgba(255,255,255,0.04)
              )
            `,
          }}
        >
          <div className="project-icon">
            {project.icon}
          </div>
        </div>

        <div className="project-arrow">
          ↗
        </div>
      </div>

      {/* CONTENT */}

      <div className="project-content">
        <h3>
          {project.title}
        </h3>

        <p>
          {project.desc}
        </p>

        {/* TAGS */}

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>
              {tag}
            </span>
          ))}
        </div>

        {/* BUTTON */}

        <button className="project-btn">
          View Project
        </button>
      </div>
    </div>
  );
}