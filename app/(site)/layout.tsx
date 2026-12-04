import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site/config";
import { SiteDocument } from "../_shared/SiteDocument";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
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

/** Layout raiz do site público. O painel do CMS tem o próprio layout raiz em app/(payload). */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument>{children}</SiteDocument>;
}
