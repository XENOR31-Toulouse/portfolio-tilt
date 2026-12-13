import { ImageResponse } from "next/og";
import { orgs } from "@/components/OrgBadge";
import { projects } from "@/lib/projects";
import { period } from "@/lib/period";
import { C, OgFrame, Pill, Scribble, ogFonts, ogSize } from "@/lib/og";

export const alt = "Fiche projet — portfolio d’Axel Ibanez";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Coupe un texte trop long : à la fin d'une phrase si possible, sinon au dernier mot.
function cut(s: string, n: number) {
  if (s.length <= n) return s;
  const end = s.lastIndexOf(". ", n);
  return end > n / 2 ? s.slice(0, end + 1) : `${s.slice(0, n).replace(/\s+\S*$/, "")}…`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  const when = period(p?.date);
  const meta = [p?.org && orgs[p.org].name, p?.category, when.label].filter(Boolean).join(" · ");
  const stats = p?.stats?.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <OgFrame right={<Pill dot={when.live ? "#6ee7a8" : undefined}>{when.live ? "En cours" : "Fiche projet"}</Pill>}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3, color: C.accent, textTransform: "uppercase" }}>
            {meta || "Projet"}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2, maxWidth: 1000 }}>
              {cut(p?.title ?? "Projet", 80)}
            </div>
            <Scribble width={190} />
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.4, color: C.muted, maxWidth: 980 }}>
            {cut(p?.description ?? "", 150)}
          </div>
        </div>
        <div style={{ display: "flex", gap: stats.length > 0 ? 44 : 12, alignItems: "flex-start" }}>
          {stats.length > 0
            ? stats.map((s) => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 320 }}>
                  <div style={{ fontSize: 40, fontWeight: 700, color: C.yellow, letterSpacing: -1 }}>{s.value.replace("≈", "~")}</div>
                  <div style={{ fontSize: 19, lineHeight: 1.3, color: C.muted }}>{cut(s.label.split(" :")[0], 58)}</div>
                </div>
              ))
            : (p?.tags ?? []).slice(0, 5).map((t) => (
                <div key={t} style={{ fontSize: 22, color: "#d6d0df", padding: "8px 18px", border: `1px solid ${C.line}`, borderRadius: 999 }}>
                  {t}
                </div>
              ))}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
