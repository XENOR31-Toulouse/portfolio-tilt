import { projects } from "@/lib/projects";

// Compétence → étiquette des fiches projet, quand les noms diffèrent
export const skillTag = (skill: string) =>
  ({ "HTML / CSS": "HTML", "API REST": "API" } as Record<string, string>)[skill] ?? skill;

// Nombre de projets qui utilisent une compétence (tags de lib/projects)
export const projectCount = (skill: string) =>
  projects.filter((p) => p.tags.includes(skillTag(skill))).length;
