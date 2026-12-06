import htmlLogo from "../assets/images/tech/html.png";
import cssLogo from "../assets/images/tech/css.png";
import javascriptLogo from "../assets/images/tech/javascript.png";
import reactjsLogo from "../assets/images/tech/reactjs.png";
import reduxLogo from "../assets/images/tech/redux.png";
import flutterLogo from "../assets/images/tech/flutter.png";
import tailwindcssLogo from "../assets/images/tech/tailwindcss.png";
import materialuiLogo from "../assets/images/tech/materialui.png";
import bootstrapLogo from "../assets/images/tech/bootstrap.png";
import springbootLogo from "../assets/images/tech/springboot.png";
import nodejsLogo from "../assets/images/tech/nodejs.png";
import expressjsLogo from "../assets/images/tech/express.png";
import mysqlLogo from "../assets/images/tech/mysql.png";
import mongodbLogo from "../assets/images/tech/mongodb.png";
import firebaseLogo from "../assets/images/tech/firebase.png";
import postgreLogo from "../assets/images/tech/postgre.png";
import cLogo from "../assets/images/tech/c.png";
import cppLogo from "../assets/images/tech/cpp.png";
import javaLogo from "../assets/images/tech/java.png";
import pythonLogo from "../assets/images/tech/python.png";
import csharpLogo from "../assets/images/tech/csharp.png";
import typescriptLogo from "../assets/images/tech/typescript.png";
import gitLogo from "../assets/images/tech/git.png";
import githubLogo from "../assets/images/tech/github.png";
import vscodeLogo from "../assets/images/tech/vscode.png";
import postmanLogo from "../assets/images/tech/postman.png";
import netlifyLogo from "../assets/images/tech/netlify.png";
import figmaLogo from "../assets/images/tech/figma.png";
import vercelLogo from "../assets/images/tech/vercel.png";

export const skillCategories = [
  {
    title: "Frontend",
    blurb: "Fast, responsive interfaces built with modern React tooling.",
    skills: [
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
    ],
  },
  {
    title: "Backend",
    blurb: "APIs, authentication and server logic that scale.",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "REST APIs", logo: postmanLogo },
      { name: "Spring Boot", logo: springbootLogo },
      { name: "Firebase", logo: firebaseLogo },
    ],
  },
  {
    title: "Database",
    blurb: "Relational and NoSQL data, modelled to last.",
    skills: [
      { name: "MongoDB", logo: mongodbLogo },
      { name: "PostgreSQL", logo: postgreLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "Firestore", logo: firebaseLogo },
    ],
  },
  {
    title: "Mobile",
    blurb: "Cross‑platform apps from a single codebase.",
    skills: [
      { name: "Flutter", logo: flutterLogo },
      { name: "Firebase Auth", logo: firebaseLogo },
    ],
  },
  {
    title: "DevOps & Tools",
    blurb: "Version control, API testing, design and one‑click deploys.",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
  {
    title: "Languages",
    blurb: "The fundamentals behind everything I build.",
    skills: [
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "Python", logo: pythonLogo },
      { name: "Java", logo: javaLogo },
      { name: "C#", logo: csharpLogo },
      { name: "C++", logo: cppLogo },
      { name: "C", logo: cLogo },
    ],
  },
];

// Unique list of every skill, used by the scrolling marquee
export const allSkills = Array.from(
  new Map(skillCategories.flatMap((c) => c.skills).map((s) => [s.logo, s])).values()
);

// The MERN core shown in the skills section
export const coreStack = [
  { letter: "M", name: "MongoDB", logo: mongodbLogo },
  { letter: "E", name: "Express", logo: expressjsLogo },
  { letter: "R", name: "React", logo: reactjsLogo },
  { letter: "N", name: "Node.js", logo: nodejsLogo },
];

// One-line note for every tool, shown on its card in the toolkit slider
const skillNotes = {
  "React JS": "Component-driven UIs with hooks and a fast render cycle.",
  Redux: "Predictable global state for larger React apps.",
  TypeScript: "Typed JavaScript that catches bugs before they ship.",
  JavaScript: "The language of the web, front to back.",
  "Tailwind CSS": "Utility-first styling for quick, consistent layouts.",
  "Material UI": "Ready-made React components in Material Design.",
  Bootstrap: "Responsive grid and components out of the box.",
  HTML: "Semantic, accessible page structure.",
  CSS: "Layouts, animation and responsive design.",
  "Node JS": "JavaScript on the server for fast, scalable APIs.",
  "Express JS": "Minimal Node framework for routes and middleware.",
  "REST APIs": "Clean, documented endpoints between client and server.",
  "Spring Boot": "Production-ready Java services with little setup.",
  Firebase: "Auth, hosting and realtime data in one platform.",
  MongoDB: "Flexible document database for modern apps.",
  PostgreSQL: "Robust relational data with powerful queries.",
  MySQL: "Reliable, widely used relational database.",
  Firestore: "Realtime NoSQL documents that sync across clients.",
  Flutter: "Native-feeling iOS and Android apps from one codebase.",
  "Firebase Auth": "Secure sign-in with email, Google and more.",
  Git: "Version control for every line of code.",
  GitHub: "Code hosting, reviews and collaboration.",
  Vercel: "Instant deploys and previews for frontend apps.",
  Netlify: "Continuous deployment for static sites and SPAs.",
  Postman: "Designing, testing and documenting APIs.",
  "VS Code": "The everyday editor, tuned with extensions.",
  Figma: "Interface design, prototypes and hand-off.",
  Python: "Scripting, automation and quick problem solving.",
  Java: "Object-oriented foundations and backend services.",
  "C#": "Typed, modern language for .NET applications.",
  "C++": "Performance-minded programming and algorithms.",
  C: "Low-level fundamentals: memory, pointers and logic.",
};

// Every tool once (by name), with its category, for the toolkit slider
export const toolkit = Array.from(
  new Map(
    skillCategories.flatMap((c) =>
      c.skills.map((s) => [s.name, { ...s, category: c.title, note: skillNotes[s.name] ?? c.blurb }])
    )
  ).values()
);
