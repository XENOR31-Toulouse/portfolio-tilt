import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { projects } from "@/lib/projects";
import { delay, stagger } from "@/lib/motion";
import Tilt from "@/components/Tilt";
import Scramble from "@/components/Scramble";
import HeroGlow from "@/components/HeroGlow";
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
  const date = project.date?.replace(" - *", "");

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
        <HeroGlow />
        <BackToProjects className="back-link enter" style={delay(0)} />
        <p className="eyebrow enter" style={delay(1)}>
          <Scramble
            text={`${String(index + 1).padStart(2, "0")} / ${project.category ?? project.tags[0]}${date ? ` / ${date}` : ""}`}
          />
        </p>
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

      <section className="shell project-body">
        <aside className="project-facts" data-reveal>
          {project.facts?.map((f) => (
            <div key={f.label}>
              <p className="eyebrow">{f.label.toUpperCase()}</p>
              <p>{f.value}</p>
            </div>
          ))}
          {project.category && (
            <div>
              <p className="eyebrow">CATÉGORIE</p>
              <p>{project.category}</p>
            </div>
          )}
          {date && (
            <div>
              <p className="eyebrow">ANNÉE</p>
              <p>{date}</p>
            </div>
          )}
          <div>
            <p className="eyebrow">STACK</p>
            <div className="tags">
              {project.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          {project.links?.length ? (
            <div>
              <p className="eyebrow">LIENS</p>
              {project.links.map((l) => (
                <a
                  key={l.href}
                  className="text-link"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          ) : null}
          {project.confidential && (
            <div className="project-confidential">
              <p className="eyebrow">CONFIDENTIALITÉ</p>
              <p>{project.confidential}</p>
            </div>
          )}
        </aside>

        <div>
          {project.content && (
            <article className="project-content">{project.content}</article>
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
        <span className="eyebrow">{related ? "PROJET LIÉ" : "PROJET SUIVANT"}</span>
        <strong>
          {next.title} <span aria-hidden="true">↗</span>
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
    </main>
  );
}
