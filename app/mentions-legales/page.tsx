import type { Metadata } from "next";
import { profile } from "@/lib/profile";
import { delay } from "@/lib/motion";
import Scramble from "@/components/Scramble";
import HeroGlow from "@/components/HeroGlow";
import SectionNav from "@/components/SectionNav";

export const metadata: Metadata = {
  title: "Mentions légales — Axel Ibanez",
  description:
    "Mentions légales et politique de confidentialité du portfolio d’Axel Ibanez : aucun cookie, aucune mesure d’audience.",
  alternates: { canonical: "/mentions-legales" },
};

const email = profile.contact.email;
const rightsMail = `mailto:${email}?subject=${encodeURIComponent("Mes données personnelles")}`;

const sections = [
  { id: "editeur", num: "01", label: "Éditeur du site" },
  { id: "hebergement", num: "02", label: "Hébergement" },
  { id: "propriete", num: "03", label: "Propriété intellectuelle" },
  { id: "donnees", num: "04", label: "Données personnelles" },
];

const brief = [
  { title: "Aucun cookie", text: "Rien n’est déposé sur votre appareil." },
  { title: "Aucune mesure d’audience", text: "Ni statistiques, ni publicité." },
  { title: "Un formulaire sans traceur", text: "Votre message m’arrive par email, rien n’est stocké sur le site." },
  { title: "Journaux effacés à 14 jours", text: "Ceux du serveur, pour la sécurité." },
];

function Heading({ num, children }: { num: string; children: string }) {
  return (
    <>
      <p className="legal-num">{num} /</p>
      <h2>{children}</h2>
    </>
  );
}

export default function LegalPage() {
  return (
    <main id="main-content" className="legal-page">
      <section className="shell project-hero hero-stage">
        <HeroGlow />
        <p className="eyebrow enter" style={delay(0)}>
          <Scramble text="INFORMATIONS LÉGALES" />
        </p>
        <h1>
          <span className="hero-line">
            <span style={delay(1)}>Mentions légales</span>
          </span>
          <span className="hero-line">
            <em style={delay(2)}>
              & <span className="scribble">confidentialité.</span>
            </em>
          </span>
        </h1>
        <p className="intro muted enter" style={delay(4)}>
          Un portfolio personnel, sans cookie ni suivi. Voici qui l’édite, où il
          est hébergé et ce qui est fait de vos données.
        </p>
      </section>

      <div className="shell legal-layout">
        <div className="legal-main">
          <section className="legal-brief" aria-labelledby="legal-brief-title">
            <p className="eyebrow" id="legal-brief-title">EN BREF</p>
            <ul>
              {brief.map((b) => (
                <li key={b.title}>
                  <span className="legal-check" aria-hidden="true">✓</span>
                  <div>
                    <strong>{b.title}</strong>
                    <span>{b.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <SectionNav items={sections} className="legal-pills" />

          <section id="editeur" className="legal-section">
            <Heading num="01">Éditeur du site</Heading>
            <dl className="legal-table">
              <div>
                <dt>Éditeur</dt>
                <dd>
                  {profile.name}, développeur full stack à Toulouse (France). Portfolio
                  personnel, édité à titre non professionnel.
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
              <div>
                <dt>Directeur de la publication</dt>
                <dd>{profile.name}</dd>
              </div>
            </dl>
          </section>

          <section id="hebergement" className="legal-section">
            <Heading num="02">Hébergement</Heading>
            <dl className="legal-table">
              <div>
                <dt>Hébergeur</dt>
                <dd>OVH SAS</dd>
              </div>
              <div>
                <dt>Adresse</dt>
                <dd>2 rue Kellermann, 59100 Roubaix, France</dd>
              </div>
              <div>
                <dt>Site</dt>
                <dd>
                  <a href="https://www.ovhcloud.com" target="_blank" rel="noreferrer">
                    ovhcloud.com ↗
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section id="propriete" className="legal-section">
            <Heading num="03">Propriété intellectuelle</Heading>
            <p>
              Les textes, le design et le code de ce site sont la propriété de{" "}
              {profile.name}, sauf mention contraire. Toute reproduction sans
              autorisation est interdite.
            </p>
            <p>
              Les noms, marques, logos et captures d’écran de réalisations
              appartiennent à leurs titulaires respectifs et sont présentés
              uniquement à titre de références professionnelles. Les polices Space
              Grotesk et Inter sont distribuées sous licence SIL Open Font License.
            </p>
          </section>

          <section id="donnees" className="legal-section">
            <Heading num="04">Données personnelles</Heading>
            <p>
              Ce site ne dépose aucun cookie, n’utilise aucun outil de mesure
              d’audience ou de publicité. Le formulaire de contact n’utilise ni cookie ni captcha.
            </p>
            <div className="legal-cards">
              <article>
                <h3>Journaux du serveur</h3>
                <p>
                  Le serveur qui héberge le site enregistre des journaux techniques
                  (adresse IP, navigateur, page consultée), nécessaires à son
                  fonctionnement et à sa sécurité. Ils restent sur ce serveur et ne
                  sont ni analysés à des fins de mesure d’audience ni transmis à des
                  tiers.
                </p>
                <span className="legal-tag">Effacés au bout de 14 jours</span>
              </article>
              <article>
                <h3>Si vous m’écrivez</h3>
                <p>
                  Par email ou par le formulaire de contact, vos coordonnées et
                  votre message servent uniquement à vous répondre. Le formulaire
                  les transmet par email à ma boîte (hébergée par OVH) sans les
                  enregistrer sur le site ; votre adresse IP est seulement gardée
                  en mémoire 10 minutes pour limiter les abus. Rien n’est cédé ni
                  utilisé à d’autres fins.
                </p>
                <span className="legal-tag">Conservés le temps de nos échanges</span>
              </article>
            </div>
            <div className="legal-rights">
              <div>
                <h3>Vos droits</h3>
                <p>
                  Conformément au RGPD : accès, rectification, effacement et
                  opposition sur vos données.
                </p>
              </div>
              <div className="legal-rights-actions">
                <a className="button primary" href={rightsMail}>
                  Écrire pour exercer mes droits
                </a>
                <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noreferrer">
                  Réclamation à la CNIL ↗
                </a>
              </div>
            </div>
          </section>
        </div>

        <aside className="legal-aside">
          <SectionNav items={sections} className="legal-toc">
            <p className="legal-updated">Dernière mise à jour : décembre 2026</p>
          </SectionNav>
        </aside>
      </div>
    </main>
  );
}
