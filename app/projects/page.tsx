import { projects } from "@/lib/projects";
import ProjectExplorer from "@/components/ProjectExplorer";
import { delay } from "@/lib/motion";
import Scramble from "@/components/Scramble";
import HeroGlow from "@/components/HeroGlow";
export const metadata = {
  title: "Projets — Axel Ibanez",
  description:
    "Applications web, API Java, automatisation et infrastructure : les projets d’Axel Ibanez, développeur full stack à Toulouse, avec la stack et les choix techniques de chacun.",
  alternates: { canonical: "/projects" },
};

// Chiffres clés calculés depuis les données, pour rester justes quand un projet s'ajoute
const orgCount = new Set(projects.map((p) => p.org).filter(Boolean)).size;
const years = projects.flatMap((p) => (p.date?.match(/\d{4}/g) ?? []).map(Number));
const first = Math.min(...years);
const last = Math.max(...years);

export default function ProjectsIndex() {
  // Les cartes n'ont besoin ni du contenu ni du schéma de la page détail
  const summaries = projects.map(({ content, banner, ...p }) => {
    void content;
    void banner;
    return p;
  });
  return (
    <main id="main-content" className="shell section projects-page hero-stage">
      <HeroGlow />
      <header className="projects-head">
        <p className="eyebrow enter" style={delay(0)}>
          <Scramble text="LE PORTFOLIO" />
        </p>
        <h1>
          <span className="hero-line">
            <span style={delay(1)}>Des idées qui</span>
          </span>{" "}
          <span className="hero-line">
            <em style={delay(2)}>
              prennent <span className="scribble">forme.</span>
            </em>
          </span>
        </h1>
        <div className="projects-sub">
          <p className="intro muted enter" style={delay(3)}>
            Interfaces web, API Java, orchestration et outillage
            d’infrastructure, présentés par leurs choix techniques. Les projets
            internes sont décrits sans exposer leur finalité métier.
          </p>
          <dl className="projects-stats enter" style={delay(4)}>
            <div>
              <dt>projets</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>entreprises et clients</dt>
              <dd>{orgCount}</dd>
            </div>
            <div>
              <dt>{last - first} ans de projets</dt>
              <dd>
                {first} → {last}
              </dd>
            </div>
          </dl>
        </div>
      </header>
      <ProjectExplorer projects={summaries} />
    </main>
  );
}
