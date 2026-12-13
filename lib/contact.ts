/**
 * Formulaire de contact : types de demande, champs et règles de validation.
 * Partagé entre la page (vérification pendant la saisie) et l'API (vérification finale).
 */

export const kinds = [
  { id: "poste", label: "Proposer un poste" },
  { id: "mission", label: "Mission freelance" },
  { id: "site", label: "Site ou application" },
  { id: "autre", label: "Autre chose" },
] as const;

export type Kind = (typeof kinds)[number]["id"];

/** Listes de choix : la première valeur est celle proposée par défaut. */
export const options = {
  contrat: ["CDI", "CDD", "Alternance", "Autre"],
  lieu: ["Toulouse · sur site", "Toulouse · hybride", "Télétravail", "Autre ville"],
  demarrage: ["Dès que possible", "D'ici 1 mois", "D'ici 3 mois", "Plus tard", "À définir"],
  format: ["Régie", "Forfait", "À définir"],
  duree: ["Moins d'un mois", "1 à 3 mois", "3 à 6 mois", "Plus de 6 mois", "À définir"],
  projet: ["Site vitrine", "Application web", "Refonte", "Autre"],
  budget: ["À définir", "< 3 k€", "3 – 8 k€", "8 – 15 k€", "> 15 k€"],
  echeance: ["D'ici 1 mois", "D'ici 3 mois", "D'ici 6 mois", "Pas de date fixe"],
} as const;

type OptionKey = keyof typeof options;

/** Champs propres à chaque type de demande (en plus de nom, email, objet, message). */
export const kindFields: Record<Kind, { key: OptionKey | "lien"; label: string; required?: boolean }[]> = {
  poste: [
    { key: "contrat", label: "Contrat", required: true },
    { key: "lieu", label: "Lieu" },
    { key: "demarrage", label: "Démarrage" },
    { key: "lien", label: "Lien vers l'offre" },
  ],
  mission: [
    { key: "format", label: "Format", required: true },
    { key: "duree", label: "Durée" },
    { key: "demarrage", label: "Démarrage" },
    { key: "lien", label: "Stack ou cahier des charges" },
  ],
  site: [
    { key: "projet", label: "Type de projet", required: true },
    { key: "budget", label: "Budget indicatif" },
    { key: "echeance", label: "Échéance" },
    { key: "lien", label: "Site actuel ou maquette" },
  ],
  autre: [],
};

export const limits = { nom: 80, email: 120, entreprise: 100, telephone: 30, objet: 140, message: 3000, lien: 300 };
export const MESSAGE_MIN = 20;

export type ContactData = {
  kind: Kind;
  nom: string;
  email: string;
  entreprise: string;
  telephone: string;
  objet: string;
  message: string;
  consent: boolean;
  details: Partial<Record<OptionKey | "lien", string>>;
};

export type Errors = Partial<Record<"kind" | "nom" | "email" | "entreprise" | "telephone" | "objet" | "message" | "consent" | "lien" | OptionKey, string>>;

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

export function emailError(v: string): string | undefined {
  const s = v.trim();
  if (!s) return "Indiquez votre adresse email.";
  if (!s.includes("@")) return "Il manque le « @ » : vérifiez l’adresse.";
  if (!EMAIL_RE.test(s) || s.length > limits.email) return "Cette adresse ne semble pas valide.";
}

export function validate(d: ContactData): Errors {
  const e: Errors = {};
  if (!kinds.some((k) => k.id === d.kind)) e.kind = "Choisissez le type de demande.";
  if (!d.nom.trim()) e.nom = "Indiquez votre nom.";
  else if (d.nom.length > limits.nom) e.nom = "Ce nom est trop long.";
  const em = emailError(d.email);
  if (em) e.email = em;
  if (d.entreprise.length > limits.entreprise) e.entreprise = "Ce nom est trop long.";
  if (d.telephone && !/^[+\d][\d\s.()-]{5,}$/.test(d.telephone.trim())) e.telephone = "Ce numéro ne semble pas valide.";
  if (!d.objet.trim()) e.objet = "Donnez un objet à votre message.";
  else if (d.objet.length > limits.objet) e.objet = "L’objet est trop long.";
  if (d.message.trim().length < MESSAGE_MIN) e.message = `Quelques mots de plus (${MESSAGE_MIN} caractères minimum).`;
  else if (d.message.length > limits.message) e.message = `${limits.message} caractères maximum.`;
  if (!d.consent) e.consent = "Cochez la case pour que je puisse vous répondre.";
  for (const f of kindFields[d.kind] ?? []) {
    const v = (d.details[f.key] ?? "").trim();
    if (f.key === "lien") {
      if (v && (!/^https?:\/\/\S+$/i.test(v) || v.length > limits.lien)) e.lien = "Collez une adresse complète, qui commence par https://";
    } else if (v && !(options[f.key] as readonly string[]).includes(v)) {
      e[f.key] = "Choisissez une valeur dans la liste.";
    } else if (f.required && !v) {
      e[f.key] = "Ce choix est obligatoire.";
    }
  }
  return e;
}

/** Normalise un corps de requête inconnu en ContactData (l'API ne fait confiance à rien). */
export function parse(body: unknown): ContactData {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const kind = str(b.kind) as Kind;
  const raw = (b.details && typeof b.details === "object" ? b.details : {}) as Record<string, unknown>;
  const details: ContactData["details"] = {};
  for (const f of kindFields[kind] ?? []) details[f.key] = str(raw[f.key]);
  return {
    kind,
    nom: str(b.nom),
    email: str(b.email).trim(),
    entreprise: str(b.entreprise),
    telephone: str(b.telephone),
    objet: str(b.objet),
    message: str(b.message),
    consent: b.consent === true,
    details,
  };
}
