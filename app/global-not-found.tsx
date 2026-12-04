import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { site } from "@/lib/site/config";
import { SiteDocument } from "./_shared/SiteDocument";

export const metadata: Metadata = {
  title: `Página não encontrada — ${site.name}`,
  robots: { index: false, follow: false },
};

/**
 * 404 para qualquer endereço sem rota. É "global" porque o site e o painel do CMS têm layouts raiz
 * diferentes; por isso monta o próprio documento HTML.
 */
export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <NotFoundContent action={{ label: "Voltar para o início", href: "/" }} />
    </SiteDocument>
  );
}
