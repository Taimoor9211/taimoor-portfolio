import pakAgroWebsiteImg from "../assets/images/projects/pakagro-website.png";
import pakAgroPosImg from "../assets/images/projects/pakagro-pos.png";
import pakAgroEmsImg from "../assets/images/projects/pakagro-ems.png";
import pakAgroAdminImg from "../assets/images/projects/pakagro-admin.svg";
import postYourJobImg from "../assets/images/projects/post-your-job.png";
import rayOfHopeImg from "../assets/images/projects/rayofhope.png";
import stylishImg from "../assets/images/projects/stylish.png";
import weatherImg from "../assets/images/projects/Weather.png";
import flatallyImg from "../assets/images/projects/Flatally.png";
import furnsImg from "../assets/images/projects/furns.png";
import typeformImg from "../assets/images/projects/Typeform.png";
import todoImg from "../assets/images/projects/oDo.png";
import calculatorImg from "../assets/images/projects/cal.png";
import weatherClassicImg from "../assets/images/projects/we.png";
import harperImg from "../assets/images/projects/harpar.png";

export const projects = [
  // The slider opens on the first project; the rest follow to its right in this order.
  // Pak Agro: live company systems built at Spark Solutionz (private code, so no GitHub link)
  {
    id: "pak-agro-ems",
    title: "Pak Agro EMS",
    category: "Employee Management",
    description:
      "HR system for staff records, attendance with biometric devices, leave approvals, payroll and payslips, loans, fleet trips and fuel, with role-based access and audit logs.",
    image: pakAgroEmsImg,
    tags: ["React", "Node.js", "Express", "MongoDB", "RBAC"],
    live: "https://ems.pakagrofertilizers.com/",
  },
  {
    id: "pak-agro-pos",
    title: "Agro Mall POS",
    category: "Point of Sale",
    description:
      "Multi-branch POS with billing and receipts, till and day close, customer credit, batch and expiry stock, branch transfers, loyalty cards and offline billing that syncs later.",
    image: pakAgroPosImg,
    tags: ["React", "Node.js", "Express", "MongoDB", "Offline PWA"],
    live: "https://mall.pakagrofertilizers.com/",
  },
  {
    id: "pak-agro-website",
    title: "Pak Agro",
    category: "Company Website & Store",
    description:
      "Live storefront for Pak Agro: crop-wise product catalogue, cart, wishlist, coupons, Raast / Easypaisa / JazzCash checkout and order tracking, plus blog, news and gallery.",
    image: pakAgroWebsiteImg,
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://pakagrofertilizers.com/",
  },
  // UI only, for a UK client
  {
    id: "post-your-job",
    title: "Post Your Job",
    category: "UK Marketplace",
    description:
      "Frontend UI for a UK marketplace where people post a job and get matched with verified providers.",
    image: postYourJobImg,
    tags: ["React", "Vite", "Tailwind CSS"],
    live: "https://post-your-job.vercel.app/",
  },
  {
    id: "pak-agro-admin",
    title: "Pak Agro Admin",
    category: "Admin Panel",
    description:
      "Back office for the store: orders with WhatsApp updates, products and stock, coupons, website content, payment settings, admin roles, two-step sign-in and backups.",
    image: pakAgroAdminImg,
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://admin.pakagrofertilizers.com/",
  },
  {
    id: "ray-of-hope",
    title: "Ray Of Hope",
    category: "Donation Platform",
    description:
      "A donation platform that connects generous people with causes that need them — browse campaigns, contribute and track your impact.",
    image: rayOfHopeImg,
    tags: ["React JS", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Taimoor9211/RayOfHope",
    live: "https://rayofhope.netlify.app/",
  },
  {
    id: "stylish",
    title: "Stylish",
    category: "E‑Commerce Store",
    description:
      "A modern fashion store with curated collections for women, men and kids, powered by live product APIs and a smooth shopping flow.",
    image: stylishImg,
    tags: ["React JS", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/Taimoor9211/stylish",
    live: "https://stylishbytaimoor1.netlify.app/",
  },
  {
    id: "flatally",
    title: "Flatally",
    category: "Roommate Finder",
    description:
      "Helps students and young professionals find compatible roommates through detailed profiles, preferences and easy discovery.",
    image: flatallyImg,
    tags: ["React JS", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Taimoor9211/Flatally",
    live: "https://flatally.vercel.app/",
  },
  {
    id: "my-weather-app",
    title: "My Weather App",
    category: "Weather Dashboard",
    description:
      "Real‑time weather and forecasts for any city, built with React and Vite and wrapped in a clean, responsive interface.",
    image: weatherImg,
    tags: ["React JS", "Vite", "Tailwind CSS"],
    github: "https://github.com/Taimoor9211/My-Weather-App",
    live: "https://weather-app-by-taimoor.netlify.app/",
  },
  {
    id: "furns",
    title: "Furns",
    category: "Furniture Website",
    description:
      "A furniture storefront showcasing home, office and hospital collections with new arrivals, featured products and a newsletter.",
    image: furnsImg,
    tags: ["HTML", "CSS"],
    github: "https://github.com/Taimoor9211/Furniture-Website",
    live: "https://furnitures-by-taimoor.netlify.app/",
  },
  {
    id: "typeform",
    title: "Typeform Clone",
    category: "Landing Page",
    description:
      "A pixel‑faithful landing page clone — turn forms into engaging, on‑brand experiences without writing code.",
    image: typeformImg,
    tags: ["HTML", "Tailwind CSS"],
    github: "https://github.com/Taimoor9211/tailwind-css",
    live: "https://taimoortailwindcss.netlify.app/",
  },
  {
    id: "harper",
    title: "Nature Mort",
    category: "Editorial Landing Page",
    description:
      "An editorial landing page for a still‑life art collection, focused on typography, whitespace and imagery.",
    image: harperImg,
    tags: ["HTML", "CSS"],
    github: "https://github.com/Taimoor9211/landing-page",
    live: "https://taimoorlandingpage.netlify.app/",
  },
  {
    id: "weather-classic",
    title: "Weather App",
    category: "Utility App",
    description:
      "Search any city to see temperature, humidity and wind speed instantly with a simple, intuitive layout.",
    image: weatherClassicImg,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Taimoor9211/WeatherApp",
    live: "https://taimoorweatherapp.netlify.app/",
  },
  {
    id: "todo",
    title: "ToDo App",
    category: "Productivity",
    description: "A lightweight task manager to add, complete and organise your daily to‑dos.",
    image: todoImg,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Taimoor9211/To-Do-List",
    live: "https://taimoor9211.github.io/To-Do-List/",
  },
  {
    id: "calculator",
    title: "Calculator",
    category: "Utility App",
    description: "A clean calculator for everyday arithmetic with clear, delete and keyboard‑friendly controls.",
    image: calculatorImg,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Taimoor9211/Calculator",
    live: "https://taimoorcalculator.netlify.app/",
  },
];
