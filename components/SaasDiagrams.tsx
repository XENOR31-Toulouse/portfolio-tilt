// Schémas de la fiche « Produit SaaS » : architecture uniquement, rien sur le métier.

function Node({
  title,
  sub,
  items,
  accent,
}: {
  title: string;
  sub: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div className={`arch-node${accent ? " is-accent" : ""}`}>
      <strong>{title}</strong>
      <span>{sub}</span>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

const Link = ({ label }: { label: string }) => (
  <span className="arch-link" aria-hidden="true">
    <small>{label}</small>
  </span>
);

/** Vue d'ensemble : deux clients → une API → une base, conteneurisés sur un VPS. */
export function SaasOverview() {
  return (
    <figure className="arch-overview" aria-label="Architecture du produit : une application mobile et un back-office reliés à une API Java et une base PostgreSQL, conteneurisées sur un VPS">
      <figcaption>
        <span>Vue d’ensemble</span>
        <small>schéma simplifié</small>
      </figcaption>
      <div className="arch-flow">
        <div className="arch-clients">
          <Node
            title="Application mobile"
            sub="PWA · React + Vite"
            items={["installable sur téléphone", "pensée mobile d’abord"]}
          />
          <Node
            title="Back-office web"
            sub="Dashboard · Angular"
            items={["administration et pilotage", "composants réutilisables"]}
          />
        </div>
        <Link label="REST · JSON typé" />
        <div className="arch-server">
          <p className="arch-server-label">
            <b>VPS</b> services conteneurisés · Docker Compose
          </p>
          <div className="arch-services">
            <Node
              accent
              title="API REST centrale"
              sub="Java 21 · Spring Boot"
              items={["architecture hexagonale", "règles portées côté serveur", "contrôle des accès"]}
            />
            <Link label="SQL" />
            <Node title="Base de données" sub="PostgreSQL" items={["schéma versionné (Flyway)"]} />
          </div>
        </div>
      </div>
    </figure>
  );
}

const hex = (r: number, c = 230) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/** Architecture hexagonale : domaine au centre, cas d'usage et ports, adaptateurs autour. */
export function Hexagon() {
  return (
    <svg
      className="arch-hexagon"
      viewBox="0 0 460 460"
      role="img"
      aria-label="Architecture hexagonale : le domaine au centre, entouré des cas d’usage et des ports, puis des adaptateurs REST et PostgreSQL"
    >
      <polygon className="hx-out" points={hex(225)} />
      <polygon className="hx-mid" points={hex(165)} />
      <polygon className="hx-in" points={hex(80)} />
      <text x="230" y="40" className="hx-title">Adaptateurs</text>
      <text x="230" y="58" className="hx-sub">REST · PostgreSQL</text>
      <text x="230" y="118" className="hx-title">Cas d’usage &amp; ports</text>
      <text x="230" y="136" className="hx-sub">ce que l’app sait faire</text>
      <text x="230" y="226" className="hx-title">Domaine</text>
      <text x="230" y="246" className="hx-sub is-accent">règles, entités</text>
    </svg>
  );
}

/** Chaîne de livraison : du push au VPS. */
export function DeliveryPipeline() {
  const steps = [
    ["Code", "GitHub", "branches et revues"],
    ["Intégration continue", "GitHub Actions", "build et validations automatiques"],
    ["Conteneurs", "Docker", "mêmes images en dev et en prod"],
    ["Production", "VPS · Docker Compose", "services isolés"],
  ];
  return (
    <ol className="arch-pipeline">
      {steps.map(([title, sub, item], i) => (
        <li key={title} className={i === steps.length - 1 ? "is-accent" : undefined}>
          <strong>{title}</strong>
          <span>{sub}</span>
          <small>{item}</small>
        </li>
      ))}
    </ol>
  );
}
