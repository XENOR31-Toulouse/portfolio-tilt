import { profile } from "@/lib/profile";
import { siteUrl } from "@/lib/site";

// Données structurées (schema.org) lues par les moteurs de recherche.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const personRef = { "@type": "Person", "@id": `${siteUrl}/#axel`, name: profile.name, url: siteUrl };

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...personRef,
      jobTitle: profile.title,
      image: `${siteUrl}/images/profile.webp`,
      address: { "@type": "PostalAddress", addressLocality: "Toulouse", addressCountry: "FR" },
      worksFor: { "@type": "Organization", name: profile.company },
      alumniOf: { "@type": "EducationalOrganization", name: "MyDigitalSchool" },
      knowsAbout: ["Java", "Spring Boot", "React", "Angular", "TypeScript", "Next.js", "PostgreSQL", "Docker", "Kafka", "Rust"],
      sameAs: [profile.links.linkedin, profile.links.github],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: siteUrl,
      name: "Axel Ibanez — Développeur Full Stack",
      inLanguage: "fr-FR",
      author: { "@id": personRef["@id"] },
    },
  ],
};
