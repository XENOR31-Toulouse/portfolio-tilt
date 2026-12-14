import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { delay, stagger } from "@/lib/motion";
import { projects } from "@/lib/projects";
import { orgs } from "@/components/OrgBadge";
import { period } from "@/lib/period";
import RequestedPath, { ReportLink } from "@/components/RequestedPath";
import { LiveChip } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Page introuvable — Axel Ibanez",
};

const suggestions = projects.filter((p) => p.featured).slice(0, 3);

export default function NotFound() {
  return (
    <main id="main-content" className="hero-stage">
      <section className="shell not-found">
        <div className="nf-copy">
          <p className="not-found-code enter" style={delay(1)} aria-hidden="true">
            404<span className="asterisk" />
          </p>
          <h1>
            <span className="hero-line">
              <span style={delay(2)}>Cette page</span>
            </span>
            <span className="hero-line">
              <span className="accent" style={delay(3)}>
                n’existe pas <span className="scribble">(encore).</span>
              </span>
            </span>
          </h1>
          <div className="enter" style={delay(5)}>
            <RequestedPath />
          </div>
          <div className="actions enter" style={delay(6)}>
            <Link className="button primary" href="/">
              Retour à l’accueil
            </Link>
            <Link className="button" href="/projects">
              Voir les projets
            </Link>
          </div>
          <div className="enter" style={delay(7)}>
            <ReportLink />
          </div>
        </div>

        <nav className="nf-suggest enter" style={delay(6)} aria-labelledby="nf-suggest-title">
          <h2 className="label-head" id="nf-suggest-title">Vous cherchiez peut-être…</h2>
          <ul>
            {suggestions.map((p, i) => {
              const org = p.org ? orgs[p.org] : null;
              const { label, live } = period(p.date);
              return (
                <li key={p.slug} style={stagger(i)}>
                  <Link className="nf-link" href={`/projects/${p.slug}`}>
                    <span className="nf-logo" style={org ? { background: org.bg === "transparent" ? "none" : org.bg } : undefined}>
                      {org ? (
                        <Image src={org.logo} alt="" width={36} height={36} unoptimized={org.logo.endsWith(".svg")} />
                      ) : (
                        <span aria-hidden="true">↗</span>
                      )}
                    </span>
                    <span className="nf-text">
                      <strong>{p.title}</strong>
                      <span>{[p.category, label].filter(Boolean).join(", ")}</span>
                    </span>
                    {live && <LiveChip />}
                  </Link>
                </li>
              );
            })}
            <li className="nf-pair">
              <Link className="nf-link" href="/cv">
                <span className="nf-logo nf-icon" aria-hidden="true">↗</span>
                <span className="nf-text">
                  <strong>Mon CV</strong>
                  <span>Parcours et PDF</span>
                </span>
              </Link>
              <Link className="nf-link" href="/contact">
                <span className="nf-logo nf-icon" aria-hidden="true">↗</span>
                <span className="nf-text">
                  <strong>Me contacter</strong>
                  <span>Formulaire, email ou LinkedIn</span>
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </main>
  );
}
