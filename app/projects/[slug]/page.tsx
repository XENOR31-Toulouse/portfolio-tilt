import { Children, Fragment, ViewTransition, isValidElement, type ReactElement, type ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { projects } from "@/lib/projects";
import { period } from "@/lib/period";
import { delay, stagger } from "@/lib/motion";
import Tilt from "@/components/Tilt";
import BackToProjects from "@/components/BackToProjects";
import ProjectVisual, { hasProjectVisual } from "@/components/ProjectVisual";
import OrgBadge, { orgs } from "@/components/OrgBadge";
import { JsonLd, personRef } from "@/lib/jsonld";
import { siteUrl } from "@/lib/site";

function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: `${project.title} — Axel Ibanez`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      siteName: "Axel Ibanez",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  const index = projects.indexOf(project);
  const related = project.related ? getProjectBySlug(project.related) : undefined;
  const next = related ?? projects[(index + 1) % projects.length];
  const nextIndex = projects.indexOf(next);
  const nextCover = next.cover ?? next.gallery?.[0];
  const [banner, ...gallery] = project.cover
    ? [project.cover, ...(project.gallery ?? [])]
    : (project.gallery ?? []);
  const parts = project.content ? splitParts(project.content) : [];
  const when = period(project.date);
  const date = when.live ? `${when.label}, en cours` : when.label;

  return (
    <main id="main-content" className="project-detail">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${siteUrl}/projects/${project.slug}`,
          image: `${siteUrl}/projects/${project.slug}/opengraph-image`,
          keywords: project.tags.join(", "),
          inLanguage: "fr-FR",
          creator: personRef,
          ...(project.org && { sourceOrganization: { "@type": "Organization", name: orgs[project.org].name } }),
        }}
      />
      <section className="shell project-hero hero-stage">
        <BackToProjects className="back-link enter" style={delay(0)} />
        {project.org && (
          <p className="project-org enter" style={delay(2)}>
            <OrgBadge org={project.org} />
          </p>
        )}
        <h1>
          <span className="hero-line">
            <span style={delay(2)}>{project.title}</span>
          </span>
        </h1>
        <p className="intro muted enter" style={delay(4)}>
          {project.description}
        </p>
      </section>

      <div className="shell">
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          {project.banner ? (
            <div className="project-banner is-diagram">{project.banner}</div>
          ) : (
          <Tilt className={`project-banner visual-${index % 3}`} max={4}>
            {banner ? (
              <Image
                src={banner}
                alt={`Visuel – ${project.title}`}
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            ) : hasProjectVisual(project.visual) ? (
              <ProjectVisual visual={project.visual!} />
            ) : (
              <div className="project-art" aria-hidden="true">
                <span>{project.tags[0]}</span>
                <strong>{project.visual ?? "</>"}</strong>
                <span>{project.category ?? "DESIGN & DÉVELOPPEMENT"}</span>
              </div>
            )}
            <span className="glare" aria-hidden="true" />
          </Tilt>
          )}
        </ViewTransition>
        {project.stats && (
          <dl className="project-stats">
            {project.stats.map((s) => (
              <div key={s.label} data-reveal>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <aside className="shell project-facts" aria-label="En bref" data-reveal>
        {project.facts?.map((f) => (
          <div key={f.label}>
            <p className="eyebrow">{f.label}</p>
            <p>{f.value}</p>
          </div>
        ))}
        {project.category && (
          <div>
            <p className="eyebrow">Catégorie</p>
            <p>{project.category}</p>
          </div>
        )}
        {date && (
          <div>
            <p className="eyebrow">Année</p>
            <p>{date}</p>
          </div>
        )}
        <div>
          <p className="eyebrow">Stack</p>
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        {project.links?.length ? (
          <div>
            <p className="eyebrow">Liens</p>
            {project.links.map((l) => (
              <a
                key={l.href}
                className="text-link"
                href={l.href}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
              </a>
            ))}
          </div>
        ) : null}
        {project.confidential && (
          <div className="project-confidential">
            <p className="eyebrow">Confidentialité</p>
            <p>{project.confidential}</p>
          </div>
        )}
      </aside>

      <section className="shell project-body">

        <div>
          {project.content && (
            <article className="project-content">
              {parts.map((part, i) => (
                <section key={i} className={`part${part.side ? " is-side" : ""}`}>
                  <div className="part-text">{part.text}</div>
                  {part.figure.length > 0 && <div className="part-figure">{part.figure}</div>}
                </section>
              ))}
            </article>
          )}
          {gallery.length ? (
            <div className="project-gallery">
              {gallery.map((src, i) => (
                <div key={src} data-reveal style={stagger(i)}>
                  <Image
                    src={src}
                    alt={`${project.title} — capture ${i + 1}`}
                    width={1200}
                    height={800}
                    sizes="(max-width: 760px) 100vw, 400px"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="shell next-project"
        data-reveal="title"
      >
        <span className="eyebrow">{related ? "Projet lié" : "Projet suivant"}</span>
        <strong>
          {next.title}
        </strong>
        <span className={`next-preview visual-${nextIndex % 3}`} aria-hidden="true">
          {nextCover ? (
            <Image src={nextCover} alt="" fill sizes="280px" />
          ) : (
            <span className="project-art">
              <strong>{next.visual ?? "</>"}</strong>
            </span>
          )}
        </span>
      </Link>
      <p className="shell project-end">
        <BackToProjects className="back-link" />
      </p>
    </main>
  );
}

type Part = { text: ReactNode[]; figure: ReactNode[]; side: boolean };
const PROSE = new Set(["h2", "h3", "p", "ul"]);
/** Listes de points : assez étroites pour se placer à côté du texte de leur partie. */
const NARROW = new Set(["arch-points", "arch-steps"]);

const classOf = (el: ReactElement) => String((el.props as { className?: string }).className ?? "").split(" ")[0];

/**
 * Découpe le contenu d'une fiche en parties, une par titre h2 : le titre et ses paragraphes d'un
 * côté, les schémas et listes de points de l'autre. Une partie dont les seules figures sont des
 * listes de points se lit en deux colonnes ; les schémas larges restent sous le texte.
 */
function splitParts(content: ReactNode): Part[] {
  const root = isValidElement(content) && content.type === Fragment
    ? (content.props as { children: ReactNode }).children
    : content;
  const parts: Part[] = [];
  let cur: Part | undefined;
  for (const node of Children.toArray(root)) {
    const el = isValidElement(node) ? node : undefined;
    if (!cur || (el && el.type === "h2")) {
      cur = { text: [], figure: [], side: false };
      parts.push(cur);
    }
    const prose = el && typeof el.type === "string" && PROSE.has(el.type) && !classOf(el);
    // Le texte d'introduction s'arrête à la première figure : ce qui suit reste avec elle
    if ((prose || !el) && cur.figure.length === 0) cur.text.push(node);
    else cur.figure.push(node);
  }
  for (const p of parts) {
    p.side = p.figure.length > 0 && p.figure.every((n) => isValidElement(n) && NARROW.has(classOf(n)));
  }
  return parts;
}
