import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Sora } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";
import "./globals.css";

// Fontes self-hosted pelo next/font: baixadas no build, servidas do próprio domínio (LGPD + LCP).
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0E17" },
    { media: "(prefers-color-scheme: light)", color: "#F2F4FA" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${inter.variable} ${cormorant.variable} antialiased`}>
      <body className="flex flex-col bg-canvas text-ink">
        {children}
        <JsonLd data={[organizationJsonLd(site), websiteJsonLd(site)]} />
      </body>
    </html>
  );
}
