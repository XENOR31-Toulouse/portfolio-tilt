import { ImageResponse } from "next/og";
import { projects } from "@/lib/projects";
import { experienceYears, profile } from "@/lib/profile";
import { Asterisk, C, OgFrame, Pill, Scribble, ogFonts, ogSize } from "@/lib/og";

export const alt = "Axel Ibanez — Développeur Full Stack. Des idées. Du code. Du concret.";
export const size = ogSize;
export const contentType = "image/png";

const line = { fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -4 };

export default async function Image() {
  const stats = [
    { value: `${experienceYears} ans`, label: "d’expérience" },
    { value: String(projects.length), label: "projets" },
    { value: profile.degree.level, label: profile.degree.short },
  ];
  return new ImageResponse(
    (
      <OgFrame right={<Pill dot={C.yellow}>Ouvert aux opportunités · Toulouse</Pill>}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ ...line, display: "flex" }}>Des idées.</div>
          <div style={{ ...line, display: "flex" }}>Du code.</div>
          <div style={{ ...line, display: "flex", color: C.accent }}>
            Du&nbsp;
            <div style={{ display: "flex", position: "relative" }}>
              concret.
              <div style={{ display: "flex", position: "absolute", left: 0, bottom: -18 }}>
                <Scribble width={388} />
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 44 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontSize: 44, fontWeight: 700, color: C.yellow, letterSpacing: -1 }}>{s.value}</div>
                <div style={{ fontSize: 20, color: C.muted }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              padding: "22px 28px",
              borderRadius: 14,
              background: C.yellow,
              color: C.onAccent,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", fontSize: 26, lineHeight: 1.25 }}>
              <span style={{ fontWeight: 500 }}>Développeur full stack</span>
              <span style={{ fontWeight: 700 }}>Java · React · Angular</span>
            </div>
            <Asterisk size={38} color={C.onAccent} />
          </div>
        </div>
      </OgFrame>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
