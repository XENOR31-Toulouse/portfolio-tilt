"use client";
import { useState } from "react";

type Page = { id: string; label: string };

/**
 * Comparateur avant / après : les deux captures superposées, une poignée à glisser
 * (ou les flèches du clavier) découvre l'une ou l'autre. Une page et un écran au choix.
 */
export default function BeforeAfter({
  pages,
  base,
  before = "Avant",
  after = "Après",
}: {
  pages: Page[];
  base: string; // dossier des captures : {base}/{d|m}-{id}-{avant|apres}.webp
  before?: string;
  after?: string;
}) {
  const [page, setPage] = useState(pages[0].id);
  const [screen, setScreen] = useState<"d" | "m">("d");
  const [pos, setPos] = useState(50);
  const src = (side: "avant" | "apres") => `${base}/${screen}-${page}-${side}.webp`;
  const label = pages.find((p) => p.id === page)?.label ?? "";

  return (
    <figure className={`before-after is-${screen === "d" ? "desktop" : "mobile"}`}>
      <div className="ba-bar">
        <div className="ba-pages" role="group" aria-label="Page comparée">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === page}
              onClick={() => setPage(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="ba-screens" role="group" aria-label="Écran">
          <button type="button" aria-pressed={screen === "d"} onClick={() => setScreen("d")}>
            Ordinateur
          </button>
          <button type="button" aria-pressed={screen === "m"} onClick={() => setScreen("m")}>
            Mobile
          </button>
        </div>
      </div>

      <div className="ba-stage" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element -- captures déjà au bon format */}
        <img className="ba-img" src={src("avant")} alt={`${label}, ${before.toLowerCase()} : capture`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ba-img ba-after" src={src("apres")} alt={`${label}, ${after.toLowerCase()} : capture`} />
        <span className="ba-tag ba-tag-before" aria-hidden="true">{before}</span>
        <span className="ba-tag ba-tag-after" aria-hidden="true">{after}</span>
        <span className="ba-handle" aria-hidden="true" />
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Glisser pour comparer : à gauche ${before.toLowerCase()}, à droite ${after.toLowerCase()}`}
        />
      </div>
      <figcaption>
        {label} : glissez la poignée pour passer de l’ancien site à la refonte.
      </figcaption>
    </figure>
  );
}
