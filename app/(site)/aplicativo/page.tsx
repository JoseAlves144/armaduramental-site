import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { AppFeatureGrid, AppHeroScreen, AppRoadmap, AppScreens } from "@/features/app-showcase";
import { WaitlistSignup } from "@/features/newsletter";
import { findReference } from "@/lib/references/verified";
import { faqJsonLd, mobileAppJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/lib/site/config";
import { requireFullSite } from "@/lib/site/guards";
import { repositories } from "@/services";
import { subscribeAction } from "../_newsletter/actions";
import { newsletterEnabled } from "../_newsletter/deps";

export const metadata: Metadata = {
  title: "Aplicativo",
  description:
    "Armadura Mental para Android: cada hábito vira uma missão e cada missão fortalece um atributo. Sem conta, sem internet, com seus dados criptografados no celular.",
  alternates: { canonical: "/aplicativo" },
};

/** A ciência por trás, só com referências da lista verificada (lib/references) e nos limites de cada uma. */
const SCIENCE = [
  {
    id: "E4",
    title: "Ver o progresso ajuda a chegar lá",
    text: "Uma meta-análise mostrou que monitorar o progresso aumenta as chances de atingir a meta. Por isso o app mostra cada dia cumprido: XP, atributos, gráficos e o Calendário de Aventuras.",
  },
  {
    id: "E5",
    title: "Gamificação ajuda, mas não faz mágica",
    text: "Revisões de estudos mostram efeito positivo, mas não mágico, e que depende do contexto e de quem usa. Os níveis e a armadura são um empurrão: o trabalho continua sendo seu.",
  },
  {
    id: "E1",
    title: "Um dia perdido não desfaz o hábito",
    text: "No estudo que chegou aos 66 dias (mediana), perder um dia isolado não comprometeu a formação do hábito. Por isso, no app, falhar zera só a sequência, nunca o XP nem o nível.",
  },
] as const;

/**
 * Página do app (S-36/S-37), conforme o wireframe (doc 03): topo, recursos, ciência, telas, roadmap, FAQ e lista.
 * Recursos, telas, FAQ e link da Play Store vêm do painel ("Recursos do app" e "Página do app").
 */
export default async function AppPage() {
  requireFullSite();
  const [features, page] = await Promise.all([repositories.app.listFeatures(), repositories.app.page()]);
  const launched = features.filter((feature) => feature.status === "launched");
  const [heroScreen] = page.screens;
  const faq = faqJsonLd(page.faq);

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <div className="container-page pt-12 md:pt-16">
        <Breadcrumb siteUrl={site.url} items={[{ label: "Início", href: "/" }, { label: "Aplicativo" }]} />
      </div>

      <section
        aria-labelledby="app-titulo"
        className="container-page grid items-center gap-12 py-12 md:grid-cols-[1.2fr_1fr] md:py-16"
      >
        <div>
          <Badge>Android · beta</Badge>
          <h1 id="app-titulo" className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] leading-tight font-bold">
            Sua disciplina, <span className="text-accent">visível.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-lg text-ink-muted">
            O que o conteúdo ensina, o app transforma em prática diária: cada hábito vira uma missão, cada missão
            cumprida fortalece um atributo, e a sua armadura evolui junto. Sem conta, sem internet e com tudo
            criptografado no seu celular.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#lista" size="lg">
              Entrar na lista
            </Button>
            {page.playStoreUrl ? (
              <Button href={page.playStoreUrl} variant="secondary" size="lg">
                Baixar no Google Play
              </Button>
            ) : (
              <Button variant="secondary" size="lg" disabled>
                Google Play · em breve
              </Button>
            )}
          </div>
        </div>
        {heroScreen ? <AppHeroScreen screen={heroScreen} /> : null}
      </section>

      {launched.length > 0 ? (
        <Section labelledBy="recursos-titulo" tone="deep">
          <SectionHeader
            id="recursos-titulo"
            title="O que o app já faz"
            description="Tudo isto está no beta, hoje. O que ainda vem está no roadmap, mais abaixo."
          />
          <AppFeatureGrid features={launched} />
        </Section>
      ) : null}

      <Section labelledBy="ciencia-titulo">
        <SectionHeader
          id="ciencia-titulo"
          title="A ciência por trás"
          description="Cada mecânica do app nasce de um estudo, e respeita o limite do que ele mostrou."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {SCIENCE.map((item) => {
            const reference = findReference(item.id);
            return (
              <li key={item.id} className="rounded-lg border border-line p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-ink-muted">{item.text}</p>
                {reference ? (
                  <p className="mt-4 text-sm text-ink-muted">
                    Fonte:{" "}
                    {reference.url ? (
                      <a
                        href={reference.url}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="underline underline-offset-2 hover:text-ink"
                      >
                        {reference.authors} ({reference.year})
                      </a>
                    ) : (
                      `${reference.authors} (${reference.year})`
                    )}
                    .
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Section>

      {page.screens.length > 0 ? (
        <Section labelledBy="telas-titulo" tone="deep">
          <SectionHeader
            id="telas-titulo"
            title="Telas do app"
            description="Capturas reais do beta, com dados de exemplo. Role para o lado para ver todas."
          />
          <AppScreens screens={page.screens} labelledBy="telas-titulo" />
        </Section>
      ) : null}

      {features.length > 0 ? (
        <Section labelledBy="roadmap-titulo">
          <SectionHeader
            id="roadmap-titulo"
            title="Roadmap"
            description="O que já foi lançado, o que está em construção e o que vem depois. Planos podem mudar com o que a comunidade pedir."
          />
          <AppRoadmap features={features} />
        </Section>
      ) : null}

      {page.faq.length > 0 ? (
        <Section labelledBy="faq-titulo" tone="deep">
          <SectionHeader id="faq-titulo" title="Perguntas frequentes" />
          <Accordion items={page.faq} className="max-w-3xl" />
          <p className="mt-6 text-sm text-ink-muted">
            Como o app trata seus dados, em detalhe:{" "}
            <AppLink href="/aplicativo/privacidade" className="underline underline-offset-2 hover:text-ink">
              Política de Privacidade do app
            </AppLink>
            .
          </p>
        </Section>
      ) : null}

      <Section id="lista" labelledBy="lista-titulo" className="scroll-mt-20">
        <WaitlistSignup titleId="lista-titulo" action={subscribeAction} enabled={newsletterEnabled} />
      </Section>

      {faq ? <JsonLd data={faq} /> : null}
      {page.playStoreUrl ? (
        <JsonLd data={mobileAppJsonLd(site, { url: `${site.url}/aplicativo`, installUrl: page.playStoreUrl })} />
      ) : null}
    </main>
  );
}
