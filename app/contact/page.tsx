import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { profile, statusLine } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { delay } from "@/lib/motion";
import Scramble from "@/components/Scramble";
import HeroGlow from "@/components/HeroGlow";
import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Axel Ibanez | Développeur Full Stack",
  description:
    "Un poste, une mission freelance ou un site à créer ? Écrivez à Axel Ibanez, développeur full stack à Toulouse : réponse en général sous 48 h ouvrées.",
  alternates: { canonical: "/contact" },
};

const count = (category: string) => projects.filter((p) => p.category === category).length;

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <section className="shell contact-layout hero-stage" aria-labelledby="contact-heading">
        <HeroGlow />
        <div className="contact-aside">
          <p className="eyebrow enter" style={delay(0)}>
            <span className="eyebrow-num">CONTACT /</span> <Scramble text="RÉPONSE SOUS 48 H OUVRÉES" />
          </p>
          <h1 id="contact-heading">
            <span className="hero-line">
              <span style={delay(1)}>Un projet,</span>
            </span>
            <span className="hero-line">
              <em style={delay(2)}>
                <span className="scribble">parlons-en.</span>
              </em>
            </span>
          </h1>
          <p className="intro muted enter" style={delay(4)}>
            Un poste, une mission ou un site à créer : décrivez votre besoin en quelques lignes. Le
            message arrive directement dans ma boîte, sans intermédiaire.
          </p>
          <p className="cv-status enter" style={delay(5)}>
            <span className="status-dot" aria-hidden="true" />
            {statusLine}
          </p>

          <div className="contact-channels enter" style={delay(6)}>
            <p className="eyebrow">VOUS PRÉFÉREZ ÉCRIRE VOUS-MÊME ?</p>
            <div className="contact-channel">
              <span className="contact-channel-icon" aria-hidden="true">@</span>
              <span className="contact-channel-text">
                <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
                <span>Ma boîte, sans formulaire</span>
              </span>
              <CopyEmail className="contact-channel-action" label="Copier" />
            </div>
            <a className="contact-channel" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-channel-icon" aria-hidden="true">in</span>
              <span className="contact-channel-text">
                <strong>LinkedIn</strong>
                <span>Message ou invitation</span>
              </span>
              <span className="contact-channel-action" aria-hidden="true">↗</span>
            </a>
            <a className="contact-channel" href="/cv/Axel_Ibanez_CV.pdf" download="Axel_Ibanez_CV.pdf">
              <span className="contact-channel-icon" aria-hidden="true">↓</span>
              <span className="contact-channel-text">
                <strong>CV en PDF</strong>
                <span>1 page, à joindre à votre dossier</span>
              </span>
              <span className="contact-channel-action" aria-hidden="true">↓</span>
            </a>
          </div>

          <ul className="contact-promises enter" style={delay(7)}>
            <li>Vos données servent seulement à vous répondre</li>
            <li>Aucun cookie, aucun captcha, aucun service tiers</li>
            <li>Supprimées sur simple demande</li>
          </ul>
        </div>

        <div className="contact-panel enter" style={delay(3)}>
          <ContactForm />
        </div>
      </section>

      <section className="shell contact-more" aria-labelledby="contact-more-title">
        <p className="eyebrow" id="contact-more-title">
          AVANT D’ÉCRIRE, PEUT-ÊTRE…
        </p>
        <div className="contact-more-grid">
          <Link href="/cv" className="contact-more-card">
            <Image src="/images/profile.webp" alt="" width={40} height={40} className="contact-more-photo" />
            <span>
              <strong>Mon CV</strong>
              <span>Parcours, compétences et PDF</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/projects?cat=Sites%20web" className="contact-more-card">
            <span className="contact-more-icon" aria-hidden="true">▣</span>
            <span>
              <strong>Sites web</strong>
              <span>{count("Sites web")} projets, dont des avant / après</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/projects?cat=Applications" className="contact-more-card">
            <span className="contact-more-icon" aria-hidden="true">◆</span>
            <span>
              <strong>Applications</strong>
              <span>{count("Applications")} projets, du front à l’infra</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
