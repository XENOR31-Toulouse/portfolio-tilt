"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

/** Barre d'actions collée en bas de l'écran sur mobile. */
export default function MobileCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Masquée tant que les boutons du hero sont visibles, puis au contact et au pied de page
    const targets = [
      document.querySelector(".hero .actions"),
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter(
      (el): el is HTMLElement => !!el,
    );
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setHidden(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`mobile-cta${hidden ? " is-hidden" : ""}`} inert={hidden}>
      <a className="button primary" href="#projets">
        Voir les projets
      </a>
      <Link className="button is-outline" href="/contact">
        Contact
      </Link>
    </div>
  );
}
