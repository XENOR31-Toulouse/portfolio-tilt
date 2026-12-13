import type { ReactNode } from "react"
import {
  SaasOverview,
  Hexagon,
  DeliveryPipeline,
  Pipeline,
  OrderOverview,
  MultiTenantOverview,
  RlsDiagram,
  Versions,
  Modules,
  Node,
  ConsoleOverview,
} from "@/components/SaasDiagrams";

/**
 * Project type definition
 */
export type ProjectCategory =
  | "Applications"
  | "Infrastructure"
  | "Automatisation"
  | "Sites web"
  | "Formation";

export type Project = {
  category?: ProjectCategory;
  featured?: boolean;
  visual?: string;
  slug: string;
  title: string;
  date?: string;
  description: string;
  tags: string[];
  cover?: string;
  coverFit?: "cover"; // capture plein cadre (par défaut : logo centré, "contain")
  gallery?: string[];
  links?: { label: string; href: string }[];
  content?: ReactNode; // long text or JSX structure
  banner?: ReactNode; // visuel sur mesure (schéma) à la place de la couverture
  stats?: { value: string; label: string }[];
  facts?: { label: string; value: string }[];
  confidential?: string;
  related?: string; // slug du projet lié, affiché à la place du « projet suivant »
};

/**
 * Project list
 */
export const projects: Project[] = [

  {
    slug: "frenchy-cover",
    title: "Frenchy Cover — site vitrine & showroom 3D",
    date: "2026 — en cours",
    category: "Sites web",
    featured: true,
    coverFit: "cover",
    description:
      "Site d’un atelier de covering automobile, avec une visite 3D de la voiture pilotée au défilement.",
    tags: ["Three.js", "WebGL", "Vite", "JavaScript", "Design éditorial"],
    cover: "/images/projects/frenchy-cover/frenchy-cover.jpg",
    content: (
      <>
        <h2>Contexte</h2>
        <p>
          Site vitrine pour Frenchy Cover, un atelier de covering, film de
          protection, vitres teintées et esthétique automobile. L’objectif :
          un site premium qui donne envie de confier sa voiture à l’atelier et
          qui mène naturellement vers une demande de devis.
        </p>
        <h2>Showroom 3D</h2>
        <ul>
          <li>
            Scène Three.js d’une berline dans un studio éclairé sur mesure, avec
            des cadrages qui s’adaptent à la taille de l’écran.
          </li>
          <li>
            Visite au défilement dans l’ordre de l’atelier : préparation,
            covering, film de protection, vitres teintées, puis finale sur les
            phares.
          </li>
          <li>
            Choix de la couleur et de la finition en direct, repris jusque dans
            la demande de devis.
          </li>
        </ul>
        <h2>Pages et parcours</h2>
        <p>
          Pages intérieures en mise en page éditoriale : grandes photos en tête
          de page, chapitres alternés, avant/après au défilement. Devis en trois
          étapes avec envoi de photos, galerie de réalisations filtrable et
          barre d’appel sur mobile.
        </p>
        <h2>Méthode</h2>
        <p>
          Maquettes comparées puis validées avec le client avant chaque
          intégration. Le site est en démonstration auprès du client ; les
          contenus définitifs et l’hébergement restent à finaliser.
        </p>
      </>
    ),
  },
  {
    // Produit SaaS (projet pro) : on détaille l'architecture, jamais le métier ni le client.
    slug: "interfaces-web-et-architecture",
    title: "Produit SaaS — de l’interface au serveur",
    date: "2025 — 2026",
    category: "Applications",
    featured: true,
    visual: "WEB",
    description:
      "Une application mobile installable, un back-office web et une API Java partagée, déployés en conteneurs.",
    tags: ["React", "Angular", "Spring Boot", "PWA", "Vite", "TypeScript", "Java", "Architecture hexagonale", "PostgreSQL", "Flyway", "Docker Compose", "GitHub Actions", "VPS"],
    banner: <SaasOverview />,
    stats: [
      { value: "2", label: "interfaces : mobile et back-office" },
      { value: "1", label: "API REST centrale en Java" },
      { value: "3", label: "couches d’architecture hexagonale" },
      { value: "100 %", label: "des services conteneurisés" },
    ],
    facts: [
      { label: "Type", value: "Produit SaaS — projet professionnel" },
      { label: "Mon rôle", value: "Développeur full stack : conception et développement, du front au déploiement" },
    ],
    confidential:
      "Le métier, le client et les données ne sont pas présentés. Seules l’architecture et les pratiques sont détaillées.",
    related: "application-desktop-rust",
    content: (
      <>
        <h2>Un produit, deux usages, une seule source de vérité</h2>
        <p>
          Le produit s’utilise dans deux contextes : en mobilité sur
          téléphone, et au bureau pour administrer et piloter. Plutôt que deux
          back-ends, une seule API porte les règles et les données ; chaque
          interface est optimisée pour son usage.
        </p>
        <h2>Deux interfaces adaptées à leur contexte</h2>
        <div className="arch-cards">
          <div className="arch-node">
            <strong>PWA · React + Vite</strong>
            <span>Application mobile</span>
            <ul>
              <li>installable, sans passer par un store</li>
              <li>pensée mobile d’abord</li>
              <li>gestion des états applicatifs</li>
              <li>contraintes propres aux PWA : installation, cache, mises à jour</li>
            </ul>
          </div>
          <div className="arch-node">
            <strong>Dashboard · Angular</strong>
            <span>Back-office web</span>
            <ul>
              <li>écrans d’administration et de pilotage</li>
              <li>composants réutilisables</li>
              <li>échanges typés avec l’API (TypeScript)</li>
              <li>validation des saisies</li>
            </ul>
          </div>
        </div>
        <h2>Une API Java en architecture hexagonale</h2>
        <p>
          L’API centrale en Java 21 et Spring Boot sépare le domaine, les cas
          d’usage et les adaptateurs techniques. C’est ce qui permet au produit
          d’évoluer sans tout réécrire.
        </p>
        <div className="arch-hex-block">
          <Hexagon />
          <dl className="arch-points">
            <div>
              <dt>Domaine indépendant</dt>
              <dd>Les règles métier ne dépendent ni de Spring, ni de la base : elles se testent seules, vite.</dd>
            </div>
            <div>
              <dt>Cas d’usage explicites</dt>
              <dd>Chaque action de l’application est un cas d’usage nommé, qui passe par des ports (interfaces).</dd>
            </div>
            <div>
              <dt>Adaptateurs remplaçables</dt>
              <dd>Contrôleurs REST en entrée, persistance PostgreSQL en sortie : on peut changer l’un sans toucher au cœur.</dd>
            </div>
            <div>
              <dt>Pourquoi pour un SaaS</dt>
              <dd>Le produit évolue souvent : le cœur reste stable pendant que les interfaces et l’infrastructure bougent.</dd>
            </div>
          </dl>
        </div>
        <h2>Des données versionnées et protégées</h2>
        <dl className="arch-points">
          <div>
            <dt>PostgreSQL</dt>
            <dd>Base relationnelle unique, partagée par les deux interfaces à travers l’API.</dd>
          </div>
          <div>
            <dt>Migrations Flyway</dt>
            <dd>Chaque évolution du schéma est un script versionné, appliqué de la même façon en développement et en production.</dd>
          </div>
          <div>
            <dt>Accès contrôlés côté serveur</dt>
            <dd>Les droits sont vérifiés par l’API, jamais seulement dans l’interface.</dd>
          </div>
        </dl>
        <h2>Livrer souvent, sans casse</h2>
        <p>
          Les environnements de développement et de production sont décrits
          avec Docker Compose. Chaque push passe par des validations
          automatiques avant d’être déployé sur le VPS.
        </p>
        <DeliveryPipeline />
        <h2>Ce que ce projet démontre</h2>
        <ol className="arch-skills">
          <li><strong>Concevoir un SaaS de bout en bout</strong>De l’interface au serveur : découpage, contrats d’API, déploiement.</li>
          <li><strong>Back-end Java structuré</strong>Spring Boot en architecture hexagonale, domaine testable.</li>
          <li><strong>Deux front-ends, deux usages</strong>PWA React pour le mobile, back-office Angular pour le bureau.</li>
          <li><strong>Données qui évoluent proprement</strong>PostgreSQL et migrations Flyway versionnées.</li>
          <li><strong>Livrer en continu</strong>GitHub Actions, images Docker, VPS en Docker Compose.</li>
          <li><strong>Garder le secret</strong>Expliquer une architecture sans exposer le métier d’un client.</li>
        </ol>
      </>
    ),
  },
  {
    // Produit personnel : on détaille l'architecture, jamais l'activité ni la marque.
    slug: "plateforme-commande-temps-reel",
    title: "Plateforme de commande en temps réel",
    date: "2026",
    category: "Applications",
    featured: true,
    visual: "LIVE",
    description:
      "Le client commande depuis son téléphone, l’équipe suit tout en direct, et la production part seule vers un poste local.",
    tags: ["SvelteKit", "TypeScript", "SQLite", "SSE", "Stripe", "Vitest", "Docker", "Caddy", "VPS"],
    banner: <OrderOverview />,
    stats: [
      { value: "3", label: "interfaces : client, équipe, écran public" },
      { value: "1", label: "seul déployable, SvelteKit + SQLite" },
      { value: "17", label: "fichiers de tests automatisés" },
      { value: "≈ 12 k", label: "lignes de Svelte et TypeScript" },
    ],
    facts: [
      { label: "Type", value: "Produit SaaS — projet personnel" },
      { label: "Mon rôle", value: "Conception, design, développement et déploiement, seul" },
      { label: "Statut", value: "Version 1 terminée, mise en ligne en préparation" },
    ],
    confidential:
      "L’activité, le nom du produit et les données ne sont pas présentés. Seules l’architecture et les pratiques sont détaillées.",
    related: "interfaces-web-et-architecture",
    content: (
      <>
        <h2>Un monolithe simple, pensé pour le terrain</h2>
        <p>
          Une seule application SvelteKit rend les pages, sert l’API et pousse
          le temps réel ; les données tiennent dans SQLite. Pas de
          microservices : le produit se déploie sur le plus petit VPS, se
          sauvegarde en un fichier et se met à jour en une commande.
        </p>
        <dl className="arch-points">
          <div>
            <dt>Taille d’architecture assumée</dt>
            <dd>Le bon outil pour le volume réel : un déployable, une base embarquée, zéro service à orchestrer.</dd>
          </div>
          <div>
            <dt>Logique métier testée à part</dt>
            <dd>Calculs, commandes et génération de documents sont des modules purs, couverts par Vitest.</dd>
          </div>
          <div>
            <dt>Données qui évoluent</dt>
            <dd>Migrations de schéma au démarrage, testées comme le reste.</dd>
          </div>
        </dl>
        <h2>Trois interfaces, une seule application</h2>
        <div className="arch-cards is-3">
          <Node title="Parcours client" sub="web mobile, ouvert par QR code" items={["3 étapes, sans compte ni installation", "édition d’image au geste : glisser, pincer, pivoter", "contrôle de qualité avant envoi", "envoi image par image, avec reprise"]} />
          <Node title="Espace équipe" sub="tablette, mode sombre" items={["tableau en direct à 3 colonnes", "validation en un clic, sons et vibration", "stock, alertes et réassort", "bilan, comparaisons et export CSV"]} />
          <Node title="Écran public" sub="tourné vers les clients" items={["commandes prêtes en grand", "mise à jour en direct", "aucune action requise"]} />
        </div>
        <h2>Le temps réel, sans infrastructure en plus</h2>
        <p>
          Les écrans suivent les commandes par un flux Server-Sent Events,
          servi par l’application elle-même et relayé par Caddy sans mise en
          tampon. Pas de broker ni de WebSocket à maintenir.
        </p>
        <h2>Une chaîne de production qui ne perd rien</h2>
        <p>
          Une fois validée, une commande devient un document PDF haute
          définition, mis en file. Un agent installé sur un poste local le
          récupère et le produit, même si le réseau tombe un moment.
        </p>
        <Pipeline
          steps={[
            ["Commande", "client ou équipe", "validée et payée"],
            ["Document", "pdf-lib · sharp", "PDF 300 dpi, mis en page"],
            ["File d’attente", "côté serveur", "suivie en direct"],
            ["Agent local", "Node · poste sur site", "file hors ligne, idempotent"],
          ]}
        />
        <dl className="arch-points is-2">
          <div>
            <dt>Jamais deux fois le même travail</dt>
            <dd>Chaque demande a un identifiant : l’agent ignore ce qu’il a déjà traité.</dd>
          </div>
          <div>
            <dt>Coupure réseau tolérée</dt>
            <dd>L’agent garde sa file et reprend tout seul au retour du réseau.</dd>
          </div>
          <div>
            <dt>Mode essai à blanc</dt>
            <dd>Pour tester toute la chaîne sans rien produire.</dd>
          </div>
        </dl>
        <h2>Paiement, emails et données personnelles</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Paiement en ligne Stripe</dt>
            <dd>Checkout, webhooks signés, remboursement automatique à l’annulation, et validation de secours au retour du client.</dd>
          </div>
          <div>
            <dt>Emails transactionnels</dt>
            <dd>Confirmation puis « c’est prêt », via SMTP ; désactivés tant que rien n’est configuré.</dd>
          </div>
          <div>
            <dt>Mots de passe argon2</dt>
            <dd>Liens publics non devinables et limites d’envoi par client.</dd>
          </div>
          <div>
            <dt>Images protégées</dt>
            <dd>Ré-encodées sans métadonnées EXIF, servies par liens signés temporaires.</dd>
          </div>
          <div>
            <dt>RGPD par défaut</dt>
            <dd>Suppression automatique des images quelques jours après usage, mentions légales générées.</dd>
          </div>
          <div>
            <dt>Sauvegardes</dt>
            <dd>Copie quotidienne de la base, 7 jours gardés, et export manuel depuis l’interface.</dd>
          </div>
        </dl>
        <h2>Déployé en une commande</h2>
        <p>
          Docker Compose lance l’application et Caddy, qui obtient le
          certificat HTTPS tout seul (indispensable pour l’appareil photo des
          téléphones). Journaux plafonnés, données dans un volume, mise à jour
          par git pull.
        </p>
        <Pipeline
          steps={[
            ["Code", "GitHub", "dépôt privé, revues par PR"],
            ["Image", "Docker", "build multi-étapes"],
            ["Production", "VPS · Compose", "app + Caddy, HTTPS auto"],
          ]}
        />
        <h2>Ce que ce projet démontre</h2>
        <ol className="arch-skills">
          <li><strong>Un produit complet, seul</strong>Du parcours client à la mise en production, design compris.</li>
          <li><strong>La bonne taille d’architecture</strong>Un monolithe simple quand il suffit, sans dette d’infrastructure.</li>
          <li><strong>Temps réel léger</strong>Server-Sent Events relayés par Caddy, sans broker.</li>
          <li><strong>Images et documents</strong>Traitement d’images (sharp) et génération de PDF (pdf-lib).</li>
          <li><strong>Paiement en ligne</strong>Stripe Checkout et webhooks signés, remboursements compris.</li>
          <li><strong>Sécurité et RGPD</strong>argon2, liens signés, suppression automatique, sauvegardes.</li>
        </ol>
      </>
    ),
  },
  {
    // Produit personnel : on détaille l'architecture, jamais le domaine ni ses règles.
    slug: "saas-multi-organisation",
    title: "SaaS multi-organisation",
    date: "2026",
    category: "Applications",
    featured: true,
    visual: "RLS",
    description:
      "Plusieurs organisations sur un même serveur, isolées par PostgreSQL. D’un prototype Next.js à une V2 Java et Angular.",
    tags: ["Java", "Spring Boot", "Architecture hexagonale", "PostgreSQL", "Flyway", "Angular", "PWA", "GitHub Actions", "Docker", "Next.js", "React"],
    banner: <MultiTenantOverview />,
    stats: [
      { value: "3", label: "décisions d’architecture documentées (ADR)" },
      { value: "24", label: "migrations Flyway versionnées" },
      { value: "121", label: "réponses d’API figées en tests de contrat" },
      { value: "2", label: "versions : prototype puis SaaS" },
    ],
    facts: [
      { label: "Type", value: "Produit SaaS — projet personnel" },
      { label: "Mon rôle", value: "Conception, architecture et développement, de la V1 à la V2" },
      { label: "Statut", value: "V1 utilisée ; V2 fonctionnelle, pas encore déployée" },
    ],
    confidential:
      "Le domaine, les règles et les utilisateurs ne sont pas présentés. Seules l’architecture et les pratiques sont détaillées.",
    related: "interfaces-web-et-architecture",
    content: (
      <>
        <h2>Du prototype au SaaS</h2>
        <p>
          La V1 a validé l’usage : une PWA Next.js qui marche hors ligne et se
          synchronise dès que le réseau revient. Ses limites (pas de comptes,
          une seule communauté) ont décidé d’une V2 repensée pour accueillir
          plusieurs organisations.
        </p>
        <Versions />
        <h2>Chaque organisation isolée par PostgreSQL</h2>
        <p>
          L’isolation ne repose pas sur un « WHERE » qu’on pourrait oublier :
          PostgreSQL applique lui-même une politique Row Level Security sur
          chaque table métier.
        </p>
        <RlsDiagram />
        <dl className="arch-points is-2">
          <div>
            <dt>RLS forcé partout</dt>
            <dd>Chaque nouvelle table appelle la fonction d’isolation dans sa migration ; un test fait échouer le build sinon.</dd>
          </div>
          <div>
            <dt>Compte applicatif bridé</dt>
            <dd>L’API se connecte avec un compte sans droit de contournement, et refuse de démarrer si on lui en donne un autre.</dd>
          </div>
          <div>
            <dt>Deux comptes en base</dt>
            <dd>Le propriétaire des tables ne sert qu’aux migrations Flyway.</dd>
          </div>
          <div>
            <dt>Comptes multi-organisations</dt>
            <dd>Une même personne peut appartenir à plusieurs organisations et passer de l’une à l’autre sans se reconnecter.</dd>
          </div>
        </dl>
        <h2>Hexagonal, découpé en modules</h2>
        <p>
          Le back-end Java est un Maven multi-module : un socle commun et un
          module métier, chacun en domaine / cas d’usage / infrastructure. Le
          tout reste un seul déployable. ArchUnit vérifie à chaque build que
          personne ne franchit les frontières.
        </p>
        <Modules />
        <dl className="arch-points is-2">
          <div>
            <dt>SQL écrit à la main</dt>
            <dd>JdbcTemplate, records Java pour les DTO : ni JPA, ni Lombok, aucune magie.</dd>
          </div>
          <div>
            <dt>Une route, des actions</dt>
            <dd>POST /api avec <code>{"{ action, … }"}</code> : un contrat simple à tester et à faire évoluer.</dd>
          </div>
        </dl>
        <h2>Le serveur calcule, l’interface affiche</h2>
        <p>
          Classements, filtres et pagination sont calculés en Java ; Angular ne
          fait qu’afficher. Un test garde-fou fait échouer le build si un
          calcul métier apparaît dans le front.
        </p>
        <dl className="arch-points is-2">
          <div>
            <dt>Angular moderne</dt>
            <dd>Sans zone.js, composants autonomes OnPush, état en signals, aucune bibliothèque d’interface.</dd>
          </div>
          <div>
            <dt>Direct par SSE</dt>
            <dd>Les écrans en direct se mettent à jour par un flux serveur qui se rouvre tout seul.</dd>
          </div>
          <div>
            <dt>Hors ligne</dt>
            <dd>La PWA ressert la dernière réponse connue avec un bandeau « hors ligne », et accepte une saisie à synchroniser.</dd>
          </div>
          <div>
            <dt>Comptes et invitations</dt>
            <dd>Invitation par lien et QR code (dessiné côté serveur), mot de passe oublié, sessions à jeton opaque.</dd>
          </div>
        </dl>
        <h2>Un filet de tests qui tient l’architecture</h2>
        <div className="arch-cards is-4">
          <Node title="Domaine" sub="tests unitaires" items={["règles métier isolées"]} />
          <Node title="Architecture" sub="ArchUnit" items={["couches et modules"]} />
          <Node title="Isolation" sub="Testcontainers · PostgreSQL 18" items={["scénarios entre deux organisations"]} />
          <Node title="Contrat d’API" sub="121 réponses JSON" items={["une action sans contrat fait échouer"]} />
        </div>
        <h2>Des décisions écrites</h2>
        <p>
          Chaque choix structurant a son ADR, relu avant de coder. La CI GitHub
          Actions vérifie back et front à chaque PR.
        </p>
        <div className="arch-cards is-3">
          <Node title="Hexagonal, modules, un seul déployable" sub="ADR 0001" items={["frontières vérifiées par ArchUnit", "une route unique à actions"]} />
          <Node title="Java calcule, Angular affiche" sub="ADR 0002" items={["ce qui grossit est filtré et paginé côté serveur"]} />
          <Node accent title="Organisations séparées par RLS" sub="ADR 0003" items={["l’isolation est garantie par la base, pas par le code"]} />
        </div>
        <h2>Ce que ce projet démontre</h2>
        <ol className="arch-skills">
          <li><strong>SaaS multi-tenant sécurisé</strong>Isolation par Row Level Security, compte applicatif bridé.</li>
          <li><strong>Faire évoluer un produit</strong>D’un prototype qui marche à une architecture qui tient.</li>
          <li><strong>Architecture vérifiée</strong>ArchUnit, tests d’isolation et contrats d’API en CI.</li>
          <li><strong>Hors ligne et temps réel</strong>PWA qui ressert ses données, direct par SSE.</li>
          <li><strong>Angular actuel</strong>Sans zone.js, signals, OnPush, zéro dépendance d’interface.</li>
          <li><strong>Documenter ses choix</strong>Des ADR courts, relus avant chaque évolution.</li>
        </ol>
      </>
    ),
  },
  {
    slug: "orchestration-workflows-applicatifs",
    title: "Orchestration et automatisation applicative",
    date: "2026",
    category: "Automatisation",
    featured: true,
    visual: "FLOW",
    description:
      "Conception de workflows modulaires et de mécanismes d’intégration maintenables.",
    tags: ["Automatisation", "Workflows", "API", "Tests", "Architecture modulaire"],
    content: (
      <>
        <h2>Approche de conception</h2>
        <p>
          Structuration de processus automatisés en étapes indépendantes et
          lisibles. Les responsabilités sont séparées pour que chaque partie
          puisse évoluer et être vérifiée sans complexifier l’ensemble.
        </p>
        <h2>Fiabilité et maintenance</h2>
        <ul>
          <li>Validation des entrées et contrôle des résultats intermédiaires.</li>
          <li>Gestion des erreurs et des situations inattendues.</li>
          <li>Documentation des flux, tests et amélioration progressive.</li>
        </ul>
        <h2>Retour d’expérience</h2>
        <p>
          Ce travail m’a permis de renforcer une approche orientée modularité,
          lisibilité et robustesse, indépendamment des outils ou services
          utilisés pour l’implémentation.
        </p>
      </>
    ),
  },
  {
    // Outil pro : on décrit la console, jamais le produit supervisé ni ses clients.
    slug: "application-desktop-rust",
    title: "Console native de supervision et de déploiement — Rust",
    date: "2026",
    category: "Infrastructure",
    featured: true,
    visual: "RUST",
    description:
      "Une application Windows en Rust qui surveille une flotte de VPS, diagnostique les services et déploie sans risque.",
    tags: ["Rust", "egui", "SQLite", "SSH", "Docker", "PostgreSQL", "Flyway", "GitHub Actions"],
    banner: <ConsoleOverview />,
    stats: [
      { value: "≈ 19 k", label: "lignes de Rust" },
      { value: "117", label: "tests Rust, plus des scénarios de scripts" },
      { value: "1", label: "seul .exe : ni navigateur, ni serveur local" },
      { value: "30 s", label: "entre deux relevés de chaque VPS" },
    ],
    facts: [
      { label: "Type", value: "Outil interne — projet professionnel" },
      { label: "Mon rôle", value: "Conception et développement de l’application" },
      { label: "Version", value: "0.15, livrée en exécutable portable" },
    ],
    confidential:
      "Les serveurs, les clients et le produit supervisé ne sont pas présentés. Seules l’architecture et les pratiques sont détaillées.",
    related: "interfaces-web-et-architecture",
    content: (
      <>
        <h2>Un seul exécutable, rien à installer</h2>
        <p>
          Une application native Windows en Rust et egui : pas de navigateur, pas de serveur web local, pas de WebView ni de Docker sur le poste. Elle s’appuie sur OpenSSH et l’agent SSH de Windows ; les commandes Docker ne s’exécutent que sur les VPS. Les profils et l’historique restent dans le dossier de l’utilisateur : remplacer l’exe ne perd rien.
        </p>
        <h2>Une interface qui ne se fige jamais</h2>
        <p>
          Les relevés partent dans des threads dédiés et reviennent par des canaux : le fil de l’interface ne touche ni au réseau, ni à la base. Une réponse tardive d’un autre serveur est ignorée, chaque résultat porte sa cible et son heure.
        </p>
        <dl className="arch-points is-2">
          <div>
            <dt>Collecte bornée</dt>
            <dd>Un relevé toutes les 30 secondes par VPS, avec au plus 3 connexions simultanées et une file d’attente.</dd>
          </div>
          <div>
            <dt>Historique SQLite</dt>
            <dd>30 jours de mesures ; sur les longues périodes, les courbes gardent les maximums par intervalle.</dd>
          </div>
          <div>
            <dt>Arrêt propre</dt>
            <dd>Fermer l’application arrête le collecteur et les connexions SSH qu’il possède.</dd>
          </div>
          <div>
            <dt>Sauvegarde de la configuration</dt>
            <dd>Un fichier de profils illisible est signalé et laissé intact, avec une copie de secours.</dd>
          </div>
        </dl>
        <h2>Diagnostiquer, puis dire quoi faire</h2>
        <p>
          Pour chaque installation, la console vérifie les conteneurs (en marche, en bonne santé, en erreur), la version réellement déployée lue dans les labels Docker, les sauvegardes et les certificats HTTPS servis par Caddy. Elle en déduit la prochaine action et la propose en un bouton.
        </p>
        <dl className="arch-points is-2">
          <div>
            <dt>Versions vérifiées</dt>
            <dd>Un git pull ne prouve rien : la console compare le code, l’image web déployée et l’image Java.</dd>
          </div>
          <div>
            <dt>Certificats surveillés</dt>
            <dd>Alerte à 21 jours de l’expiration, quand le renouvellement automatique aurait déjà dû passer.</dd>
          </div>
          <div>
            <dt>Page « À faire »</dt>
            <dd>Les actions de toute la flotte, la plus urgente en premier ; un VPS injoignable ne compte qu’une fois.</dd>
          </div>
          <div>
            <dt>Assistants</dt>
            <dd>Arrivée et départ d’une installation, étape par étape, avec retour à l’étape en cours.</dd>
          </div>
        </dl>
        <h2>Des opérations risquées, mais encadrées</h2>
        <p>
          Déployer, migrer une base ou restaurer une sauvegarde passe par le même écran : ce qui va se passer, la coupure prévue, le retour arrière, puis un texte à retaper qui contient le nom du serveur visé.
        </p>
        <Pipeline
          steps={[
            ["Pré-vérification", "état réel du serveur", "version installée lue en base"],
            ["Sauvegarde", "avant toute migration", "validée, sinon arrêt"],
            ["Confirmation", "texte à retaper", "« MIGRER nom-du-serveur »"],
            ["Déploiement", "migrations Flyway", "les anciennes ne bougent jamais"],
          ]}
        />
        <h2>Testée comme un produit</h2>
        <p>
          La CI GitHub Actions vérifie tout à chaque PR, puis fabrique l’exécutable portable. Une version numérotée n’est préparée en brouillon que si tous les contrôles passent ; sa publication reste une décision humaine.
        </p>
        <Pipeline
          steps={[
            ["Formatage et Clippy", "Rust 2024", "dépendances verrouillées"],
            ["Tests", "117 tests Rust", "rendu hors écran de chaque page"],
            ["Scripts serveur", "commandes simulées", "scénarios de déploiement et de restauration"],
            ["Exécutable", "build Windows", "auto-test, ZIP et SHA-256"],
          ]}
        />
        <h2>Ce que ce projet démontre</h2>
        <ol className="arch-skills">
          <li><strong>Rust en production</strong>Une application native complète, de l’interface aux opérations.</li>
          <li><strong>Concurrence maîtrisée</strong>Threads, canaux et collecte bornée, interface toujours fluide.</li>
          <li><strong>Exploitation de SaaS</strong>Docker, Caddy, PostgreSQL et Flyway pilotés à distance par SSH.</li>
          <li><strong>Sécurité des opérations</strong>Confirmations explicites, sauvegarde avant migration, rien d’automatique.</li>
          <li><strong>UX d’outil métier</strong>Une prochaine action claire plutôt qu’un mur d’indicateurs.</li>
          <li><strong>Livraison outillée</strong>CI, tests visuels, binaire vérifié et release en brouillon.</li>
        </ol>
      </>
    ),
  },

  {
    slug: "dashboard-interne",
    title: "Dashboard Interne (Frequentiel)",
    date: "2025",
    description: "Application de suivi d’indicateurs et filtres avancés.",
    category: "Applications",
    tags: ["Java", "Spring Boot", "Angular", "Elasticsearch", "Kibana", "Docker", "Architecture hexagonale"],
    cover: "/images/projects/frequentiel/frequentiel.png",
    content: (
      <>
        <h2>Contexte</h2>
        <p>
          Outil interne de suivi de l’utilisation des services et du suivi du
          parcours client sur Octoplus. L’objectif était de centraliser les
          données clés pour faciliter la prise de décision.
        </p>
        <p>
          Exemple : Quels sont les services les plus utilisés ? Quel est le
          parcours typique d’un client ?
        </p>

        <h2>
          Implémentation
        </h2>
        <p>
          Développement d’un microservice avec Java SpringBoot pour
          l’agrégation des données. Utilisation d’ElasticSearch et Kibana pour
          la visualisation des données en temps réel. Déploiement via Docker
          pour une scalabilité optimale.
        </p>
      </>
    ),
  },

  {
    slug: "formation-cypress-frequentiel",
    title: "Formation Cypress à l'équipe de testeurs de Frequentiel",
    date: "2025",
    description:
      "Formation interne sur Cypress pour automatiser les tests end-to-end.",
    category: "Formation",
    tags: ["Cypress", "Testing", "Formation"],
    cover: "/images/projects/frequentiel/frequentiel.png",
    content: (
      <>
        <h2>Contexte</h2>
        <p>
          Formation dispensée à l’équipe de testeurs de Frequentiel pour
          automatiser les tests end-to-end de leurs applications web.
          L’objectif était d’améliorer la couverture des tests et de réduire le
          temps consacré aux tests manuels.
        </p>
        <p>
          J’ai dû implémenter des balises <code>data-test</code> sur
          l’application Octoplus pour faciliter la sélection des éléments à
          tester. Pour l’équipe de testeurs qui n’avait pas de connaissances en
          programmation, j’ai adapté mon discours et mes exemples afin qu’ils
          soient compréhensibles par des non-développeurs.
        </p>

        <h2>
          Fonctionnalités
        </h2>
        <ul>
          <li>Introduction à Cypress et à son écosystème.</li>
          <li>Création de tests end-to-end pour des scénarios courants.</li>
          <li>
            Meilleures pratiques pour la maintenance des tests automatisés.
          </li>
        </ul>
      </>
    ),
  },

  {
    slug: "site-vitrine-omena",
    title: "Site vitrine Omena — refonte statique",
    date: "2025 — 2026",
    description: "Un WordPress remplacé par un site statique rapide, sans cookie, qui garde son référencement.",
    category: "Sites web",
    tags: ["HTML", "CSS", "JavaScript", "Python", "SEO", "Accessibilité"],
    cover: "/images/projects/site-vitrine-omena/omena-cover-top.webp",
    coverFit: "cover",
    links: [{ label: "Visiter le site actuel", href: "https://omena.fr" }],
    stats: [
      { value: "11", label: "pages générées par un script de 60 lignes" },
      { value: "0", label: "cookie ni traceur" },
      { value: "43 Ko", label: "de CSS et JavaScript au total" },
      { value: "11", label: "règles de redirection 301 des anciennes adresses" },
    ],
    facts: [
      { label: "Pour", value: "Omena, services aux entreprises et aux particuliers, Toulouse" },
      { label: "Mon rôle", value: "Maintenance du WordPress, puis refonte complète : design et intégration" },
      { label: "Statut", value: "Refonte prête ; mise en ligne à venir" },
    ],
    content: (
      <>
        <h2>D’un WordPress à un site statique</h2>
        <p>
          En 2025, j’ai d’abord maintenu le site WordPress d’Omena : lisibilité, formulaires et correctifs. La refonte de 2026 va plus loin : un site statique en HTML, CSS et un peu de JavaScript, sans CMS, sans extension à mettre à jour et sans base de données à protéger.
        </p>
        <h2>Un générateur minimal</h2>
        <p>
          Chaque page est écrite une fois, avec des blocs communs (en-tête, pied de page, devis, FAQ). Un script Python de 60 lignes assemble le tout, écrit le plan du site et le robots.txt. Rien à installer pour le servir : les fichiers partent tels quels sur l’hébergement Apache.
        </p>
        <Pipeline
          steps={[
            ["Sources", "pages et blocs communs", "écrits une seule fois"],
            ["build.py", "Python, sans dépendance", "assemble, plan du site"],
            ["Site statique", "HTML · CSS · JS", "prêt à envoyer"],
            ["Hébergement", "Apache", "cache et redirections 301"],
          ]}
        />
        <h2>Rapide et respectueux</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Images WebP</dt>
            <dd>Chaque photo en 800 et 1600 px, le navigateur choisit la bonne taille.</dd>
          </div>
          <div>
            <dt>Polices hébergées sur le site</dt>
            <dd>Aucun appel à Google Fonts.</dd>
          </div>
          <div>
            <dt>Aucun cookie</dt>
            <dd>Ni traceur ni bandeau de consentement à afficher.</dd>
          </div>
          <div>
            <dt>Animations sobres</dt>
            <dd>Désactivées quand le visiteur demande moins de mouvement.</dd>
          </div>
        </dl>
        <h2>Pensé pour obtenir des demandes de devis</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Devis par métier</dt>
            <dd>Le formulaire s’ouvre sur le métier de la page visitée.</dd>
          </div>
          <div>
            <dt>Barre d’action mobile</dt>
            <dd>Appeler ou demander un devis reste à portée de pouce.</dd>
          </div>
          <div>
            <dt>Anti-spam discret</dt>
            <dd>Un champ piège pour les robots, sans captcha pour les visiteurs.</dd>
          </div>
          <div>
            <dt>Erreurs honnêtes</dt>
            <dd>Si l’envoi n’est pas branché, le formulaire le dit et donne le téléphone.</dd>
          </div>
        </dl>
        <h2>Garder le référencement</h2>
        <p>
          Les anciennes adresses WordPress sont redirigées vers les nouvelles pages en 301 : les liens et les positions dans Google ne sont pas perdus. Le plan du site est régénéré à chaque build.
        </p>
        <h2>Méthode</h2>
        <p>
          Maquette de la refonte dans Figcraft, contrôle du design avec Hallmark, puis intégration page par page. Le README liste ce qui reste à faire avant la mise en ligne et les arguments à ajouter dès qu’on aura une source.
        </p>
      </>
    ),
  },
  // project creation site web (wordpress elementor) pour avocat
  {
    slug: "site-avocat",
    title: "Site Vitrine Avocat",
    date: "2024 — en cours",
    description: "Création d'un site vitrine pour un avocat.",
    category: "Sites web",
    tags: ["WordPress", "Elementor"],
    cover: "/images/projects/avocat/avocat-cover.webp",
    coverFit: "cover",
    gallery: ["/images/projects/avocat/Domaines.webp", "/images/projects/avocat/Cabinet.webp",],
    content: (
      <>
        <h2>Contexte</h2>
        <p>
          Création d’un site vitrine pour un avocat. Le site devait refléter le
          professionnalisme et la crédibilité du cabinet tout en offrant une
          expérience utilisateur fluide.
        </p>

        <h2>Objectifs</h2>
        <ul>
          <li>Présenter les services juridiques offerts.</li>
          <li>Faciliter la prise de contact via un formulaire dédié.</li>
        </ul>

        <h2>
          Implémentation
        </h2>
        <p>
          Développement grâce à WordPress et Elementor Pro pour une
          personnalisation avancée. Intégration d’un formulaire de contact
          sécurisé avec validation et notifications par e-mail. Optimisation
          des performances via la compression d’images et l’utilisation de
          plugins de mise en cache.
        </p>
      </>
    ),
  },
  // creation d'une application de monitoring des taches en java springboot + angular
  {
    slug: "app-monitoring-taches",
    title: "Application de Monitoring des Tâches",
    date: "2022 - 2023",
    description: "Application web pour le suivi des tâches en temps réel.",
    category: "Applications",
    tags: ["Java", "Spring Boot", "Angular", "WebSocket", "Docker"],
    cover: "/images/projects/frequentiel/frequentiel.png",
    content: (
      <>
        <h2>Contexte</h2>
        <p>
          Développement d’une application web permettant aux équipes de suivre
          leurs tâches en temps réel. L’objectif était d’améliorer la
          productivité et la collaboration au sein des équipes, mais surtout de
          réagir rapidement en cas de problème, avant même qu’un client ne le
          signale.
        </p>

        <h2>
          Fonctionnalités
        </h2>
        <ul>
          <li>Tableau de bord interactif pour visualiser l’état des tâches.</li>
          <li>Mise à jour en temps réel via WebSocket.</li>
          <li>Gestion des utilisateurs et des rôles.</li>
        </ul>

        <h2>
          Implémentation
        </h2>
        <p>
          Backend développé avec Java SpringBoot pour gérer la logique métier et
          les API REST. Frontend réalisé avec Angular pour une interface
          utilisateur réactive. Utilisation de WebSocket pour les mises à jour
          en temps réel. Déploiement via Docker pour une scalabilité et une
          portabilité optimales.
        </p>
      </>
    ),
  },
  {
    slug: "integration-saas-automatisation",
    title: "Intégration SaaS & automatisation",
    date: "2025 — en cours",
    category: "Automatisation",
    description:
      "Connexion d’outils SaaS à travers des scénarios automatisés et des échanges de données contrôlés.",
    tags: ["Make", "API", "Automatisation"],
    visual: "AUTO",
    content: (
      <>
        <h2>Architecture d’intégration</h2>
        <p>
          Conception de scénarios Make reliant plusieurs services SaaS via
          leurs interfaces d’intégration. Les données sont transformées,
          validées puis transmises de manière structurée.
        </p>
        <h2>Fiabilité</h2>
        <ul>
          <li>Gestion des erreurs et signalement des échecs d’exécution.</li>
          <li>Contrôles pour préserver la cohérence des données échangées.</li>
          <li>Découplage des systèmes afin de faciliter leur évolution.</li>
        </ul>
        <p>
          Le fonctionnement métier des services connectés n’est pas détaillé
          publiquement.
        </p>
      </>
    ),
  },
  // projet de site web portfolio (se que vous y etes actuellement)
  {
    slug: "portfolio-personnel",
    title: "Ce portfolio — de la maquette au code",
    date: "2025 — 2026",
    description: "Conçu dans Figcraft, développé en Next.js 16 : chaque refonte part d’une maquette validée.",
    category: "Sites web",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Accessibilité", "Vercel"],
    stats: [
      { value: "10", label: "planches Figcraft avant le code" },
      { value: "13", label: "projets, dont 4 schémas en React" },
      { value: "0", label: "bibliothèque d’interface" },
      { value: "74", label: "commits" },
    ],
    facts: [
      { label: "Type", value: "Projet personnel" },
      { label: "Mon rôle", value: "Design, contenu et développement" },
    ],
    content: (
      <>
        <h2>La maquette d’abord</h2>
        <p>
          Chaque évolution du site commence par une planche Figcraft : un audit de l’existant, une proposition, puis la maquette des pages, desktop et mobile. Le code ne démarre qu’une fois la proposition validée, et le résultat est vérifié dans le navigateur avant d’être poussé.
        </p>
        <Pipeline
          steps={[
            ["Audit", "captures et constats", "ce qui freine le visiteur"],
            ["Maquette", "Figcraft", "desktop et mobile"],
            ["Code", "Next.js 16", "composants sur mesure"],
            ["Vérification", "navigateur", "desktop, mobile, types, lint"],
          ]}
        />
        <h2>Une stack actuelle, sans superflu</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Next.js 16 et React 19</dt>
            <dd>Pages statiques, transitions entre une carte et sa fiche grâce aux View Transitions.</dd>
          </div>
          <div>
            <dt>Tailwind 4 et CSS sur mesure</dt>
            <dd>Une palette et des composants maison, aucune bibliothèque d’interface.</dd>
          </div>
          <div>
            <dt>Données typées</dt>
            <dd>Tous les projets dans un seul fichier TypeScript ; les compteurs de compétences sont calculés à partir des tags.</dd>
          </div>
          <div>
            <dt>Schémas en React</dt>
            <dd>Les schémas d’architecture des fiches sont du HTML et du SVG, pas des images.</dd>
          </div>
        </dl>
        <h2>Une expérience pensée pour un recruteur</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Contact sans friction</dt>
            <dd>L’email se copie en un clic, avec repli vers la messagerie.</dd>
          </div>
          <div>
            <dt>Filtres partageables</dt>
            <dd>Catégorie et compétence dans l’URL : un lien ouvre la liste déjà filtrée, et le retour depuis une fiche la retrouve.</dd>
          </div>
          <div>
            <dt>Mobile allégé</dt>
            <dd>Parcours en accordéon, barre d’action qui s’efface au bon moment.</dd>
          </div>
          <div>
            <dt>Projets confidentiels</dt>
            <dd>Les projets professionnels sont expliqués par leur architecture, sans exposer le métier des clients.</dd>
          </div>
        </dl>
        <h2>Accessible par défaut</h2>
        <dl className="arch-points is-2">
          <div>
            <dt>Navigation au clavier</dt>
            <dd>Lien d’évitement, menu qui se ferme avec Échap et rend le focus.</dd>
          </div>
          <div>
            <dt>Repères</dt>
            <dd>La section visible et la page en cours sont signalées aux lecteurs d’écran.</dd>
          </div>
          <div>
            <dt>Moins de mouvement</dt>
            <dd>Les animations se coupent quand le système le demande.</dd>
          </div>
          <div>
            <dt>Contrastes</dt>
            <dd>Revus sur le thème sombre, états de survol compris.</dd>
          </div>
        </dl>
      </>
    ),
  },

];
