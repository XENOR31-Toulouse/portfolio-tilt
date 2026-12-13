import Image from "next/image";

// Logo de l'entreprise pour qui le projet a été fait. Seulement quand on peut la nommer.
export const orgs = {
  frequentiel: { name: "Frequentiel", logo: "/images/logos/frequentiel.png", bg: "#fff" },
  omena: { name: "Omena", logo: "/images/logos/omena.svg", bg: "#fff" },
  magnova: { name: "Magnova Studio", logo: "/images/logos/magnova-studio.svg", bg: "transparent" },
  frenchy: { name: "Frenchy Cover", logo: "/images/logos/frenchy-cover.webp", bg: "#000" },
} as const;

export type Org = keyof typeof orgs;

export default function OrgBadge({ org, className = "" }: { org: Org; className?: string }) {
  const { name, logo, bg } = orgs[org];
  return (
    <span className={`org-badge ${className}`.trim()}>
      <Image
        src={logo}
        alt=""
        width={18}
        height={18}
        unoptimized={logo.endsWith(".svg")}
        style={bg === "transparent" ? { padding: 0, background: "none" } : { background: bg }}
      />
      {name}
    </span>
  );
}
