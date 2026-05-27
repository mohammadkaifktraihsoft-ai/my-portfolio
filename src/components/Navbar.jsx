"use client";

import { useState } from "react";
import NAV_LINKS from "../data/navLinks";

export default function Navbar({ scrollY }) {
  const [active, setActive] = useState("Home");

  const scrolled = scrollY > 40;

  const scrollTo = (id) => {
    setActive(id);

    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <div className="navbar-wrapper">
      {/* BACKGROUND GLOW */}

      <div className="navbar-glow"></div>

      <nav
        className={`floating-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >
        {/* LOGO */}

        <button
          className="brand"
          onClick={() => scrollTo("Home")}
          type="button"
          aria-label="Home"
        >
          <span>M</span>
          <span>K</span>
        </button>

        {/* LINKS */}

        <div className="nav-links">
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              onClick={() => scrollTo(n)}
              className={`nav-link ${
                active === n ? "active-link" : ""
              }`}
            >
              {n}

              <span className="nav-hover"></span>
            </button>
          ))}
        </div>

        {/* RIGHT BUTTON */}

        <button
          className="nav-contact-btn"
          onClick={() => scrollTo("Contact")}
        >
          Let’s Talk
        </button>
      </nav>
    </div>
  );
}