"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Item = { id: string; label: string; num?: string };

/** Sommaire « Sur cette page » : la section lue est mise en avant pendant le défilement. */
export default function SectionNav({
  items,
  className = "",
  label = "Sur cette page",
  children,
}: {
  items: Item[];
  className?: string;
  label?: string;
  children?: ReactNode;
}) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLUListElement>(null);

  // Sommaire en pastilles (mobile) : la pastille active reste visible dans la rangée
  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!ul || !link || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({ left: link.offsetLeft - ul.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    // Section cliquée : prioritaire quand deux sections commencent à la même hauteur (colonnes)
    let clicked = "";
    const onHash = () => {
      clicked = decodeURIComponent(location.hash.slice(1));
      update();
    };
    // Section active : la plus basse dont le haut est passé sous le premier tiers de l'écran
    const update = () => {
      const line = window.innerHeight * 0.33;
      let current = sections[0];
      for (const s of sections) {
        const top = s.getBoundingClientRect().top;
        const best = current.getBoundingClientRect().top;
        if (top > line) continue;
        if (top > best + 1 || (Math.abs(top - best) <= 1 && s.id === clicked)) current = s;
      }
      setActive(current?.id);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", onHash);
    };
  }, [items]);

  return (
    <nav className={`section-nav ${className}`.trim()} aria-label={label}>
      <ul ref={list}>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>
              {i.num && <span className="section-nav-num">{i.num}</span>}
              {i.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </nav>
  );
}
