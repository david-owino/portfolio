import type { Project } from "@/content";

/**
 * Custom artwork for each project, used until real screenshots exist.
 * Each one sketches the project's core idea rather than decorating.
 */
const L = "var(--color-line-strong)";
const M = "var(--color-subtle)";
const A = "var(--color-accent)";

function Ledger() {
  // An M-Pesa message becomes categorised spending.
  return (
    <>
      <rect x="40" y="62" width="150" height="104" rx="14" fill="var(--color-card)" stroke={L} />
      <path d="M58 166 l-6 18 22 -18" fill="var(--color-card)" stroke={L} />
      <rect x="58" y="82" width="54" height="7" rx="3.5" fill={A} />
      {[100, 114, 128].map((y, i) => (
        <rect key={y} x="58" y={y} width={[112, 96, 70][i]} height="6" rx="3" fill={L} />
      ))}
      <rect x="58" y="146" width="40" height="6" rx="3" fill={M} opacity="0.6" />
      <path d="M206 114 h28 m-8 -7 l8 7 -8 7" stroke={M} strokeWidth="1.5" fill="none" />
      {[
        [70, 112, true],
        [96, 82, false],
        [122, 58, false],
        [148, 36, false],
      ].map(([y, w, hi]) => (
        <g key={String(y)}>
          <rect x="252" y={Number(y)} width="108" height="12" rx="6" fill="var(--color-card)" />
          <rect x="252" y={Number(y)} width={Number(w)} height="12" rx="6" fill={hi ? A : L} />
        </g>
      ))}
    </>
  );
}

function Cards() {
  return (
    <>
      {[-14, 0, 14].map((rot, i) => (
        <g key={rot} transform={`rotate(${rot} 200 210)`}>
          <rect
            x="160"
            y="56"
            width="80"
            height="116"
            rx="10"
            fill="var(--color-card)"
            stroke={i === 2 ? A : L}
          />
          <text
            x="172"
            y="80"
            fontFamily="var(--font-mono)"
            fontSize="14"
            fill={i === 2 ? A : M}
          >
            {["8", "Q", "A"][i]}
          </text>
        </g>
      ))}
      {/* Turn order: players around the table */}
      {[
        [70, 120],
        [330, 120],
        [200, 30],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="9" fill="none" stroke={i === 0 ? A : L} strokeWidth="1.5" />
      ))}
      <path d="M86 112 q40 -40 70 -36" stroke={M} strokeDasharray="3 4" fill="none" />
    </>
  );
}

function Explainer() {
  // Dense text on the left, a clear explanation on the right.
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x="48" y={60 + i * 13} width={[128, 116, 132, 104, 124, 136, 98, 120, 88][i]} height="5" rx="2.5" fill={L} />
      ))}
      <path d="M196 114 h24 m-7 -6 l7 6 -7 6" stroke={M} strokeWidth="1.5" fill="none" />
      <rect x="236" y="62" width="120" height="104" rx="12" fill="var(--color-card)" stroke={L} />
      <rect x="252" y="80" width="60" height="8" rx="4" fill={A} />
      <rect x="252" y="100" width="88" height="6" rx="3" fill={M} opacity="0.7" />
      <rect x="252" y="114" width="72" height="6" rx="3" fill={M} opacity="0.7" />
      <circle cx="256" cy="142" r="4" fill={A} />
      <rect x="266" y="139" width="56" height="6" rx="3" fill={L} />
    </>
  );
}

function Marketplace() {
  return (
    <>
      {[0, 1, 2].map((col) =>
        [0, 1].map((row) => {
          const hi = col === 1 && row === 0;
          const x = 72 + col * 90;
          const y = 44 + row * 82;
          return (
            <g key={`${col}-${row}`}>
              <rect x={x} y={y} width="76" height="68" rx="10" fill="var(--color-card)" stroke={hi ? A : L} />
              <rect x={x + 8} y={y + 8} width="60" height="30" rx="6" fill={hi ? "var(--color-accent-soft)" : "var(--color-line)"} />
              <rect x={x + 8} y={y + 46} width="40" height="5" rx="2.5" fill={hi ? A : M} opacity={hi ? 1 : 0.6} />
              <rect x={x + 8} y={y + 56} width="26" height="4" rx="2" fill={L} />
            </g>
          );
        }),
      )}
    </>
  );
}

const art: Record<Project["visual"], () => React.JSX.Element> = {
  ledger: Ledger,
  cards: Cards,
  explainer: Explainer,
  marketplace: Marketplace,
};

export function ProjectVisual({ visual, className = "" }: { visual: Project["visual"]; className?: string }) {
  const Art = art[visual];
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-60" />
      <svg viewBox="0 0 400 228" className="relative h-full w-full" aria-hidden="true" focusable="false">
        <Art />
      </svg>
    </div>
  );
}
