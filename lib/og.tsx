import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";

// Aperçus de lien (Open Graph) : mêmes couleurs que le site, jaune pour ce qu'il faut retenir.
export const ogSize = { width: 1200, height: 630 };
export const C = {
  bg: "#0c0b0f",
  surface: "#151319",
  ink: "#f3f0f7",
  muted: "#a6a0b1",
  accent: "#b393fb",
  yellow: "#ffe08a",
  onAccent: "#181021",
  line: "#2a2730",
  ink2: "#d6d0df",
  green: "#6ee7a8",
};

export async function ogFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [medium, bold] = await Promise.all([
    readFile(join(dir, "SpaceGrotesk-Medium.ttf")),
    readFile(join(dir, "SpaceGrotesk-Bold.ttf")),
  ]);
  return [
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

export function Scribble({ width }: { width: number }) {
  return (
    <svg aria-hidden="true" width={width} height={22} viewBox="0 0 100 10" preserveAspectRatio="none">
      <path d="M1 7.5C25 3.5 60 2 99 5" fill="none" stroke={C.yellow} strokeWidth={3.2} strokeLinecap="round" />
    </svg>
  );
}

export function Asterisk({ size, color }: { size: number; color: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"
        fill="none"
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OgFrame({ right, children }: { right?: ReactNode; children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: C.bg,
        backgroundImage: "radial-gradient(circle at 88% 0%, rgba(179,147,251,0.30), rgba(12,11,15,0) 58%)",
        color: C.ink,
        fontFamily: "Space Grotesk",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
          axel<span style={{ color: C.accent }}>.</span>ibanez
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

export function Pill({ children, dot }: { children: ReactNode; dot?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 20px",
        border: `1px solid ${C.line}`,
        borderRadius: 999,
        background: C.surface,
        color: "#d6d0df",
        fontSize: 22,
        fontWeight: 500,
      }}
    >
      {dot && <div style={{ width: 11, height: 11, borderRadius: 6, background: dot }} />}
      {children}
    </div>
  );
}
