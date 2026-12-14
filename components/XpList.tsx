"use client";
import { useEffect, useRef } from "react";
import { stagger } from "@/lib/motion";

type Experience = {
  period: string;
  company: string;
  role: string;
  highlights: readonly string[];
};

const mobile = "(max-width: 760px)";
const periodLabel = (period: string) =>
  period.includes("**") ? "Avant 2022" : period.replace(" - ", " → ");

/** Parcours : tout déplié sur desktop, accordéon sur mobile (seule l'expérience en cours reste ouverte). */
export default function XpList({ experience }: { experience: readonly Experience[] }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia(mobile).matches) return;
    const el = list.current;
    el?.querySelectorAll("details").forEach((d, i) => i > 0 && d.removeAttribute("open"));
    // Le repli raccourcit la page : une ancre située plus bas (#competences, #contact) serait dépassée
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (el && target && el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING) {
      requestAnimationFrame(() => target.scrollIntoView());
    }
  }, []);

  return (
    <div className="xp-list" ref={list}>
      {experience.map((e, i) => (
        <article
          key={`${e.company}-${e.period}-${e.role}`}
          className={`xp-card${i === 0 ? " is-current" : ""}`}
          data-reveal
          style={stagger(i)}
        >
          <details open>
            <summary
              onClick={(ev) => {
                if (!window.matchMedia(mobile).matches) ev.preventDefault();
              }}
            >
              <p className="xp-top">
                <span className="xp-period">{periodLabel(e.period)}</span>
                <span className="xp-company">{e.company}</span>
              </p>
              <h3>{e.role}</h3>
            </summary>
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </details>
        </article>
      ))}
    </div>
  );
}
