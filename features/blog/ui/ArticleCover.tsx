import type { CoverMotif } from "../domain/article";

/**
 * Capa ilustrada em SVG (sem imagem de banco, regra da identidade visual). Cada motivo representa a ideia do
 * artigo com a linguagem das artes do Instagram: linhas finas, um único elemento em destaque.
 * Na S2 o CMS passa a fornecer capas reais; esta ilustração continua como fallback.
 */
export function ArticleCover({ motif, className }: { motif: CoverMotif; className?: string }) {
  return (
    <svg viewBox="0 0 400 225" className={className} aria-hidden focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="225" className="fill-canvas-deep" />
      {motif === "curve" ? (
        <>
          <path d="M40 180 H360" className="stroke-line" strokeWidth="2" />
          <path
            d="M40 178 C130 172 170 70 360 52"
            fill="none"
            className="stroke-data"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="262" cy="74" r="8" className="fill-data" />
        </>
      ) : null}
      {motif === "battery" ? (
        <>
          <rect x="90" y="88" width="200" height="50" rx="25" fill="none" className="stroke-line" strokeWidth="3" />
          <rect x="96" y="94" width="74" height="38" rx="19" className="fill-line" />
          <path d="M296 104 v18" className="stroke-line" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 60 L340 166" className="stroke-ink-muted" strokeWidth="2" strokeDasharray="6 8" />
        </>
      ) : null}
      {motif === "year" ? (
        <text
          x="200"
          y="138"
          textAnchor="middle"
          className="fill-line font-display"
          fontSize="76"
          fontWeight="700"
          letterSpacing="-2"
        >
          2027
        </text>
      ) : null}
      {motif === "shield" ? (
        <>
          {Array.from({ length: 30 }, (_, i) => (
            <rect
              key={i}
              x={70 + (i % 10) * 27}
              y={62 + Math.floor(i / 10) * 36}
              width="19"
              height="26"
              rx="3"
              className={i < 11 ? "fill-data" : "fill-line"}
            />
          ))}
        </>
      ) : null}
      {motif === "trigger" ? (
        <>
          <text x="70" y="102" className="fill-ink-muted font-display" fontSize="30" fontWeight="600">
            quando…
          </text>
          <path d="M70 124 H300" className="stroke-line" strokeWidth="2" />
          <text x="150" y="168" className="fill-data font-display" fontSize="30" fontWeight="600">
            então…
          </text>
        </>
      ) : null}
    </svg>
  );
}
