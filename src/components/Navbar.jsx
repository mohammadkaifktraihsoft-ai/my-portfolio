"use client";

import NAV_LINKS from "../data/navLinks";

export default function Navbar({ scrollY }) {
  const scrolled = scrollY > 40;

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="navbar-wrapper">
      <nav className={`floating-navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <button
          className="brand"
          onClick={() => scrollTo("Home")}
          type="button"
          aria-label="Home"
        >
          MK
        </button>

        <div className="nav-links">
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              onClick={() => scrollTo(n)}
              className="nav-link"
            >
              {n}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}