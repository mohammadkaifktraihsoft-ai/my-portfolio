import { MdBackupTable } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { MdLocalShipping } from "react-icons/md";
import { FaShopify } from "react-icons/fa";




const PROJECTS = [
  {
    title: "E-Commerce Platform",
    desc:
      "Full-stack e-commerce app with React frontend and Django REST backend.",
    tags: ["React", "Django", "PostgreSQL", "Stripe"],
    color: "#FF6B6B",
    icon: <FaShopify />,
  },

  {
    title: "Customer Management System",
    desc:
      "Modern CRM platform for managing customers, enquiries, follow-ups, billing, and communication workflows.",
    tags: ["Next.js", "Django", "REST API", "PostgreSQL"],
    color: "#00FFD1",
    icon: <FaUsers />,
  },

  {
    title: "ERP Management Dashboard",
    desc:
      "Enterprise resource planning system with employee management, inventory control, analytics, and reporting.",
    tags: ["React", "Python", "ERP", "Analytics"],
    color: "#5B5BFF",
    icon: <MdBackupTable />,
  },

  {
    title: "Order Tracking Platform",
    desc:
      "Real-time order tracking application with delivery status updates, notifications, and customer tracking dashboard.",
    tags: ["React", "Django", "WebSocket", "Tracking"],
    color: "#FFD43B",
    icon: <MdLocalShipping />,
  },
];

export default PROJECTS;