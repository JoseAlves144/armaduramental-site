import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCopyrightYear } from "@/lib/site/build-info";
import { site } from "@/lib/site/config";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { footerColumns, primaryAction, primaryNav } from "@/lib/site/navigation";
import { AudienceAnalytics } from "./AudienceAnalytics";
import { fontClasses } from "./fonts";
import "../globals.css";

/**
 * Documento HTML do site público (o painel /admin tem o seu, do Payload). Usado pelo layout (site) e pela
 * 404 global. Antes do lançamento, na produção, as páginas aparecem sem cabeçalho e rodapé.
 */
export async function SiteDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontClasses}>
      <body className="flex flex-col bg-canvas text-ink">
        {site.showFullSite ? (
          <>
            <SkipLink />
            <SiteHeader siteName={site.name} nav={primaryNav} action={primaryAction} />
            {children}
            <SiteFooter siteName={site.name} columns={footerColumns(site.social)} year={await getCopyrightYear()} />
          </>
        ) : (
          children
        )}
        <JsonLd data={[organizationJsonLd(site), websiteJsonLd(site)]} />
        {process.env.VERCEL_ENV ? <AudienceAnalytics /> : null}
      </body>
    </html>
  );
}
