import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Tilt from "@/components/Tilt";
import HeroGlow from "@/components/HeroGlow";
import Scramble from "@/components/Scramble";
import CopyEmail from "@/components/CopyEmail";
import MobileCta from "@/components/MobileCta";
import XpList from "@/components/XpList";
import { delay, stagger } from "@/lib/motion";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";

export const metadata = { alternates: { canonical: "/" } };
const stack = [
  "Java / Spring Boot",
  "React & Angular",
  "PostgreSQL",
  "Docker / CI-CD",
  "Rust & automatisation",
];
const years = new Date().getFullYear() - 2022;
const stats = [
  { value: `${years} ans`, label: "d’expérience full stack" },
  { value: String(projects.length), label: "projets à explorer", href: "/projects" },
  { value: "BAC+5", label: "MBA Développeur Full Stack" },
];
// Nombre de projets qui utilisent chaque compétence (tags de lib/projects)
// Compétence → étiquette des fiches projet, quand les noms diffèrent
const skillTag = (skill: string) =>
  ({ "HTML / CSS": "HTML", "API REST": "API" } as Record<string, string>)[skill] ?? skill;
const projectCount = (skill: string) =>
  projects.filter((p) => p.tags.includes(skillTag(skill))).length;
export default function Home() {
  return (
    <main id="main-content">
      <JsonLd data={homeJsonLd} />
      <div className="hero-stage">
        <HeroGlow />
        <section className="shell hero">
          <div>
            <div className="hero-id enter" style={delay(0)}>
              <Image
                className="hero-avatar"
                src="/images/profile.webp"
                alt=""
                width={56}
                height={56}
              />
              <div>
                <strong className="hero-name">Axel Ibanez</strong>
                <p className="hero-status">
                  <span className="status-dot" aria-hidden="true" />
                  Ouvert aux opportunités · Toulouse
                  <span className="hero-status-extra"> · actuellement chez Omena</span>
                </p>
              </div>
            </div>
            <h1>
              {["Des idées.", "Du code."].map((l, i) => (
                <span key={l} className="hero-line">
                  <span style={delay(i + 1)}>{l}</span>
                </span>
              ))}
              <span className="hero-line">
                <em style={delay(3)}>
                  Du <span className="scribble">concret.</span>
                </em>
              </span>
            </h1>
            <p className="intro muted enter" style={delay(5)}>
              Développeur full stack Java / Spring et React / Angular, {years}{" "}
              ans d’expérience. Je conçois des applications web et des outils
              logiciels maintenables, de l’API à l’interface.
            </p>
            <div className="actions enter" style={delay(6)}>
              <Link className="button primary" href="#projets">
                Voir mes projets ↓
              </Link>
              <CopyEmail />
              <a className="cv-link" href="/cv/Axel_Ibanez_CV.pdf" download>
                ou télécharger le CV ↗
              </a>
            </div>
            <dl className="hero-stats enter" style={delay(7)}>
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>
                    {s.href ? (
                      <Link href={s.href}>
                        {s.value} <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      s.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <Tilt className="portrait-tilt" max={9}>
            <div className="portrait">
              <Image
                src="/images/profile.webp"
                alt="Axel Ibanez"
                fill
                sizes="(max-width: 760px) 90vw, 440px"
                priority
              />
              <span className="glare" aria-hidden="true" />
              <span className="portrait-badge" aria-hidden="true">
                <b>&lt;/&gt;</b> Java · React · Rust
              </span>
              <div className="portrait-caption">
                De la curiosité
                <br />
                <strong>à la création.</strong>
                <span className="asterisk" aria-hidden="true" />
              </div>
            </div>
          </Tilt>
        </section>
      </div>
      <div className="stack-strip">
        <div className="shell">
          <span>MON TERRAIN DE JEU</span>
          <div className="marquee">
            <ul className="marquee-track">
              {[0, 1, 2, 3].flatMap((copy) =>
                stack.map((s) => (
                  <li key={`${copy}-${s}`} aria-hidden={copy > 0 || undefined}>
                    {s}
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
      <section id="projets" className="shell section">
        <div className="section-heading" data-reveal="title">
          <div>
            <p className="eyebrow"><span className="eyebrow-num">01 /</span> <Scramble text="PROJETS SÉLECTIONNÉS" /></p>
            <h2>
              Du code, mais surtout
              <br />
              <em className="scribble">des solutions.</em>
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            Tous les projets ({projects.length}) ↗
          </Link>
        </div>
        <div className="project-grid featured-grid">
          {projects.filter((p) => p.featured).slice(0, 3).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>
      <section id="parcours" className="shell section journey">
        <div className="journey-intro" data-reveal="title">
          <p className="eyebrow"><span className="eyebrow-num">02 /</span> <Scramble text="PARCOURS" /></p>
          <h2>
            Apprendre.
            <br />
            Construire.
            <br />
            <em className="scribble">Évoluer.</em>
          </h2>
          <p className="intro muted">{profile.about}</p>
          <Link className="button" href="/cv">
            Voir mon CV ↗
          </Link>
        </div>
        <XpList experience={profile.experience} />
      </section>
      <section id="competences" className="section skills-section">
        <div className="shell">
          <div data-reveal="title">
            <p className="eyebrow"><span className="eyebrow-num">03 /</span> <Scramble text="COMPÉTENCES & CURIOSITÉ" /></p>
            <h2>
              Une vision <em className="scribble">full stack.</em>
            </h2>
          </div>
          <div className="skill-grid">
            {profile.skills.groups.map((g, i) => (
              <article key={g.label} className="skill-card" data-reveal style={stagger(i)}>
                <h3>
                  <span className="skill-num">{String(i + 1).padStart(2, "0")}</span>
                  {g.label}
                </h3>
                <div className="tags">
                  {g.items.map((s) => {
                    const n = projectCount(s);
                    return n ? (
                      <Link key={s} href={`/projects?tag=${encodeURIComponent(skillTag(s))}`}>
                        {s}
                        <small>
                          {n} projet{n > 1 ? "s" : ""} →
                        </small>
                      </Link>
                    ) : (
                      <span key={s}>{s}</span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
          <div className="extra-grid">
            {profile.education.map((e, i) => (
              <article key={e.label} data-reveal style={stagger(i)}>
                <p className="eyebrow">{e.period || "FORMATION"}</p>
                <h3>{e.label}</h3>
                <p className="muted">{e.school}</p>
              </article>
            ))}
            <article className="is-beyond" data-reveal style={stagger(3)}>
              <p className="eyebrow">AU-DELÀ DU CODE</p>
              <p>{profile.interests.join(" · ")}</p>
              <p className="muted">
                {profile.languages.map((l) => `${l.label} — ${l.level}`).join(" / ")}
              </p>
            </article>
          </div>
        </div>
      </section>
      <section id="contact" className="shell contact-section">
        <div className="contact-card">
          <div data-reveal="title">
            <p className="eyebrow"><span className="eyebrow-num">04 /</span> <Scramble text="ET SI ON ÉCHANGEAIT ?" /></p>
            <h2>
              Votre prochain projet
              <br />
              <em>
                commence <span className="scribble">ici.</span>
              </em>
            </h2>
          </div>
          <a className="contact-email" href={`mailto:${profile.contact.email}`}>
            {profile.contact.email}
          </a>
          <div className="actions">
            <CopyEmail className="button primary" />
            <a className="button" href="/cv/Axel_Ibanez_CV.pdf" download>
              Télécharger mon CV
            </a>
          </div>
          <p className="contact-links">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </p>
        </div>
      </section>
      <MobileCta />
    </main>
  );
}
