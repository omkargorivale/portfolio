import type { LucideIcon } from "lucide-react";

export interface Stat {
  n: string;
  l: string;
}

export interface JourneyItem {
  year: string;
  title: string;
  body: string;
}

export interface SkillGroup {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export interface ProjectMetric {
  k: string;
  v: string;
}

export interface Project {
  client: string;
  title: string;
  impact: string;
  body: string;
  stack: string[];
  metrics: ProjectMetric[];
  image: string;
  accent: string;
}

export interface Review {
  quote: string;
  name: string;
  role: string;
}

export interface ContactLink {
  icon: LucideIcon;
  label: string;
  href: string;
}
