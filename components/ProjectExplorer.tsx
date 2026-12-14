"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ProjectCard, { LiveChip, ProjectArt } from "./ProjectCard";
import OrgBadge, { orgs, type Org } from "./OrgBadge";
import CopyEmail from "./CopyEmail";
import type { Project } from "@/lib/projects";
import { delay } from "@/lib/motion";
import { endYear, period } from "@/lib/period";
import { LIST_KEY } from "./BackToProjects";

const categories = [
  "Tous",
  "Applications",
  "Sites web",
  "Automatisation",
  "Infrastructure",
  "Formation",
];
const OTHERS = "autres"; // projets sans entreprise affichée
const orgKeys = Object.keys(orgs) as Org[];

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
type View = "grille" | "liste";
type Sort = "selection" | "recent";
type Filters = { cat: string; tag: string | null; org: string | null; view: View; sort: Sort };
const initial: Filters = { cat: "Tous", tag: null, org: null, view: "grille", sort: "selection" };

const matches = (p: Projects[number], f: Filters) =>
  (f.cat === "Tous" || category(p) === f.cat) &&
  (!f.tag || p.tags.includes(f.tag)) &&
  (!f.org || (f.org === OTHERS ? !p.org : p.org === f.org));

const orgName = (o: string) => (o === OTHERS ? "Autres projets" : orgs[o as Org].name);

// Le HTML statique affiche tous les projets ; les filtres de l'URL s'appliquent à l'hydratation.
export default function ProjectExplorer({ projects }: { projects: Projects }) {
  return (
    <Suspense fallback={<Explorer projects={projects} filters={initial} />}>
      <FromUrl projects={projects} />
    </Suspense>
  );
}

// Filtres partageables : ?cat=Sites web, ?tag=Java (liens depuis les compétences), ?org=omena, ?vue=liste, ?tri=recent
function FromUrl({ projects }: { projects: Projects }) {
  const q = useSearchParams();
  const cat = q.get("cat");
  const org = q.get("org");
  // Mémorise vue, tri et filtres pour la session : on les retrouve en revenant sur /projects,
  // quel que soit le lien suivi. Une adresse avec ses propres filtres (?tag=Java…) reste prioritaire.
  const query = q.toString();
  const restored = useRef(false);
  useEffect(() => {
    if (!restored.current) {
      restored.current = true;
      const saved = sessionStorage.getItem(LIST_KEY);
      if (!query && saved) {
        window.history.replaceState(null, "", saved);
        return;
      }
    }
    sessionStorage.setItem(LIST_KEY, query ? `?${query}` : "");
  }, [query]);
  return (
    <Explorer
      projects={projects}
      filters={{
        cat: cat && categories.includes(cat) ? cat : "Tous",
        tag: q.get("tag"),
        org: org && (org === OTHERS || org in orgs) ? org : null,
        view: q.get("vue") === "liste" ? "liste" : "grille",
        sort: q.get("tri") === "recent" ? "recent" : "selection",
      }}
    />
  );
}

function Explorer({ projects, filters: f }: { projects: Projects; filters: Filters }) {
  const sheet = useRef<HTMLDialogElement>(null);
  // Au chargement, la grille entre avec le reste de la page ; ensuite, chaque filtre la rejoue
  const [touched, setTouched] = useState(false);

  // replaceState met à jour useSearchParams sans recharger la page
  const update = (patch: Partial<Filters>) => {
    setTouched(true);
    const n = { ...f, ...patch };
    const q = new URLSearchParams();
    if (n.cat !== "Tous") q.set("cat", n.cat);
    if (n.tag) q.set("tag", n.tag);
    if (n.org) q.set("org", n.org);
    if (n.view === "liste") q.set("vue", "liste");
    if (n.sort === "recent") q.set("tri", "recent");
    const qs = q.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  };
  const reset = () => update({ cat: "Tous", tag: null, org: null });

  // Nombres « à facettes » : ce que donnerait chaque choix avec les autres filtres actifs
  const count = (patch: Partial<Filters>) =>
    projects.filter((p) => matches(p, { ...f, ...patch })).length;

  let visible = projects.filter((p) => matches(p, f));
  if (f.sort === "recent")
    visible = [...visible].sort((a, b) => endYear(b.date) - endYear(a.date));

  const filtered = f.cat !== "Tous" || !!f.org || !!f.tag;
  const active = (f.cat !== "Tous" ? 1 : 0) + (f.org ? 1 : 0) + (f.tag ? 1 : 0);
  // « À la une » : les 3 premiers projets vedettes, seulement sans filtre et en grille
  const featured = !filtered && f.view === "grille" ? projects.filter((p) => p.featured).slice(0, 3) : [];
  const rest = visible.filter((p) => !featured.includes(p));

  const catButtons = categories.map((c) => (
    <button key={c} type="button" aria-pressed={f.cat === c} onClick={() => update({ cat: c })}>
      {c} <span className="count">{count({ cat: c })}</span>
    </button>
  ));
  const viewToggle = (
    <div className="view-toggle" role="group" aria-label="Affichage">
      <button type="button" aria-pressed={f.view === "grille"} onClick={() => update({ view: "grille" })}>
        <span aria-hidden="true">▦</span> Grille
      </button>
      <button type="button" aria-pressed={f.view === "liste"} onClick={() => update({ view: "liste" })}>
        <span aria-hidden="true">☰</span> Liste
      </button>
    </div>
  );
  const sortSelect = (
    <label className="sort-select">
      Trier
      <select value={f.sort} onChange={(e) => update({ sort: e.target.value as Sort })}>
        <option value="selection">Sélection</option>
        <option value="recent">Plus récents</option>
      </select>
    </label>
  );
  const orgCount = (o: string | null) => count({ org: o });

  return (
    <>
      <div className="explorer-bar enter" style={delay(4)}>
        <div className="filters" role="group" aria-label="Filtrer par catégorie">
          {catButtons}
        </div>
        <div className="explorer-tools">
          <OrgMenu value={f.org} count={orgCount} onChange={(o) => update({ org: o })} />
          {viewToggle}
        </div>
        <button
          type="button"
          className="filters-open"
          aria-haspopup="dialog"
          onClick={() => sheet.current?.showModal()}
        >
          <svg className="filters-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 4h7M13 4h1M2 12h1M7 12h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="11" cy="4" r="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="5" cy="12" r="2" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg> Filtres
          {active > 0 && <span className="count">{active}</span>}
        </button>
      </div>

      {featured.length > 0 && (
        <section className="featured-block enter" style={delay(5)} aria-labelledby="a-la-une">
          <div className="block-head">
            <div>
              <h2 id="a-la-une">Trois projets pour commencer</h2>
            </div>
          </div>
          <div className="featured-bento">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} variant="feature" />
            ))}
          </div>
        </section>
      )}

      <div className={`block-head${touched ? "" : " enter"}`} style={delay(6)}>
        {featured.length > 0 ? (
          <div>
            <h2>
              {rest.length} autres réalisations
            </h2>
          </div>
        ) : (
          <div className="result-line">
            <p className="result-count" aria-live="polite">
              {visible.length} projet{visible.length > 1 ? "s" : ""}
            </p>
            {filtered && (
              <>
                {f.cat !== "Tous" && (
                  <button type="button" className="filter-chip" onClick={() => update({ cat: "Tous" })}>
                    {f.cat} <span aria-hidden="true">✕</span>
                    <span className="sr-only">(retirer)</span>
                  </button>
                )}
                {f.org && (
                  <button type="button" className="filter-chip" onClick={() => update({ org: null })}>
                    {orgName(f.org)} <span aria-hidden="true">✕</span>
                    <span className="sr-only">(retirer)</span>
                  </button>
                )}
                {f.tag && (
                  <button type="button" className="filter-chip" onClick={() => update({ tag: null })}>
                    {f.tag} <span aria-hidden="true">✕</span>
                    <span className="sr-only">(retirer)</span>
                  </button>
                )}
                {active > 1 && (
                  <button type="button" className="clear-all" onClick={reset}>
                    Tout effacer
                  </button>
                )}
              </>
            )}
          </div>
        )}
        {sortSelect}
      </div>

      {visible.length === 0 ? (
        <div className="explorer-empty">
          <span aria-hidden="true">∅</span>
          <p className="empty-title">Aucun projet avec ces filtres</p>
          <p className="muted">Essaie une autre catégorie ou retire le filtre Entreprise.</p>
          <button type="button" className="button" onClick={reset}>
            Réinitialiser les filtres
          </button>
        </div>
      ) : f.view === "liste" ? (
        <>
        <div className="list-head" aria-hidden="true">
          <span>Projet</span>
          <span>Entreprise</span>
          <span>Catégorie</span>
          <span>Stack</span>
          <span>Période</span>
        </div>
        <ul key={`${f.cat}-${f.tag}-${f.org}-${f.sort}`} className={`project-list ${touched ? "swap" : "enter"}`}
          style={delay(6)}>
          {visible.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </ul>
        </>
      ) : (
        <div
          key={`${f.cat}-${f.tag}-${f.org}-${f.sort}`}
          className={`project-grid is-compact explorer ${touched ? "swap" : "enter"}`}
          style={delay(6)}
        >
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} variant="compact" />
          ))}
          {featured.length > 0 && <ContactCard />}
        </div>
      )}

      <dialog
        ref={sheet}
        className="filter-sheet"
        aria-labelledby="filtres-titre"
        onClick={(e) => e.target === e.currentTarget && sheet.current?.close()}
      >
        <div className="sheet-body">
          <span className="sheet-handle" aria-hidden="true" />
          <div className="sheet-head">
            <h2 id="filtres-titre">Filtres</h2>
            <button type="button" className="clear-all" onClick={reset}>
              Tout effacer
            </button>
          </div>
          <p className="eyebrow">Catégorie</p>
          <div className="filters is-wrap" role="group" aria-label="Catégorie">
            {catButtons}
          </div>
          <p className="eyebrow">Entreprise</p>
          <OrgOptions value={f.org} count={orgCount} onChange={(o) => update({ org: o })} />
          <p className="eyebrow">Affichage</p>
          {viewToggle}
          <button type="button" className="button primary sheet-done" onClick={() => sheet.current?.close()}>
            {visible.length === 0
              ? "Fermer"
              : visible.length === 1
                ? "Voir le projet"
                : `Voir les ${visible.length} projets`}
          </button>
        </div>
      </dialog>
    </>
  );
}

function OrgLogo({ org }: { org: Org }) {
  const { logo, bg } = orgs[org];
  return (
    <Image
      className="org-logo"
      src={logo}
      alt=""
      width={20}
      height={20}
      unoptimized={logo.endsWith(".svg")}
      style={bg === "transparent" ? { padding: 0, background: "none" } : { background: bg }}
    />
  );
}

function OrgOptions({
  value,
  count,
  onChange,
}: {
  value: string | null;
  count: (o: string | null) => number;
  onChange: (o: string | null) => void;
}) {
  const option = (o: string | null, label: string, logo?: Org) => (
    <button
      key={o ?? "toutes"}
      type="button"
      aria-pressed={value === o}
      disabled={value !== o && count(o) === 0}
      onClick={() => onChange(o)}
    >
      {logo ? <OrgLogo org={logo} /> : <span className="org-logo is-empty" />}
      <span className="org-option-name">{label}</span>
      <span className="count">{count(o)}</span>
    </button>
  );
  return (
    <div className="org-options" role="group" aria-label="Entreprise">
      {option(null, "Toutes")}
      {orgKeys.map((o) => option(o, orgs[o].name, o))}
      <hr />
      {option(OTHERS, "Autres projets")}
    </div>
  );
}

function OrgMenu({
  value,
  count,
  onChange,
}: {
  value: string | null;
  count: (o: string | null) => number;
  onChange: (o: string | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div className="org-menu" ref={ref}>
      <button type="button" className="org-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="muted">Entreprise</span>
        <strong>{value ? orgName(value) : "Toutes"}</strong>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className="org-popover">
          <OrgOptions
            value={value}
            count={count}
            onChange={(o) => {
              onChange(o);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}

function ProjectRow({ project: p }: { project: Projects[number] }) {
  const { label, live } = period(p.date);
  return (
    <li>
      <Link href={`/projects/${p.slug}`} className="project-row">
        <span className="project-image row-thumb">
          <ProjectArt project={p} sizes="110px" />
        </span>
        <span className="row-main">
          <span className="row-title">
            <strong>{p.title}</strong>
            {live && <LiveChip />}
          </span>
          <span className="row-desc">{p.description}</span>
        </span>
        <span className="row-org">{p.org ? <OrgBadge org={p.org} /> : <span className="muted">Personnel</span>}</span>
        <span className="row-cat">{p.category}</span>
        <span className="row-stack">{p.tags.slice(0, 3).join(", ")}</span>
        <span className="row-period">{label}</span>
      </Link>
    </li>
  );
}

function ContactCard() {
  return (
    <aside className="contact-card" aria-labelledby="contact-card-titre">
      <div>
        <h2 id="contact-card-titre">Un projet du même genre en tête ?</h2>
        <p className="muted">
          Je réponds sous 48 h. Le CV détaille aussi les missions qui ne sont pas présentées ici.
        </p>
      </div>
      <div className="contact-card-actions">
        <CopyEmail className="button primary" />
        <a className="button" href="/cv/Axel_Ibanez_CV.pdf" download>
          Télécharger le CV
        </a>
      </div>
    </aside>
  );
}
