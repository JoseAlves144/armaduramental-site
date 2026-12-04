import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { getCopyrightYear } from "@/lib/site/build-info";
import { site } from "@/lib/site/config";
import { footerColumns, primaryAction, primaryNav } from "@/lib/site/navigation";

/** Moldura das páginas públicas. Antes do lançamento, na produção, as páginas se mostram sem moldura. */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  if (!site.showFullSite) return children;

  return (
    <>
      <SkipLink />
      <SiteHeader siteName={site.name} nav={primaryNav} action={primaryAction} />
      {children}
      <SiteFooter siteName={site.name} columns={footerColumns(site.social)} year={await getCopyrightYear()} />
    </>
  );
}
