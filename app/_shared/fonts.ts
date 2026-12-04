import { Cormorant_Garamond, Inter, Sora } from "next/font/google";

// Fontes self-hosted pelo next/font: baixadas no build, servidas do próprio domínio (LGPD + LCP).
// Compartilhadas pelos dois documentos HTML do site: o layout (site) e a 404 global.
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "500",
  style: "italic",
  variable: "--font-cormorant",
  display: "swap",
  preload: false, // só citações usam; não disputa banda com o LCP
});

export const fontClasses = `${sora.variable} ${inter.variable} ${cormorant.variable} antialiased`;
