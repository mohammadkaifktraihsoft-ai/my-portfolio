"use client";

import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

import useScrollY from "../hooks/useScrollY";
import useMouse from "../hooks/useMouse";

export default function HomePage() {
  const scrollY = useScrollY();
  const mouse = useMouse();

  return (
    <main className="app-shell">
      <Navbar scrollY={scrollY} />
      <HeroSection mouse={mouse} scrollY={scrollY} />
      <div className="page-content">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}