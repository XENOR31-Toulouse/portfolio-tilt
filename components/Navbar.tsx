"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CopyEmail from "./CopyEmail";

// Projets ouvre la page dédiée ; Parcours et Compétences sont des sections de l'accueil
const sections = [
  { id: "projets", label: "Projets", href: "/projects" },
  { id: "parcours", label: "Parcours", href: "/#parcours" },
  { id: "competences", label: "Compétences", href: "/#competences" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const home = path === "/";

  // Barre plus fine dès qu'on défile
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy : souligne la section visible de l'accueil
  useEffect(() => {
    if (!home) return;
    const els = [...sections.map((s) => s.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  // Menu ouvert : un toucher à côté ou un défilement le referme (il couvre la moitié de l'écran)
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 60) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={header}
      className={`site-header${compact ? " is-compact" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <nav className="shell nav" aria-label="Navigation principale">
        <Link className="brand" href="/" onClick={close}>
          axel<span>.</span>ibanez
        </Link>
        <button
          ref={button}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fermer ✕" : "Menu ☰"}
        </button>
        <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
          {sections.map((s) => (
            <Link
              key={s.id}
              href={s.href}
              aria-current={
                home && active === s.id
                  ? "location"
                  : s.id === "projets" && path.startsWith("/projects")
                    ? "page"
                    : undefined
              }
              onClick={close}
            >
              {s.label}
            </Link>
          ))}
          <Link href="/cv" aria-current={path === "/cv" ? "page" : undefined} onClick={close}>
            Mon CV
          </Link>
          <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined} onClick={close}>
            Contact
          </Link>
          <CopyEmail className="nav-contact" onCopied={close} />
        </div>
      </nav>
    </header>
  );
}
