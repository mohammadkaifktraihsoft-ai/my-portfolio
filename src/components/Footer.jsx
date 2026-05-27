"use client";

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* TOP LINE */}

      <div className="footer-line"></div>

      {/* BACKGROUND */}

      <div className="footer-glow footer-glow-left"></div>
      <div className="footer-glow footer-glow-right"></div>

      {/* CONTENT */}

      <div className="footer-container">
        {/* BRAND */}

        <div className="footer-brand">
          <div className="footer-logo">
            MK
          </div>

          <div>
            <h3>
              Mohammed Kaif
            </h3>

            <p>
              Full Stack Developer
            </p>
          </div>
        </div>

        {/* LINKS */}

        <div className="footer-links">
          <a href="#home">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#skills">
            Skills
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>

        {/* SOCIAL */}

        <div className="footer-socials">
          <a href="https://github.com/mohammed-kaif" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/in/mohammed-kaif" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>

          <a href="https://twitter.com/mohammedkaif" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
        </div>
      </div>

      {/* BOTTOM */}

      <div className="footer-bottom">
        <span>
          © 2026 Mohammed Kaif
        </span>

        <span>
          Built with Next.js • React • Django
        </span>
      </div>
    </footer>
  );
}