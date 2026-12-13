import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { experienceYears, profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { period } from "@/lib/period";
import { projectCount, skillTag } from "@/lib/skills";
import { delay, stagger } from "@/lib/motion";
import Tilt from "@/components/Tilt";
import Scramble from "@/components/Scramble";
import HeroGlow from "@/components/HeroGlow";
import CopyEmail from "@/components/CopyEmail";
import OrgBadge from "@/components/OrgBadge";
import { LiveChip } from "@/components/ProjectCard";
import SectionNav from "@/components/SectionNav";
import CvMobileBar from "@/components/CvMobileBar";

export const metadata: Metadata = {
  title: "CV — Axel Ibanez | Développeur Full Stack",
  description:
    `Parcours, compétences et réalisations techniques d’Axel Ibanez, développeur Full Stack chez ${profile.company} à Toulouse. CV disponible en PDF.`,
  alternates: { canonical: "/cv" },
};

const cvPdf = "/cv/Axel_Ibanez_CV.pdf";

const sections = [
  { id: "experience", label: "Expérience" },
  { id: "competences", label: "Compétences" },
  { id: "realisations", label: "Réalisations" },
  { id: "formation", label: "Formation" },
];

const featuredProjects = projects.filter((project) => project.featured);

export default function CvPage() {
  return (
    <main id="main-content" className="cv-page">
      <section className="shell cv-hero hero-stage" aria-labelledby="cv-heading">
        <HeroGlow />
        <div className="cv-hero-copy">
          <p className="eyebrow enter" style={delay(0)}>
            <span className="eyebrow-num">MON CV /</span> <Scramble text="MIS À JOUR EN DÉCEMBRE 2026" />
          </p>
          <h1 id="cv-heading">
            <span className="hero-line">
              <span style={delay(1)}>Du parcours.</span>
            </span>
            <span className="hero-line">
              <em style={delay(2)}>
                À la <span className="scribble">pratique.</span>
              </em>
            </span>
          </h1>
          <p className="intro muted enter" style={delay(4)}>
            {profile.headline}, {experienceYears} ans d’expérience. En poste chez{" "}
            {profile.company} à Toulouse, je conçois des applications web et des
            outils logiciels, de l’interface au déploiement.
          </p>
          <div className="actions enter" style={delay(5)}>
            <a className="button primary" href={cvPdf} download="Axel_Ibanez_CV.pdf">
              Télécharger le CV (PDF) <span aria-hidden="true">↓</span>
            </a>
            <CopyEmail />
          </div>
          <p className="cv-download-hint enter" style={delay(6)}>
            PDF A4 · 1 page · même contenu que cette page
          </p>
        </div>

        <Tilt className="cv-identity-tilt" max={7}>
          <aside className="cv-identity" aria-label="En bref">
            <div className="cv-identity-top">
              <Image
                src="/images/profile.webp"
                alt="Portrait d’Axel Ibanez"
                width={64}
                height={64}
                sizes="64px"
                className="cv-avatar"
                priority
              />
              <div className="cv-identity-name">
                <h2>{profile.name}</h2>
                <p className="cv-role">{profile.title} · Toulouse</p>
              </div>
              <span className="cv-identity-mark asterisk" aria-hidden="true" />
            </div>
            <p className="cv-status">
              <span className="status-dot" aria-hidden="true" />
              En poste chez {profile.company} · {profile.status.toLowerCase()}
            </p>
            <dl className="cv-figures">
              <div>
                <dt>d’expérience</dt>
                <dd>{experienceYears} ans</dd>
              </div>
              <div>
                <dt>projets</dt>
                <dd>{projects.length}</dd>
              </div>
              <div>
                <dt>{profile.degree.short}</dt>
                <dd>{profile.degree.level}</dd>
              </div>
            </dl>
            <div className="cv-contact-links">
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <Link href="/">axelibanez.dev ↗</Link>
            </div>
            <span className="glare" aria-hidden="true" />
          </aside>
        </Tilt>
      </section>

      <SectionNav items={sections} className="cv-toc">
        <a className="cv-toc-pdf" href={cvPdf} download="Axel_Ibanez_CV.pdf">
          PDF <span aria-hidden="true">↓</span>
        </a>
      </SectionNav>

      <div className="shell cv-detail">
        <section id="experience" className="cv-block" aria-labelledby="cv-experience-title">
          <div data-reveal="title">
            <p className="eyebrow"><span className="eyebrow-num">01 /</span> <Scramble text="EXPÉRIENCE" /></p>
            <h2 id="cv-experience-title">Concevoir. Développer. <em className="scribble">Livrer.</em></h2>
          </div>
          <ol className="cv-experience-list">
            {profile.experience.map((experience) => {
              const current = experience.period.startsWith("Depuis");
              const linked = "projects" in experience ? experience.projects : [];
              return (
                <li
                  className={`cv-experience${current ? " is-current" : ""}`}
                  key={`${experience.company}-${experience.period}-${experience.role}`}
                >
                  <p className="cv-period">
                    {experience.period.includes("**") ? "Avant 2022" : experience.period.replace(" - ", " → ")}
                    {current && <span className="cv-now">En cours</span>}
                  </p>
                  <h3>{experience.role}</h3>
                  <p className="cv-company">{experience.company}</p>
                  <ul className="cv-highlights">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  {linked.length > 0 && (
                    <p className="cv-linked">
                      <span>Projets liés</span>
                      {linked.map((l) => (
                        <Link key={l.slug} href={`/projects/${l.slug}`}>
                          {l.label} <span aria-hidden="true">→</span>
                        </Link>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <aside id="competences" className="cv-side-card cv-skills" aria-labelledby="cv-skills-title" data-reveal>
          <p className="eyebrow"><span className="eyebrow-num">02 /</span> <Scramble text="COMPÉTENCES" /></p>
          <h2 id="cv-skills-title">Boîte à outils</h2>
          <p className="cv-skills-hint">Chaque compétence mène à ses projets.</p>
          {profile.skills.groups.map((group) => (
            <div className="cv-skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <div className="cv-skill-tags">
                {group.items.map((skill) => {
                  const n = projectCount(skill);
                  return n ? (
                    <Link key={skill} href={`/projects?tag=${encodeURIComponent(skillTag(skill))}`}>
                      {skill} <small>{n} →</small>
                    </Link>
                  ) : (
                    <span key={skill}>{skill}</span>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>
      </div>

      <section id="realisations" className="shell cv-block cv-projects" aria-labelledby="cv-projects-title">
        <div className="cv-projects-head" data-reveal="title">
          <div>
            <p className="eyebrow"><span className="eyebrow-num">03 /</span> <Scramble text="RÉALISATIONS RÉCENTES" /></p>
            <h2 id="cv-projects-title">La technique <em className="scribble">en action.</em></h2>
          </div>
          <Link className="cv-all-projects" href="/projects">
            Tous les projets ({projects.length}) <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="cv-project-grid">
          {featuredProjects.map((project, index) => {
            const { label, live } = period(project.date);
            return (
              <Link
                className="cv-project-card"
                href={`/projects/${project.slug}`}
                key={project.slug}
                data-reveal
                style={stagger(index)}
              >
                <span className="cv-project-meta">
                  {project.org ? <OrgBadge org={project.org} /> : <span className="cv-project-perso">Projet personnel</span>}
                  <span className="cv-project-year">{label}</span>
                  {live && <LiveChip />}
                </span>
                <strong>{project.title}</strong>
                <span className="cv-project-stack">{project.tags.slice(0, 3).join(" · ")}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="formation" className="shell cv-bottom" aria-label="Formation, langues et contact">
        <div className="cv-side-card" data-reveal>
          <p className="eyebrow"><span className="eyebrow-num">04 /</span> <Scramble text="FORMATION" /></p>
          <div className="cv-education-list">
            {profile.education.map((education) => (
              <div className="cv-education" key={education.label}>
                {education.period && <p>{education.period.replace(" - ", " → ")}</p>}
                <h3>{education.label}</h3>
                <span>{education.school}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-side-card" data-reveal style={stagger(1)}>
          <p className="eyebrow"><span className="eyebrow-num">05 /</span> <Scramble text="EN DEHORS DU CODE" /></p>
          <ul className="cv-mini-list">
            {profile.languages.map((language) => (
              <li key={language.label}>
                <strong>{language.label}</strong>
                <span>{language.level}</span>
              </li>
            ))}
          </ul>
          <p className="muted">{profile.interests.join(" · ")}</p>
        </div>

        <div className="cv-final-cta" data-reveal style={stagger(2)}>
          <p className="cv-final-kicker">Et maintenant ?</p>
          <h2>Un poste ou une mission à me proposer ?</h2>
          <div className="cv-final-actions">
            <CopyEmail className="button cv-final-copy" />
            <a className="button cv-final-link" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <a className="cv-final-pdf" href={cvPdf} download="Axel_Ibanez_CV.pdf">
            ou télécharger le CV (PDF) ↓
          </a>
        </div>
      </section>

      <CvMobileBar pdf={cvPdf} />
    </main>
  );
}
