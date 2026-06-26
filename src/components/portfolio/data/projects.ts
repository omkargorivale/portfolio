import type { Project } from "../types";

export const projects: Project[] = [
  {
    client: "Lenovo",
    title: "T3 — Platform & Event Manager",
    impact: "Real-time event & quiz platform for 2,000+ active users.",
    body: "Built scalable WebSocket architecture, dynamic leaderboards based on accuracy & response time, QR-based attendance, and high-concurrency analytics.",
    stack: ["Next.js", "Node.js", "MySQL", "Socket.IO"],
    metrics: [
      { k: "+50%", v: "engagement" },
      { k: "2k+", v: "live users" },
    ],
    image: "../../src/assets/images/lenovo-t3-events-dashboard.png",
    accent: "from-orange-200/60 to-rose-200/40",
  },
  {
    client: "Lenovo",
    title: "Evolve App",
    impact:
      "Onboarding success rate up ~45% after replacing a broken auto-verification flow.",
    body: "Led solo Android SDK migration from API 30 → 35, resolved WebView regressions across 10+ screens, and built the competitor data-capture module for 100+ sales partners.",
    stack: ["Ionic", "Angular", "SQLite", "Android SDK"],
    metrics: [
      { k: "+45%", v: "onboarding" },
      { k: "10+", v: "screens migrated" },
    ],
    image: "../../src/assets/images/lenovo-evolve-app.png",
    accent: "from-amber-200/60 to-orange-200/40",
  },
  {
    client: "Samsung",
    title: "LLS — Language Localization Solution",
    impact:
      "Offline-first Electron app for localizing 20+ languages in restricted networks.",
    body: "SQLite-backed persistent storage with zero sync errors, Excel bulk import/export with drag-and-drop restructuring, AES-encrypted at rest for enterprise compliance.",
    stack: ["Electron", "React", "SQLite", "i18next", "Crypto.js"],
    metrics: [
      { k: "-40%", v: "manual entry" },
      { k: "20+", v: "languages" },
    ],
    image: "../../src/assets/images/lls.png",
    accent: "from-sky-200/60 to-indigo-200/40",
  },
  {
    client: "Samsung",
    title: "Indonesia Preorder Portal",
    impact:
      "Mobile-optimised portal handling launch-day traffic across a fragmented Android ecosystem.",
    body: "Dynamic conditional promo flows across multiple SKUs and promotion types, reducing promoter input errors at launch.",
    stack: ["React.js", "Node.js", "TypeScript"],
    metrics: [
      { k: "↓", v: "input errors" },
      { k: "↑", v: "cross-device" },
    ],
    image: "../../src/assets/images/preorder.png",
    accent: "from-emerald-200/60 to-teal-200/40",
  },
  {
    client: "Agency",
    title: "ATD — Agency Trade Desk",
    impact:
      "Media Library cutting duplicate uploads by ~60% across Meta, DV360 & YouTube.",
    body: "Modular, reusable React components reduced campaign-creation time by ~2 hours per setup for media teams.",
    stack: ["React", "Redux", "Node.js", "TypeScript"],
    metrics: [
      { k: "-60%", v: "duplicates" },
      { k: "-2h", v: "per setup" },
    ],
    image: "../../src/assets/images/atd.png",
    accent: "from-fuchsia-200/60 to-pink-200/40",
  },
  {
    client: "Adani",
    title: "Field Service App (TSE / Darpan / AKC)",
    impact:
      "Eliminated ~100% of connectivity-related data loss for field teams in low-signal zones.",
    body: "Two-way SQLite ↔ server sync handling 1M+ records for 2,000+ field engineers; resolved 12+ critical bugs and streamlined workflows.",
    stack: ["Ionic", "SQLite", "TypeScript", "Cordova"],
    metrics: [
      { k: "1M+", v: "records" },
      { k: "-25%", v: "escalations" },
    ],
    image: "../../src/assets/images/adani-app.png",
    accent: "from-lime-200/60 to-emerald-200/40",
  },
];
