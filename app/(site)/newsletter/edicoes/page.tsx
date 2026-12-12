import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EDITIONS_PATH, EditionList, NewsletterSignup } from "@/features/newsletter";
import { site } from "@/lib/site/config";
import { requireFullSite } from "@/lib/site/guards";
import { repositories } from "@/services";
import { subscribeAction } from "../../_newsletter/actions";
import { newsletterEnabled } from "../../_newsletter/deps";

const DESCRIPTION =
  "Todas as cartas de domingo da Armadura Mental: um método de hábito, foco ou estudo por semana, com a fonte.";

/** Sem cartas publicadas, a página existe mas fica fora do Google (e nenhum link aponta para ela). */
export async function generateMetadata(): Promise<Metadata> {
  const editions = await repositories.editions.listEditions();
  return {
    title: "Cartas anteriores",
    description: DESCRIPTION,
    alternates: { canonical: EDITIONS_PATH },
    ...(editions.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Arquivo público da carta de domingo (S-45). */
export default async function EditionsPage() {
  requireFullSite();
  const editions = await repositories.editions.listEditions();
  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <div className="container-reading py-12 md:py-16">
        <Breadcrumb
          siteUrl={site.url}
          items={[
            { label: "Início", href: "/" },
            { label: "Newsletter", href: "/newsletter" },
            { label: "Cartas anteriores" },
          ]}
        />
        <p className="mt-8 text-sm font-semibold tracking-[0.08em] text-accent uppercase">Newsletter</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] leading-tight font-bold">Cartas anteriores.</h1>
        <p className="mt-5 text-lg text-ink-muted">{DESCRIPTION}</p>
        <div className="mt-10">
          {editions.length > 0 ? (
            <EditionList editions={editions} />
          ) : (
            <p className="text-ink-muted">As cartas enviadas aparecem aqui em breve.</p>
          )}
        </div>
        <div className="mt-14">
          <NewsletterSignup
            titleId="newsletter-titulo"
            heading="Receba as próximas no seu e-mail"
            action={subscribeAction}
            enabled={newsletterEnabled}
            source="newsletter"
          />
        </div>
      </div>
    </main>
  );
}
