import { FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { SiTypescript } from "react-icons/si";
import { SiDjango } from "react-icons/si";
import { DiPostgresql } from "react-icons/di";
import { FaDocker } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import { FaCogs } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
const SKILLS = [
  {
    name: "React",
    level: 92,
    icon: <FaReact />,
    color: "#61DAFB",
  },

  {
    name: "Next.js",
    level: 90,
    icon: <FaReact />,
    color: "#FFFFFF",
  },

  {
    name: "JavaScript",
    level: 90,
    icon: <IoLogoJavascript />,
    color: "#F7DF1E",
  },

  {
    name: "TypeScript",
    level: 86,
    icon: <SiTypescript />,
    color: "#3178C6",
  },

  {
    name: "Python",
    level: 88,
    icon: <FaPython />,
    color: "#FFD43B",
  },

  {
    name: "Django",
    level: 85,
    icon: <SiDjango />,
    color: "#44B78B",
  },

  {
    name: "PostgreSQL",
    level: 80,
    icon: <DiPostgresql />,
    color: "#336791",
  },

  {
    name: "Docker",
    level: 75,
    icon: <FaDocker />,
    color: "#2496ED",
  },

  {
    name: "REST API",
    level: 87,
    icon: <FaCogs />,
    color: "#FF6B6B",
  },

  {
    name: "Git",
    level: 85,
    icon: <FaGitAlt />,
    color: "#F05032",
  },
];

export default SKILLS;