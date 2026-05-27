import "./styles/global.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

import useScrollY from "./hooks/useScrollY";
import useMouse from "./hooks/useMouse";

export default function App() {
  const scrollY = useScrollY();
  const mouse = useMouse();

  return (
    <>
      <Navbar scrollY={scrollY} />
      <HeroSection mouse={mouse} scrollY={scrollY} />
      <AboutSection scrollY={scrollY} />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </>
  );
}