import nodejsLogo from "../assets/images/tech/nodejs.png";
import reactjsLogo from "../assets/images/tech/reactjs.png";
import digiskillsLogo from "../assets/images/companies/digiskil.png";

// Newest first
export const experiences = [
  {
    id: "digiskills",
    logo: digiskillsLogo,
    role: "Data Analytics & BI Intern",
    company: "DigiSkills",
    date: "Sep 2025 — Nov 2025",
    desc: "Turned raw data into actionable insights with interactive dashboards and reports. Wrote SQL to analyse business trends and performance metrics, and worked with cross‑functional teams to define KPIs and drive data‑informed decisions.",
    skills: ["SQL", "Python", "Power BI", "Tableau", "Excel", "Data Modeling"],
  },
  {
    id: "freelance",
    logo: nodejsLogo,
    role: "Full Stack Developer",
    company: "Freelance / Self‑Employed",
    date: "Jan 2025 — Present",
    desc: "Delivering complete web and mobile products for clients: React frontends, Node.js/Express REST APIs and MongoDB data models on the web, plus cross‑platform Flutter apps with Firebase authentication and Cloud Firestore. Owning projects from requirements to deployment.",
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Flutter", "Firebase"],
  },
  {
    id: "xperia",
    logo: reactjsLogo,
    role: "MERN Stack Developer",
    company: "Xperia",
    date: "Apr 2024 — Jan 2025",
    desc: "Built dynamic, scalable web applications on the MERN stack. Developed responsive React UIs with Redux and TypeScript, integrated RESTful APIs, and optimised performance while collaborating in an agile team.",
    skills: ["MongoDB", "Express", "React", "Node.js", "TypeScript", "Redux", "Tailwind CSS"],
  },
];
