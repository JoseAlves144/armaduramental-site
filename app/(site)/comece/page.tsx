import type { Metadata } from "next";
import { Crest } from "@/components/brand/Crest";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ArticleCard, getLatestArticles } from "@/features/blog";
import { NewsletterSignup } from "@/features/newsletter";
import { requireFullSite } from "@/lib/site/guards";
import { site } from "@/lib/site/config";
import { canLink } from "@/lib/site/links";
import { repositories } from "@/services";
import { subscribeAction } from "../_newsletter/actions";
import { newsletterEnabled } from "../_newsletter/deps";

export const metadata: Metadata = {
  title: "Comece aqui",
  description:
    "O Protocolo de 30 dias gratuito, o artigo da semana e os textos para começar. A disciplina se forja um dia de cada vez.",
  alternates: { canonical: "/comece" },
};

/**
 * Artigos fundamentais (escolha editorial, doc 02 §3): a base do método, na ordem de leitura recomendada.
 * Trocar aqui quando houver textos melhores para quem chega pelo Instagram.
 */
const FUNDAMENTALS = [
  "quanto-tempo-leva-para-formar-um-habito",
  "por-que-as-resolucoes-de-ano-novo-falham",
  "forca-de-vontade-acaba",
];

/**
 * /comece (S-27): destino do link da bio, no lugar do Linktree + Google Forms. Ordem = funil da marca: Protocolo
 * (captura do e-mail aqui mesmo), artigo da semana, começar por aqui, redes. A lista de espera do app só entra
 * quando houver beta (regra de 04_App/PONTE-CONTEUDO-APP.md).
 *
 * Medição: as visitas desta página são os cliques da bio (Vercel Web Analytics, sem cookies) e cada inscrição
 * grava a origem "comece" no banco.
 */
export default async function StartPage() {
  requireFullSite();
  const articles = await getLatestArticles(repositories.articles, 12);
  const [weekly] = articles;
  const fundamentals = FUNDAMENTALS.map((slug) => articles.find((a) => a.slug === slug)).filter(
    (article): article is NonNullable<typeof article> => Boolean(article) && article?.slug !== weekly?.slug,
  );

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <section aria-labelledby="comece-titulo" className="pt-[clamp(48px,8vw,96px)] pb-10">
        <div className="container-page max-w-3xl">
          <Crest className="h-12 w-10 text-accent" />
          <h1 id="comece-titulo" className="mt-6 text-[clamp(2.25rem,6vw,3.5rem)] leading-tight font-bold">
            Comece aqui.
          </h1>
          <p className="mt-4 max-w-[46ch] text-lg text-ink-muted">
            {site.tagline} Um sistema de 30 dias para provar isso na prática, de graça.
          </p>
        </div>
      </section>

      <div className="container-page max-w-3xl pb-16">
        <NewsletterSignup
          titleId="protocolo-titulo"
          heading="Protocolo de 30 dias, grátis no seu e-mail."
          action={subscribeAction}
          enabled={newsletterEnabled}
          source="comece"
        />
      </div>

      {weekly ? (
        <Section labelledBy="semana-titulo">
          <SectionHeader id="semana-titulo" title="Artigo da semana" />
          <div className="max-w-3xl">
            <ArticleCard article={weekly} featured />
          </div>
        </Section>
      ) : null}

      {fundamentals.length > 0 ? (
        <Section labelledBy="fundamentos-titulo">
          <SectionHeader
            id="fundamentos-titulo"
            title="Comece por aqui"
            description="Os textos que explicam a base do método. Leia nesta ordem."
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {fundamentals.map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {canLink("/ferramentas/66-dias") ? (
        <Section labelledBy="ferramenta-titulo" tone="deep">
          <SectionHeader
            id="ferramenta-titulo"
            title="Quando o seu hábito fica automático?"
            description="Calcule o seu dia 66 e leve um calendário para marcar cada dia cumprido. Grátis, sem cadastro."
            action={
              <Button href="/ferramentas/66-dias" variant="secondary" size="lg">
                Calcular meu dia 66
              </Button>
            }
          />
        </Section>
      ) : null}

      {canLink("/aplicativo") ? (
        <Section labelledBy="app-titulo">
          <SectionHeader
            id="app-titulo"
            title="O app Armadura Mental"
            description="Cada hábito vira uma missão e cada missão fortalece um atributo. O beta para Android já existe: entre na lista para receber o convite."
            action={
              <Button href="/aplicativo#lista" variant="secondary" size="lg">
                Entrar na lista do app
              </Button>
            }
          />
        </Section>
      ) : null}

      <Section labelledBy="mais-titulo" tone="deep">
        <SectionHeader id="mais-titulo" title="Acompanhe" />
        <div className="flex flex-wrap gap-3">
          <Button href={site.social.instagram} variant="secondary" size="lg">
            Instagram @armaduramental
          </Button>
          {site.social.youtube ? (
            <Button href={site.social.youtube} variant="secondary" size="lg">
              YouTube
            </Button>
          ) : null}
          <Button href="/blog" variant="secondary" size="lg">
            Todos os artigos
          </Button>
          <Button href="/sobre" variant="ghost" size="lg">
            Quem está por trás →
          </Button>
        </div>
      </Section>
    </main>
  );
}
