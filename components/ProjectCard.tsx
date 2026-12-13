import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import Tilt from "./Tilt";
import ProjectVisual, { hasProjectVisual } from "./ProjectVisual";
import { stagger } from "@/lib/motion";
import { period } from "@/lib/period";
import OrgBadge, { orgs } from "./OrgBadge";

type Summary = Omit<Project, "content">;

/** Couverture, schéma sur mesure ou visuel générique : le fond d'une carte. */
export function ProjectArt({ project: p, sizes }: { project: Summary; sizes: string }) {
  const cover = p.cover || p.gallery?.[0];
  if (cover)
    return (
      <Image
        src={cover}
        alt=""
        className={p.coverFit === "cover" ? "is-full" : undefined}
        fill
        sizes={sizes}
      />
    );
  if (hasProjectVisual(p.visual)) return <ProjectVisual visual={p.visual!} />;
  return (
    <div className="project-art" aria-hidden="true">
      <span>{p.tags[0]}</span>
      <strong>
        {p.visual ?? (p.slug === "site-vitrine-omena" ? "omena." : "</>")}
      </strong>
      <span>{p.category ?? "DESIGN & DÉVELOPPEMENT"}</span>
    </div>
  );
}

export function LiveChip() {
  return <span className="live-chip">En cours</span>;
}

/**
 * default : carte de l'accueil.
 * feature / compact : page Projets (catégorie + période, un seul lien, sans « Voir le projet → »).
 */
export default function ProjectCard({
  project: p,
  index = 0,
  variant = "default",
}: {
  project: Summary;
  index?: number;
  variant?: "default" | "feature" | "compact";
}) {
  const modern = variant !== "default";
  const { label, live } = period(p.date);
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`project-card${modern ? ` is-${variant}` : ""}`}
      data-reveal
      style={stagger(index)}
    >
      <ViewTransition name={`project-${p.slug}`} share="morph" default="none">
        <Tilt className={`project-image visual-${index % 3}`} max={8}>
          <ProjectArt
            project={p}
            sizes={
              variant === "compact"
                ? "(max-width: 760px) 110px, (max-width: 1000px) 45vw, 22vw"
                : "(max-width: 760px) 90vw, 40vw"
            }
          />
          {p.org && <OrgBadge org={p.org} className="is-overlay" />}
          {modern ? (
            <>
              {live && <LiveChip />}
              <span className="card-open" aria-hidden="true">
                Voir le projet ↗
              </span>
            </>
          ) : (
            <span className="project-arrow" aria-hidden="true">
              ↗
            </span>
          )}
          <span className="glare" aria-hidden="true" />
        </Tilt>
      </ViewTransition>
      {modern ? (
        <div className="project-meta is-plain">
          <span>{p.category}</span>
          <span>{label}</span>
        </div>
      ) : (
        <div className="project-meta">
          <span>
            {String(index + 1).padStart(2, "0")} / {p.tags[0]}
          </span>
          <span>{p.date?.replace(" - *", "")}</span>
        </div>
      )}
      <h3>{p.title}</h3>
      {variant !== "compact" && <p>{p.description}</p>}
      {/* Mobile : l'entreprise et le statut passent sous le titre (la vignette est trop petite) */}
      {modern && (p.org || live) && (
        <div className="card-info">
          {p.org && <span>{orgs[p.org].name}</span>}
          {live && <LiveChip />}
        </div>
      )}
      <div className="tags">
        {p.tags.slice(0, 3).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      {!modern && <span className="card-cta">Voir le projet →</span>}
    </Link>
  );
}
