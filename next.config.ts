import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ancienne adresse de la fiche Cypress (slug passé en minuscules)
  async redirects() {
    return [
      {
        source: "/projects/Formation-Cypress-testeur-Frequentiel",
        destination: "/projects/formation-cypress-frequentiel",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
