"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/projects";
import { delay } from "@/lib/motion";
import { LIST_KEY } from "./BackToProjects";
const categories = [
  "Tous",
  "Applications",
  "Infrastructure",
  "Sites web",
  "Automatisation",
  "Formation",
];
function category(p: Omit<Project, "content">) {
  if (p.category) return p.category;
  return p.tags.includes("Formation")
    ? "Formation"
    : p.tags.includes("Make") || p.tags.includes("n8n")
      ? "Automatisation"
      : p.tags.includes("Rust")
        ? "Infrastructure"
        : p.tags.includes("WordPress") || p.tags.includes("Next.js")
          ? "Sites web"
          : "Applications";
}
type Projects = Omit<Project, "content">[];

// Le HTML statique affiche tous les projets ; les filtres de l'URL s'appliquent à l'hydratation.
export default function ProjectExplorer({ projects }: { projects: Projects }) {
  return (
    <Suspense fallback={<Explorer projects={projects} active="Tous" tag={null} />}>
      <FromUrl projects={projects} />
    </Suspense>
  );
}

// Filtres partageables : ?cat=Sites web ou ?tag=Java (liens depuis les compétences)
function FromUrl({ projects }: { projects: Projects }) {
  const q = useSearchParams();
  const cat = q.get("cat");
  // Mémorise les filtres pour que « ← Tous les projets » y ramène
  const query = q.toString();
  useEffect(() => {
    sessionStorage.setItem(LIST_KEY, query ? `?${query}` : "");
  }, [query]);
  return (
    <Explorer
      projects={projects}
      active={cat && categories.includes(cat) ? cat : "Tous"}
      tag={q.get("tag")}
    />
  );
}

function Explorer({
  projects,
  active,
  tag,
}: {
  projects: Projects;
  active: string;
  tag: string | null;
}) {
  // replaceState met à jour useSearchParams sans recharger la page
  const update = (cat: string, t: string | null) => {
    const q = new URLSearchParams();
    if (cat !== "Tous") q.set("cat", cat);
    if (t) q.set("tag", t);
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  };

  const visible = projects.filter(
    (p) =>
      (active === "Tous" || category(p) === active) &&
      (!tag || p.tags.includes(tag)),
  );
  return (
    <>
      <div
        className="filters enter"
        style={delay(5)}
        aria-label="Filtrer les projets"
      >
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={active === c}
            onClick={() => update(c, tag)}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="result-count" aria-live="polite">
        {visible.length} projet{visible.length > 1 ? "s" : ""}
        {tag && (
          <>
            {" "}avec <strong>{tag}</strong>{" "}
            <button className="clear-tag" onClick={() => update(active, null)}>
              Retirer ce filtre ✕
            </button>
          </>
        )}
      </p>
      <div key={`${active}-${tag}`} className="project-grid explorer swap">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
        ))}
      </div>
    </>
  );
}
