import { Code2, Database, Languages, Server, Smartphone, Wrench } from "lucide-react";

/** Icon for each skill category (falls back to Code2). */
const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Mobile: Smartphone,
  "DevOps & Tools": Wrench,
  Languages: Languages,
};

export const iconFor = (title) => categoryIcons[title] ?? Code2;
