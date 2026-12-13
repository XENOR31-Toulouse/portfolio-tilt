import type { CSSProperties } from "react";

// Schémas des fiches produit : architecture uniquement, rien sur le métier.

export function Node({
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

export const Link = ({ label }: { label: string }) => (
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

type Step = [title: string, sub: string, item: string];

/** Chaîne d'étapes reliées par des flèches ; la dernière est mise en avant. */
export function Pipeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="arch-pipeline" style={{ "--steps": steps.length } as CSSProperties}>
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

/** Chaîne de livraison : du push au VPS. */
export function DeliveryPipeline() {
  return (
    <Pipeline
      steps={[
        ["Code", "GitHub", "branches et revues"],
        ["Intégration continue", "GitHub Actions", "build et validations automatiques"],
        ["Conteneurs", "Docker", "mêmes images en dev et en prod"],
        ["Production", "VPS · Docker Compose", "services isolés"],
      ]}
    />
  );
}

const External = ({ title, sub }: { title: string; sub: string }) => (
  <div className="arch-ext">
    <strong>{title}</strong>
    <span>{sub}</span>
  </div>
);

/** Plateforme de commande : trois interfaces, un monolithe SvelteKit, un agent local. */
export function OrderOverview() {
  return (
    <figure className="arch-overview is-wide" aria-label="Architecture : trois interfaces web reliées à une application SvelteKit avec SQLite, conteneurisée sur un VPS, qui envoie les documents à produire à un agent local">
      <figcaption>
        <span>Vue d’ensemble</span>
        <small>schéma simplifié</small>
      </figcaption>
      <div className="arch-flow">
        <div className="arch-clients">
          <Node title="Parcours client" sub="web mobile · via QR code" items={["sans installation", "envoi avec reprise"]} />
          <Node title="Espace équipe" sub="tablette · temps réel" items={["commandes en direct", "bilan et export"]} />
          <Node title="Écran public" sub="affichage" items={["commandes prêtes", "mis à jour en direct"]} />
        </div>
        <Link label="HTTPS · SSE" />
        <div className="arch-server">
          <p className="arch-server-label">
            <b>VPS</b> Docker Compose · Caddy (HTTPS automatique)
          </p>
          <div className="arch-services">
            <Node
              accent
              title="Application SvelteKit"
              sub="Svelte 5 · Node 24"
              items={["rendu serveur + API", "flux temps réel (SSE)", "images (sharp) · PDF (pdf-lib)"]}
            />
            <Link label="SQL" />
            <Node title="SQLite" sub="node:sqlite" items={["sauvegarde quotidienne", "volume Docker"]} />
          </div>
          <div className="arch-exts">
            <External title="Stripe" sub="paiement · webhooks" />
            <External title="SMTP" sub="emails" />
          </div>
        </div>
        <Link label="documents" />
        <Node title="Agent local" sub="Node · poste sur site" items={["file hors ligne", "jamais deux fois"]} />
      </div>
    </figure>
  );
}

/** SaaS multi-organisation : une PWA, une API Java, PostgreSQL avec RLS. */
export function MultiTenantOverview() {
  return (
    <figure className="arch-overview" aria-label="Architecture : plusieurs organisations utilisent une application Angular reliée à une API Spring Boot et à PostgreSQL, qui isole chaque organisation">
      <figcaption>
        <span>Vue d’ensemble</span>
        <small>schéma simplifié</small>
      </figcaption>
      <div className="arch-flow">
        <div className="arch-clients">
          <p className="arch-orgs" aria-hidden="true">
            <b>Org. A</b>
            <b>Org. B</b>
            <b>Org. C</b>
          </p>
          <Node
            title="Application web"
            sub="Angular 22 · PWA"
            items={["sans zone.js, état en signals", "fonctionne hors ligne", "affiche, ne calcule pas"]}
          />
        </div>
        <Link label="POST /api · SSE" />
        <div className="arch-server">
          <p className="arch-server-label">
            <b>VPS</b> Docker · un seul déployable
          </p>
          <div className="arch-services">
            <Node
              accent
              title="API Spring Boot 4.1"
              sub="Java 21 · Maven multi-module"
              items={["hexagonal, vérifié par ArchUnit", "une route, des actions", "flux en direct (SSE)"]}
            />
            <Link label="SQL" />
            <Node title="PostgreSQL 18" sub="Row Level Security" items={["chaque organisation isolée", "migrations Flyway"]} />
          </div>
        </div>
      </div>
    </figure>
  );
}

/** Row Level Security : la base ne renvoie que les lignes de l'organisation de la session. */
export function RlsDiagram() {
  const rows: [string, string][] = [["A", "a"], ["B", "b"], ["A", "a"], ["C", "c"]];
  return (
    <figure className="arch-rls" aria-label="Une requête de l’organisation A passe par la politique RLS de PostgreSQL et ne voit que les lignes de A">
      <Node title="Requête de l’API" sub="session de l’Org. A" items={["SET app.org = A"]} />
      <Link label="" />
      <div className="arch-policy">
        <b>Politique RLS</b>
        <span>filtre imposé par PostgreSQL, pas par le code</span>
      </div>
      <Link label="ne voit que A" />
      <table>
        <thead>
          <tr>
            <th>une table métier</th>
            <th>org_id</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([org, c], i) => (
            <tr key={i} className={org === "A" ? "is-visible" : undefined}>
              <td>
                <i className={`dot-${c}`} /> Org. {org}
              </td>
              <td>{org === "A" ? "visible" : "filtrée"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Deux versions du produit, du prototype au SaaS. */
export function Versions() {
  return (
    <div className="arch-versions">
      <div className="arch-node">
        <small>V1 · prototype</small>
        <strong>Next.js 16 · React 19</strong>
        <ul>
          <li>PWA hors ligne d’abord</li>
          <li>sauvegarde locale + synchronisation (Postgres serverless)</li>
          <li>une seule communauté, pas de comptes</li>
        </ul>
      </div>
      <Link label="refonte" />
      <div className="arch-node is-accent">
        <small>V2 · SaaS</small>
        <strong>Java 21 · Angular 22</strong>
        <ul>
          <li>comptes, rôles, invitations par QR code</li>
          <li>plusieurs organisations sur un serveur</li>
          <li>architecture vérifiée par les tests</li>
        </ul>
      </div>
    </div>
  );
}

/** Modules Maven, chacun découpé en couches hexagonales. */
export function Modules() {
  const layers = ["domain · model, ports", "application · use cases", "infrastructure · web, JDBC"];
  const mod = (name: string, sub: string, accent?: boolean) => (
    <div className={`arch-node${accent ? " is-accent" : ""}`}>
      <strong>{name}</strong>
      <span>{sub}</span>
      <ol className="arch-layers">
        {layers.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ol>
    </div>
  );
  return (
    <div className="arch-modules">
      {mod("socle", "organisations, comptes, sessions, isolation")}
      {mod("métier", "activité, classements, direct", true)}
      <p>
        <b>app</b> assemble les modules en un seul déployable · tests d’architecture et d’isolation
      </p>
    </div>
  );
}

/** Console native : interface egui, collecteur en tâche de fond, VPS joints en SSH. */
export function ConsoleOverview() {
  return (
    <figure className="arch-overview" aria-label="Architecture : une application Windows en Rust, dont l’interface egui reste fluide pendant qu’un collecteur interroge les VPS en SSH et range l’historique dans SQLite">
      <figcaption>
        <span>Vue d’ensemble</span>
        <small>schéma simplifié</small>
      </figcaption>
      <div className="arch-flow">
        <div className="arch-clients">
          <Node title="Interface egui" sub="fil de l’interface" items={["jamais bloquée par le réseau", "courbes et alertes"]} />
          <Node title="Historique" sub="SQLite embarqué" items={["30 jours de relevés", "lu hors du fil d’interface"]} />
        </div>
        <Link label="threads · canaux" />
        <Node
          accent
          title="Collecteur & opérations"
          sub="Rust · un seul .exe"
          items={["relevé toutes les 30 s", "3 connexions au plus", "déploiements confirmés"]}
        />
        <Link label="OpenSSH Windows" />
        <div className="arch-server">
          <p className="arch-server-label">
            <b>VPS</b> plusieurs serveurs, plusieurs installations
          </p>
          <div className="arch-stack">
            <Node title="Conteneurs" sub="Docker Compose" items={["santé et versions déployées"]} />
            <Node title="HTTPS" sub="Caddy" items={["certificats surveillés"]} />
            <Node title="Données" sub="PostgreSQL" items={["sauvegardes et migrations"]} />
          </div>
        </div>
      </div>
    </figure>
  );
}

/** Suivi d'utilisation : front et back émettent, Kafka transporte, le service de suivi indexe. */
export function UsageOverview() {
  return (
    <figure className="arch-overview is-usage" aria-label="Architecture : le front Angular et les microservices Java émettent des événements, Kafka les transporte jusqu’au service de suivi, qui les indexe dans Elasticsearch pour les tableaux de bord Kibana et Grafana">
      <figcaption>
        <span>Vue d’ensemble</span>
        <small>schéma simplifié</small>
      </figcaption>
      <div className="arch-flow">
        <div className="arch-clients">
          <Node title="Front Angular" sub="composant de suivi" items={["écrans et actions", "même identifiant que le back"]} />
          <Node title="Microservices Java" sub="Spring Boot · hexagonal" items={["événements métier", "ex. : inventaire créé"]} />
        </div>
        <Link label="événements" />
        <Node title="Kafka" sub="+ Schema Registry" items={["messages validés", "absorbe les pics"]} />
        <Link label="consommateur" />
        <Node accent title="Service de suivi" sub="Spring Boot · hexagonal" items={["enrichit et route", "sorties interchangeables"]} />
        <Link label="indexation" />
        <div className="arch-clients">
          <Node title="Elasticsearch" sub="index par type d’événement" items={["rétention gérée (ILM)"]} />
          <Node title="Kibana · Grafana" sub="tableaux de bord" items={["équipes produit", "alertes"]} />
        </div>
      </div>
    </figure>
  );
}

const tools: [name: string, kind: string, verdict: "écarté" | "comparé" | "prototypé" | "retenu", why: string][] = [
  ["Google Analytics", "analytics web", "écarté", "Trop généraliste, pas assez précis pour suivre un usage métier."],
  ["Hotjar · LogRocket", "sessions front", "écarté", "Limités au navigateur : rien côté back-end."],
  ["Prometheus", "métriques", "comparé", "Excellent pour des compteurs, pas pour des événements détaillés ; rétention courte."],
  ["Matomo", "analytics open source", "prototypé", "Respecte le RGPD et s’héberge en interne ; abandonné après arbitrage en réunion."],
  ["Amplitude", "product analytics SaaS", "prototypé", "Front et back, capture automatique… mais 10 graphiques en gratuit et des coûts cachés."],
  ["Stack ELK + Grafana", "logs open source", "retenu", "Données maîtrisées, requêtes riches, passe à l’échelle. Exigeant à configurer."],
];

/** Les outils étudiés avant de coder, avec leur verdict. */
export function ToolsTable() {
  return (
    <table className="arch-tools">
      <thead>
        <tr>
          <th scope="col">Outil</th>
          <th scope="col">Type</th>
          <th scope="col">Verdict</th>
          <th scope="col">Pourquoi</th>
        </tr>
      </thead>
      <tbody>
        {tools.map(([name, kind, verdict, why]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{kind}</td>
            <td>
              <span className={`arch-verdict is-${verdict === "écarté" ? "out" : verdict === "retenu" ? "in" : verdict === "comparé" ? "seen" : "try"}`}>
                {verdict}
              </span>
            </td>
            <td>{why}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Service de suivi hexagonal : des adaptateurs d'entrée et de sortie autour d'un cœur isolé. */
export function LoggingHexagon() {
  const adapter = (title: string, sub: string, solid?: boolean) => (
    <div className={`arch-adapter${solid ? " is-solid" : ""}`}>
      <strong>{title}</strong>
      <span>{sub}</span>
    </div>
  );
  return (
    <div className="arch-hexa" role="img" aria-label="Le cœur métier du service de suivi reçoit les événements par une API REST puis par Kafka, et les envoie vers Elasticsearch, Amplitude ou Matomo par des adaptateurs interchangeables">
      <div className="arch-adapters is-in">
        <b>Adaptateurs d’entrée</b>
        {adapter("API REST", "V1 · appel Feign")}
        {adapter("Consommateur Kafka", "V2", true)}
      </div>
      <Link label="" />
      <div className="arch-core">
        <b>Cœur métier</b>
        <strong>cas d’usage · services · ports</strong>
        <span>ne connaît ni Kafka, ni Elasticsearch</span>
      </div>
      <Link label="port" />
      <div className="arch-adapters is-out">
        <b>Adaptateurs de sortie</b>
        {adapter("Elasticsearch", "retenu", true)}
        {adapter("Amplitude", "prototypé")}
        {adapter("Matomo", "prototypé")}
      </div>
    </div>
  );
}

/** De la preuve de concept REST à l'architecture événementielle. */
export function LoggingVersions() {
  return (
    <div className="arch-versions">
      <div className="arch-node">
        <small>V1 · preuve de concept</small>
        <strong>REST synchrone</strong>
        <ul>
          <li>un client Feign par service émetteur</li>
          <li>valide l’échange et le format</li>
          <li>simple, mais couplé</li>
        </ul>
      </div>
      <p className="arch-limit">
        <b>La limite</b>
        <strong>un appel HTTP par action</strong>
        ne tient pas des millions d’événements par jour
      </p>
      <div className="arch-node is-accent">
        <small>V2 · événementiel</small>
        <strong>Kafka + Schema Registry</strong>
        <ul>
          <li>producteur → topic → consommateur</li>
          <li>messages validés par un schéma</li>
          <li>Docker, orchestré par Kubernetes</li>
        </ul>
      </div>
    </div>
  );
}

/** Un identifiant commun pour relier un clic et son traitement serveur. */
export function Correlation() {
  return (
    <ol className="arch-steps">
      <li>
        <strong>Au chargement de l’application</strong>
        Le front demande au service de suivi l’identifiant de l’utilisateur.
      </li>
      <li>
        <strong>Le même identifiant partout</strong>
        Il est injecté dans l’outil de suivi du front et porté par les événements du back.
      </li>
      <li>
        <strong>Un parcours lisible de bout en bout</strong>
        Un clic dans l’interface et le traitement serveur qu’il déclenche se retrouvent côte à côte.
      </li>
    </ol>
  );
}
