"use client";
import { useEffect, useState } from "react";
import CopyEmail from "./CopyEmail";

/** Page CV, mobile : le PDF et l'email restent à portée pendant le défilement. */
export default function CvMobileBar({ pdf }: { pdf: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Masquée tant que les boutons du hero ou ceux de la fin de page sont visibles
    const targets = [
      document.querySelector(".cv-hero .actions"),
      document.querySelector(".cv-final-cta"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mobile-cta cv-mobile-bar${hidden ? " is-hidden" : ""}`} inert={hidden}>
      <a className="button primary" href={pdf} download="Axel_Ibanez_CV.pdf">
        Télécharger le CV (PDF) <span aria-hidden="true">↓</span>
      </a>
      <CopyEmail className="button cv-mobile-copy" label="Email" />
    </div>
  );
}
