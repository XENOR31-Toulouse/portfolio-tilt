"use client";
import { useState } from "react";

type Page = { id: string; label: string };

/**
 * Comparateur avant / après : les deux captures superposées, une poignée à glisser
 * (ou les flèches du clavier) découvre l'une ou l'autre.
 * Captures attendues dans {base} :
 *   {d|m}-{id}-{avant|apres}.webp    haut de page
 *   {d|m}-{id}-2-{avant|apres}.webp  un écran plus bas
 *   t-{id}.webp                      vignette de la page
 */
export default function BeforeAfter({
  pages,
  base,
  before = "Avant",
  after = "Après",
  views = true,
  screens = true,
  caption = "Glissez la poignée pour passer de l’ancien site à la refonte, puis changez de page.",
}: {
  pages: Page[];
  base: string;
  before?: string;
  after?: string;
  views?: boolean; // captures « -2 » (un écran plus bas) disponibles
  screens?: boolean; // captures mobile « m- » disponibles
  caption?: string;
}) {
  const [page, setPage] = useState(pages[0].id);
  const [screen, setScreen] = useState<"d" | "m">("d");
  const [view, setView] = useState<1 | 2>(1);
  const [pos, setPos] = useState(50);
  const src = (side: "avant" | "apres") =>
    `${base}/${screen}-${page}${view === 2 ? "-2" : ""}-${side}.webp`;
  const index = pages.findIndex((p) => p.id === page);
  const label = pages[index]?.label ?? "";

  return (
    <figure
      className={`before-after is-${screen === "d" ? "desktop" : "mobile"}`}
    >
      <div className="ba-bar">
        <p className="ba-current">
          <strong>{label}</strong>
          <span>
            Page {index + 1} sur {pages.length}
          </span>
        </p>
        <div className="ba-toggles">
          {views && (
            <div
              className="ba-switch"
              role="group"
              aria-label="Partie de la page"
            >
              <button
                type="button"
                aria-pressed={view === 1}
                onClick={() => setView(1)}
              >
                Haut de page
              </button>
              <button
                type="button"
                aria-pressed={view === 2}
                onClick={() => setView(2)}
              >
                Plus bas
              </button>
            </div>
          )}
          {screens && (
            <div className="ba-switch" role="group" aria-label="Écran">
              <button
                type="button"
                aria-pressed={screen === "d"}
                onClick={() => setScreen("d")}
              >
                Ordinateur
              </button>
              <button
                type="button"
                aria-pressed={screen === "m"}
                onClick={() => setScreen("m")}
              >
                Mobile
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        className="ba-stage"
        style={{ "--pos": `${pos}%` } as React.CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- captures déjà au bon format */}
        <img
          className="ba-img"
          src={src("avant")}
          alt={`${label}, ${before} : capture`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ba-img ba-after"
          src={src("apres")}
          alt={`${label}, ${after} : capture`}
        />
        <span className="ba-tag ba-tag-before" aria-hidden="true">
          {before}
        </span>
        <span className="ba-tag ba-tag-after" aria-hidden="true">
          {after}
        </span>
        <span className="ba-handle" aria-hidden="true" />
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Glisser pour comparer : à gauche ${before}, à droite ${after}`}
        />
      </div>

      <figcaption>{caption}</figcaption>

      <ul className="ba-thumbs" aria-label="Pages comparées">
        {pages.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              aria-pressed={p.id === page}
              onClick={() => setPage(p.id)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${base}/t-${p.id}.webp`}
                alt=""
                width={320}
                height={200}
                loading="lazy"
              />
              <span>{p.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}
