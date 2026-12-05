import HeroPhoto from "../assets/images/profile/hero-photo.webp";
import AboutPhoto from "../assets/images/profile/about-photo.webp";
import reactLogo from "../assets/images/tech/reactjs.png";
import nodeLogo from "../assets/images/tech/nodejs.png";
import mongoLogo from "../assets/images/tech/mongodb.png";
import expressLogo from "../assets/images/tech/express.png";
import typescriptLogo from "../assets/images/tech/typescript.png";
import firebaseLogo from "../assets/images/tech/firebase.png";
import flutterLogo from "../assets/images/tech/flutter.png";
import postgreLogo from "../assets/images/tech/postgre.png";

export const profile = {
  firstName: "Taimoor",
  lastName: "Fayyaz",
  fullName: "Taimoor Fayyaz",
  role: "Full Stack Developer",
  location: "Pakistan",
  resume: "https://drive.google.com/file/d/140KNZlNh2Fcb6hgMYjYa7H88IPNuQdNl/view",
};

/** Hero section content. */
export const hero = {
  // Cut-out photo used in the orange hero (transparent background)
  photo: HeroPhoto,
  intro: "Hello, I'm Taimoor",
  heading: ["Building", "Digital Solutions"],
  text: "Full‑stack MERN developer crafting fast, scalable web & mobile apps — from pixel‑perfect interfaces to rock‑solid APIs.",
  highlight: "MERN",
  stats: [
    { value: "2+", label: "Years of\nexperience" },
    { value: "10+", label: "Projects\nbuilt" },
    { value: "20+", label: "Tools &\ntechnologies" },
  ],
  // text that spins around the badge on the white panel
  badge: "Full Stack Developer • MERN Stack • ",
};

/** About section (kept short on purpose). */
export const aboutSection = {
  photo: AboutPhoto,
  text: "I'm a Computer Science graduate from The University of Lahore who turns ideas into fast, reliable products — clean interfaces up front, solid APIs and data behind.",
  facts: [
    { value: "Pakistan", label: "Based in" },
    { value: "BS CS", label: "Univ. of Lahore" },
    { value: "MERN", label: "Core stack" },
  ],
};

/** The four layers shown in the 3D "How I build" stack. */
export const stackLayers = [
  { name: "Frontend", detail: "React · Redux · TypeScript · Tailwind", logos: [reactLogo, typescriptLogo] },
  { name: "API", detail: "Node.js · Express · REST · Auth", logos: [nodeLogo, expressLogo] },
  { name: "Database", detail: "MongoDB · PostgreSQL · MySQL", logos: [mongoLogo, postgreLogo] },
  { name: "Cloud & Mobile", detail: "Firebase · Flutter · Vercel · Netlify", logos: [firebaseLogo, flutterLogo] },
];

/** How a project moves from idea to production. */
export const process = [
  { title: "Plan", desc: "Requirements, user flows and a data model before a single line of code." },
  { title: "Design", desc: "Clean, responsive UI in Figma with reusable components." },
  { title: "Build", desc: "React frontend, Node/Express API and database — tested end‑to‑end." },
  { title: "Deploy", desc: "Shipped to the cloud with Git workflows, then monitored and improved." },
];
