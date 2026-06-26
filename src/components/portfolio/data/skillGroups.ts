import { Code2, Server, Smartphone, Database, Layers, Bot } from "lucide-react";
import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    icon: Code2,
    title: "Frontend",
    items: ["React.js", "Next.js", "Angular", "Redux", "RxJS", "Tailwind", "SCSS"],
  },
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "NestJS", "Express", "REST APIs", "Microservices", "WebSockets"],
  },
  {
    icon: Smartphone,
    title: "Mobile & Desktop",
    items: ["Ionic", "Electron.js", "Cordova", "Android SDK 30-35", "Offline-first"],
  },
  {
    icon: Database,
    title: "Data & Storage",
    items: ["MySQL", "SQLite", "IndexedDB", "AES (Crypto.js)", "Bi-directional sync"],
  },
  {
    icon: Layers,
    title: "Practices",
    items: ["Agile/Scrum", "RBAC", "Component-driven", "Code reviews", "Perf optimisation"],
  },
  {
    icon: Bot,
    title: "AI Tooling",
    items: ["GitHub Copilot", "Claude.ai", "Windsurf", "Gemini", "Figma", "Postman"],
  },
];
