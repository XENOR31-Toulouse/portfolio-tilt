// Mini-illustrations des projets mis en avant, à la place des gros mots WEB / FLOW / RUST.
// Purement décoratives : les couleurs viennent des classes .pv-* de globals.css.

function Dots({ x = 16, y = 18 }: { x?: number; y?: number }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="pv-dot" cx={x + i * 16} cy={y} r="4.5" />
      ))}
    </>
  );
}

function WebVisual() {
  const bars = [46, 70, 58, 96, 80, 118, 104, 132, 92, 140, 124, 160];
  return (
    <svg viewBox="0 0 700 600" preserveAspectRatio="xMidYMin slice">
      <g transform="translate(48 64)">
        <rect className="pv-window" width="640" height="600" rx="16" />
        <Dots y={19} />
        <rect className="pv-faint" x="80" y="8" width="240" height="22" rx="6" />
        <text className="pv-mono" x="92" y="23">app.interne / tableau de bord</text>
        <rect className="pv-line" y="38" width="640" height="1" />
        <rect className="pv-soft" x="12" y="80" width="112" height="18" rx="6" />
        {[
          [58, 104, 10],
          [84, 84, 8],
          [104, 96, 8],
          [124, 72, 8],
          [144, 90, 8],
        ].map(([y, w, h]) => (
          <rect key={y} className="pv-line" x="16" y={y} width={w} height={h} rx="4" />
        ))}
        <rect className="pv-strong" x="144" y="58" width="220" height="14" rx="4" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${144 + i * 156} 88)`}>
            <rect className="pv-panel" width="144" height="76" rx="10" />
            <rect className="pv-line" x="12" y="14" width="60" height="6" rx="3" />
            <rect className={i === 0 ? "pv-accent" : "pv-strong"} x="12" y="32" width="80" height="14" rx="4" />
            <rect className="pv-soft" x="12" y="56" width="110" height="4" rx="2" />
          </g>
        ))}
        <g transform="translate(144 180)">
          <rect className="pv-panel" width="456" height="200" rx="10" />
          {bars.map((h, i) => (
            <rect
              key={i}
              className={i === bars.length - 1 ? "pv-accent" : "pv-bar"}
              x={20 + i * 36}
              y={184 - h}
              width="20"
              height={h}
              rx="4"
            />
          ))}
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(144 ${396 + i * 44})`}>
            <rect className="pv-faint" width="456" height="36" rx="8" />
            <circle className="pv-bar" cx="20" cy="18" r="8" />
            <rect className="pv-line" x="40" y="14" width="120" height="8" rx="4" />
            <rect className="pv-line" x="220" y="14" width="80" height="8" rx="4" />
            <rect className={i === 1 ? "pv-warn" : "pv-ok"} x="380" y="10" width="60" height="16" rx="8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

const flowNodes = [
  { label: "Webhook", x: 20, y: 40, w: 105 },
  { label: "Planifié", x: 20, y: 120, w: 92 },
  { label: "Transformer", x: 170, y: 80, w: 121, hot: true },
  { label: "API", x: 330, y: 40, w: 66 },
  { label: "Notifier", x: 330, y: 120, w: 92 },
];

function FlowVisual() {
  return (
    <svg viewBox="0 0 440 196" preserveAspectRatio="xMidYMid meet">
      <path
        className="pv-link"
        d="M125 58C148 58 148 98 170 98M112 138C140 138 140 98 170 98M291 98C311 98 311 58 330 58M291 98C311 98 311 138 330 138"
      />
      {flowNodes.map((n) => (
        <g key={n.label} transform={`translate(${n.x} ${n.y})`} className={n.hot ? "pv-node is-hot" : "pv-node"}>
          <rect width={n.w} height="36" rx="10" />
          <circle cx="18" cy="18" r="3.5" />
          <text x="30" y="22.5">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function DesktopVisual() {
  return (
    <svg viewBox="0 0 476 196" preserveAspectRatio="xMidYMid meet">
      <g transform="translate(28 30)">
        <rect className="pv-window" width="420" height="200" rx="12" />
        <Dots y={16} />
        <text className="pv-mono" x="72" y="20">supervision — egui</text>
        <rect className="pv-line" y="32" width="420" height="1" />
        {[
          ["service-a", "OK", "pv-ok-text"],
          ["service-b", "OK", "pv-ok-text"],
          ["service-c", "ALERTE", "pv-warn-text"],
        ].map(([name, state, cls], i) => (
          <text key={name} className={`pv-mono ${cls}`} x="16" y={60 + i * 20}>
            ● {name.padEnd(12, " ")}{state}
          </text>
        ))}
        <path className="pv-curve" d="M200 122L224 110L248 116L272 92L296 100L320 74L344 82L368 62L392 70" />
      </g>
    </svg>
  );
}

// Tableau de commandes en direct, en trois colonnes
function LiveVisual() {
  const cols = [
    ["à valider", [1, 1, 0]],
    ["en cours", [2, 0]],
    ["prêt", [1]],
  ] as const;
  return (
    <svg viewBox="0 0 476 196" preserveAspectRatio="xMidYMid meet">
      <g transform="translate(28 30)">
        <rect className="pv-window" width="420" height="200" rx="12" />
        <Dots y={16} />
        <text className="pv-mono" x="72" y="20">direct · 3 écrans synchronisés</text>
        <rect className="pv-line" y="32" width="420" height="1" />
        {cols.map(([label, cards], c) => (
          <g key={label} transform={`translate(${14 + c * 136} 44)`}>
            <text className="pv-mono" x="2" y="10">{label}</text>
            {cards.map((k, i) => (
              <g key={i} transform={`translate(0 ${20 + i * 40})`}>
                <rect className={k === 2 ? "pv-accent" : "pv-panel"} width="124" height="32" rx="8" />
                <rect className={k === 2 ? "pv-window" : "pv-strong"} x="10" y="10" width="34" height="12" rx="4" />
                <rect className="pv-soft" x="52" y="14" width="56" height="4" rx="2" />
              </g>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}

// Plusieurs organisations, une table : seules les lignes de l'organisation A ressortent
function RlsVisual() {
  const rows = ["a", "b", "a", "c", "a"];
  return (
    <svg viewBox="0 0 476 196" preserveAspectRatio="xMidYMid meet">
      {["A", "B", "C"].map((o, i) => (
        <g key={o} transform={`translate(24 ${34 + i * 46})`} className={i === 0 ? "pv-node is-hot" : "pv-node"}>
          <rect width="84" height="34" rx="10" />
          <circle cx="18" cy="17" r="3.5" />
          <text x="30" y="21.5">Org. {o}</text>
        </g>
      ))}
      <path className="pv-link" d="M108 51C150 51 150 98 196 98" />
      <g transform="translate(196 22)">
        <rect className="pv-window" width="256" height="152" rx="12" />
        <text className="pv-mono" x="14" y="20">table · RLS</text>
        <rect className="pv-line" y="30" width="256" height="1" />
        {rows.map((r, i) => (
          <g key={i} transform={`translate(14 ${42 + i * 21})`}>
            <rect className={r === "a" ? "pv-accent" : "pv-faint"} width="12" height="12" rx="6" />
            <rect className={r === "a" ? "pv-strong" : "pv-faint"} x="22" y="3" width={r === "a" ? 150 : 120} height="6" rx="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}

const visuals: Record<string, () => React.ReactNode> = {
  WEB: WebVisual,
  FLOW: FlowVisual,
  RUST: DesktopVisual,
  LIVE: LiveVisual,
  RLS: RlsVisual,
};

export function hasProjectVisual(visual?: string) {
  return !!visual && visual in visuals;
}

export default function ProjectVisual({ visual }: { visual: string }) {
  const Visual = visuals[visual];
  return (
    <div className={`project-visual pv-${visual.toLowerCase()}`} aria-hidden="true">
      <Visual />
    </div>
  );
}
