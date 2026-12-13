import Image from "next/image";

// Logo de l'entreprise pour qui le projet a été fait. Seulement quand on peut la nommer.
export const orgs = {
  frequentiel: { name: "Frequentiel", logo: "/images/logos/frequentiel.png" },
  omena: { name: "Omena", logo: "/images/logos/omena.svg" },
} as const;

export type Org = keyof typeof orgs;

export default function OrgBadge({ org, className = "" }: { org: Org; className?: string }) {
  const { name, logo } = orgs[org];
  return (
    <span className={`org-badge ${className}`.trim()}>
      <Image src={logo} alt="" width={18} height={18} unoptimized={logo.endsWith(".svg")} />
      {name}
    </span>
  );
}
