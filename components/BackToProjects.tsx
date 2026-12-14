"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";

// Clé partagée avec ProjectExplorer, qui y range les filtres en cours (?cat=…&tag=…)
export const LIST_KEY = "projects-list-query";

// « ← Tous les projets » : revient à la liste avec les filtres que le visiteur avait choisis
export default function BackToProjects({ className, style }: { className?: string; style?: CSSProperties }) {
  const router = useRouter();
  return (
    <Link
      className={className}
      style={style}
      href="/projects"
      onClick={(e) => {
        const query = sessionStorage.getItem(LIST_KEY);
        if (!query) return;
        e.preventDefault();
        router.push(`/projects${query}`);
      }}
    >
      Retour aux projets
    </Link>
  );
}
