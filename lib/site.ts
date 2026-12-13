// Adresse publique du site, pour les aperçus de lien, le sitemap et robots.txt.
// Sur Vercel : le domaine de production du projet. NEXT_PUBLIC_SITE_URL permet de la forcer.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
