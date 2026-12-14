// Premier poste de développeur (alternance Frequentiel), pour « X ans d'expérience »
export const experienceYears = new Date().getFullYear() - 2022;

export const profile = {
  name: "Axel Ibanez",
  title: "Développeur Full Stack",
  location: "Toulouse (Compans Caffarelli)",
  // Statut et accroche : affichés sur l'accueil, le CV et dans les données pour Google
  company: "Omena", // employeur actuel
  status: "Ouvert aux opportunités",
  headline: "Développeur full stack Java / Spring et React / Angular",
  degree: { level: "BAC+5", label: "MBA Développeur Full Stack", short: "MBA full stack" },
  // Bandeau défilant de l'accueil (« Mon terrain de jeu »)
  stack: ["Java / Spring Boot", "React & Angular", "PostgreSQL", "Docker / CI-CD", "Rust & automatisation"],
  about:
    "Je conçois et fais évoluer des applications web et des outils logiciels, de l’interface jusqu’au déploiement, avec une attention particulière à la maintenabilité, à la qualité du code et à l’expérience utilisateur. Développeur full stack chez Omena depuis 2025, je mène aussi des projets indépendants : plateforme web, sites vitrines, visite 3D.",
  contact: {
    email: "contact@axelibanez.dev",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/axel-ibanez-9a2918193",
    github: "https://github.com/XENOR31-Toulouse",
  },
  skills: {
    core: [
      "Java", "Spring Boot", "TypeScript", "React", "Angular", "Next.js",
      "PostgreSQL", "Flyway", "Architecture hexagonale", "API REST",
      "Docker", "GitHub Actions", "Rust", "Linux", "Nginx",
      "Cypress", "MySQL", "MongoDB", "Kubernetes", "Kafka", "Git",
      "SvelteKit", "Three.js", "SQLite", "Elasticsearch", "Make", "Vitest",
      "JavaScript", "HTML", "CSS", "Agile / Scrum",
    ],
    // Les mêmes compétences, rangées par familles pour la page d'accueil
    groups: [
      { label: "Back-end", items: ["Java", "Spring Boot", "API REST", "Architecture hexagonale", "Kafka"] },
      { label: "Front-end", items: ["TypeScript", "React", "Angular", "Next.js", "SvelteKit", "Three.js", "JavaScript", "HTML / CSS"] },
      { label: "Données", items: ["PostgreSQL", "Flyway", "SQLite", "Elasticsearch", "MySQL", "MongoDB"] },
      { label: "DevOps & infra", items: ["Docker", "Kubernetes", "GitHub Actions", "Linux", "Nginx"] },
      { label: "Natif & automatisation", items: ["Rust", "Make"] },
      { label: "Qualité & méthode", items: ["Cypress", "Vitest", "Git", "Agile / Scrum"] },
    ],
  },
  experience: [
    {
      period: "Depuis 2025",
      company: "Omena",
      role: "Développeur Full Stack",
      // Une ligne pour l'accueil : le détail reste sur /cv
      summary: "Un produit SaaS de bout en bout, de l’interface Angular au déploiement.",
      projects: [
        { slug: "interfaces-web-et-architecture", label: "Produit SaaS" },
        { slug: "saas-multi-organisation", label: "SaaS multi-organisation" },
        { slug: "application-desktop-rust", label: "Console Rust" },
      ],
      highlights: [
        "Conception et développement d’un produit SaaS de bout en bout : Java / Spring Boot, Angular, PostgreSQL",
        "Architecture multi-organisation avec isolation des données dans PostgreSQL, de la V1 à la V2",
        "Outillage et automatisation : console native en Rust, orchestration de workflows, déploiement continu (GitHub Actions, Docker)",
      ],
    },
    {
      period: "Depuis 2024",
      company: "Projets indépendants",
      role: "Développeur web & designer",
      summary: "Une plateforme de commande en temps réel, des sites vitrines et un showroom 3D.",
      projects: [
        { slug: "plateforme-commande-temps-reel", label: "Plateforme de commande" },
        { slug: "frenchy-cover", label: "Frenchy Cover" },
        { slug: "site-avocat", label: "Site avocat" },
      ],
      highlights: [
        "Plateforme de commande en temps réel pour Magnova Studio : conception, design, développement et déploiement, seul",
        "Site vitrine avec showroom 3D au défilement pour un atelier de covering automobile",
        "Site vitrine WordPress pour un cabinet d’avocat",
      ],
    },
    {
      period: "2023 - 2025",
      company: "Frequentiel",
      role: "Développeur Full Stack en alternance",
      summary: "Le suivi de l’usage client, des microservices hexagonaux et la formation Cypress.",
      projects: [
        { slug: "dashboard-interne", label: "Suivi de l’usage" },
        { slug: "formation-cypress-frequentiel", label: "Formation Cypress" },
      ],
      highlights: [
        "Mise en place d’un suivi d’utilisation client (front & back) exposé aux équipes produit",
        "Conception et déploiement de microservices en architecture hexagonale pour une solution SaaS",
        "Formation de l’équipe test aux bonnes pratiques et à l’usage de Cypress"
      ]
    },
    {
      period: "2022 - 2023",
      company: "Frequentiel",
      role: "Développeur Web en alternance",
      summary: "Des interfaces Angular et une application interne de monitoring des tâches.",
      projects: [{ slug: "app-monitoring-taches", label: "Monitoring des tâches" }],
      highlights: [
        "Création d’interfaces Angular pour de nouvelles features",
        "Développement d’une application interne de monitoring des tâches",
        "Corrections et itérations suite aux retours QA"
      ]
    },
    {
      period: "20** - 2022",
      company: "Différents stages",
      role: "Développeur / Maintenance informatique",
      summary: "La maintenance des postes, de l’infrastructure IT et des SI.",
      highlights: [
        "Maintenance Windows, Mac, Linux",
        "Pilotage et maintenance de l’infrastructure IT et des SI"
      ]
    }
  ],
  education: [
    { label: "MBA Développeur Full Stack (BAC+5)", school: "MyDigitalSchool", period: "2022 - 2025" },
    { label: "Bachelor Développeur Web (BAC+3)", school: "MyDigitalSchool", period: "2020 - 2022" },
    { label: "BTS SIO", school: "Lycée Polyvalent Pardailhan", period: "" }
  ],
  languages: [
    { label: "Français", level: "Langue maternelle" },
    { label: "Anglais", level: "B2 (TOEIC)" }
  ],
  interests: ["Cinéma", "PC building", "Homelabbing", "Automobile"]
} as const;

// « En poste chez Omena · ouvert aux opportunités » : la même phrase sur l'accueil et le CV
export const statusLine = `En poste chez ${profile.company}, ${profile.status.toLowerCase()}`;