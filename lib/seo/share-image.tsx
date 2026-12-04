import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Arte de compartilhamento (Open Graph 1200×630) no padrão das artes do Instagram: fundo Night, título Sora,
 * uma palavra dourada, brasão e barra de progresso. Usada pela Home agora e pelos artigos na S2.
 * Cores fixas da paleta (não semânticas): a imagem é sempre escura, como o feed.
 */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const PALETTE = {
  night: "#0B0E17",
  steel: "#283050",
  mist: "#8A93B0",
  ivory: "#F2F4FA",
  gold: "#E8B95A",
  aether: "#3DD9C1",
};

/** Fontes estáticas (WOFF) do @fontsource: o gerador de imagens não aceita WOFF2 nem fontes variáveis. */
export async function loadShareImageFonts() {
  const file = (name: string) => readFile(join(process.cwd(), "node_modules/@fontsource", name));
  const [sora700, inter500] = await Promise.all([
    file("sora/files/sora-latin-700-normal.woff"),
    file("inter/files/inter-latin-500-normal.woff"),
  ]);
  return [
    { name: "Sora", data: sora700, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: inter500, weight: 500 as const, style: "normal" as const },
  ];
}

export function ShareImage({ title, highlight, kicker }: { title: string; highlight?: string; kicker: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: PALETTE.night,
        color: PALETTE.ivory,
        padding: "72px 80px",
        fontFamily: "Inter",
        position: "relative",
      }}
    >
      <svg
        viewBox="0 0 100 118"
        width="420"
        height="496"
        style={{ position: "absolute", right: -40, top: 67, opacity: 0.08 }}
      >
        <path
          d="M50 4 L92 18 V58 C92 86 72 104 50 114 C28 104 8 86 8 58 V18 Z"
          fill="none"
          stroke={PALETTE.gold}
          strokeWidth="3.5"
        />
        <path
          d="M50 26 C63 26 71 36 71 51 V74 C71 81 67 86 61 89 L58 78 C57 75 55 74 53 74 V60 C57 58 62 58 66 59 L66 53 C60 51 55 51 50 52 C45 51 40 51 34 53 L34 59 C38 58 43 58 47 60 V74 C45 74 43 75 42 78 L39 89 C33 86 29 81 29 74 V51 C29 36 37 26 50 26 Z"
          fill={PALETTE.gold}
        />
      </svg>

      <div style={{ display: "flex", fontSize: 26, color: PALETTE.mist, letterSpacing: 3, textTransform: "uppercase" }}>
        {kicker}
      </div>

      {/* Uma palavra por elemento: o gerador quebra linha entre elementos sem herdar recuos. */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: 20,
          fontFamily: "Sora",
          fontSize: 76,
          lineHeight: 1.08,
          maxWidth: 860,
        }}
      >
        {title.split(" ").map((word, index) => (
          <span key={index}>{word}</span>
        ))}
        {highlight ? <span style={{ color: PALETTE.gold }}>{highlight}</span> : null}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", width: 420, height: 5, background: PALETTE.steel, borderRadius: 5 }}>
          <div style={{ width: "37%", height: 5, background: PALETTE.aether, borderRadius: 5 }} />
        </div>
        <div style={{ display: "flex", fontSize: 26, color: PALETTE.mist }}>
          armaduramental.com.br · @armaduramental
        </div>
      </div>
    </div>
  );
}
