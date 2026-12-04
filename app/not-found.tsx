import type { Metadata } from "next";
import { Crest } from "@/components/brand/Crest";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { Button } from "@/components/ui/Button";
import { getCopyrightYear } from "@/lib/site/build-info";
import { site } from "@/lib/site/config";
import { footerColumns, primaryAction, primaryNav } from "@/lib/site/navigation";

export const metadata: Metadata = { title: "Página não encontrada" };

/**
 * 404 da marca. Fica na raiz de app/ (fora do grupo (site)), então monta a própria moldura.
 * Durante as prévias, também é onde caem os links de páginas que ainda serão construídas.
 */
export default async function NotFound() {
  const content = (
    <main id="conteudo" className="container-page flex flex-1 flex-col items-start justify-center py-24">
      <Crest className="h-14 w-12 text-accent" />
      <p className="mt-8 text-sm font-semibold tracking-[0.08em] text-ink-muted uppercase">Erro 404</p>
      <h1 className="mt-3 max-w-[18ch] text-[clamp(2rem,5vw,3.25rem)] font-bold">
        Esta página não existe. Mas o hábito de hoje continua existindo.
      </h1>
      <p className="mt-5 max-w-[52ch] text-ink-muted">
        O endereço pode ter mudado, ou esta parte do site ainda está sendo forjada.
      </p>
      <div className="mt-8">
        <Button href="/">Voltar para o início</Button>
      </div>
    </main>
  );

  if (!site.showFullSite) return content;

  return (
    <>
      <SkipLink />
      <SiteHeader siteName={site.name} nav={primaryNav} action={primaryAction} />
      {content}
      <SiteFooter siteName={site.name} columns={footerColumns(site.social)} year={await getCopyrightYear()} />
    </>
  );
}
