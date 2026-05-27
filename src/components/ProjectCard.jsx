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
      {/* IMAGE / PREVIEW */}

      <div
        className="project-preview"
        style={{
          background: `
            linear-gradient(
              135deg,
              ${project.color}25,
              rgba(255,255,255,0.03)
            )
          `,
        }}
      >
        <div className="preview-glow"></div>

        <div className="project-icon">
          {project.icon}
        </div>

        <div className="preview-grid"></div>
      </div>

      {/* CONTENT */}

      <div className="project-content">
        <div className="project-top">
          <h3>{project.title}</h3>

          <div className="project-arrow">
            ↗
          </div>
        </div>

        <p>{project.desc}</p>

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