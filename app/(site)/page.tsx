import { AppShowcase, getHomeAppHighlights } from "@/features/app-showcase";
import { ArticleCard, CategoryChips, getHomeCategories, getLatestArticles } from "@/features/blog";
import { BookShelf, getFeaturedBooks } from "@/features/books";
import { NewsletterSignup } from "@/features/newsletter";
import { getRecentVideos, VideoCard } from "@/features/videos";
import { UnderConstruction } from "@/components/layout/UnderConstruction";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { site } from "@/lib/site/config";
import { canLink } from "@/lib/site/links";
import { repositories } from "@/services";
import { Community, FinalCta, Hero, Mission } from "./_home/sections";
import { subscribeAction } from "./_newsletter/actions";
import { newsletterEnabled } from "./_newsletter/deps";

/**
 * Home (wireframe, doc 03). A página só compõe: busca dados pelos casos de uso de cada feature, com os
 * repositórios escolhidos em `services/`, e entrega a componentes. Seções sem conteúdo real não aparecem
 * (ex.: Depoimentos, até existir o primeiro depoimento verdadeiro).
 */
export default async function HomePage() {
  if (!site.showFullSite) return <UnderConstruction siteName={site.name} instagram={site.social.instagram} />;

  const [articles, categories, books, videos, appFeatures, appAvailability] = await Promise.all([
    getLatestArticles(repositories.articles, 3),
    getHomeCategories(repositories.articles),
    getFeaturedBooks(repositories.books, 6),
    getRecentVideos(repositories.videos, 3),
    getHomeAppHighlights(repositories.app, 3),
    repositories.app.availability(),
  ]);
  const [featured, ...others] = articles;

  return (
    <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
      <Hero />
      <Mission />

      {featured ? (
        <Section labelledBy="artigos-titulo">
          <SectionHeader
            id="artigos-titulo"
            title="Últimos artigos"
            action={
              <Button href="/blog" variant="secondary">
                Ver todos
              </Button>
            }
          />
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <ArticleCard article={featured} featured />
            <div className="grid gap-6">
              {others.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      {categories.length > 0 ? (
        <Section labelledBy="categorias-titulo">
          <SectionHeader
            id="categorias-titulo"
            title="Categorias"
            description="Cada tema fortalece um atributo, como no app."
          />
          <CategoryChips categories={categories} />
        </Section>
      ) : null}

      {books.length > 0 ? (
        <Section labelledBy="livros-titulo">
          <SectionHeader
            id="livros-titulo"
            title="Biblioteca"
            description="Livros que sustentam o método, com o que cada um ensina e onde ele exagera."
            action={
              canLink("/biblioteca") ? (
                <Button href="/biblioteca" variant="secondary">
                  Ver todos
                </Button>
              ) : undefined
            }
          />
          <BookShelf books={books} />
        </Section>
      ) : null}

      {videos.length > 0 ? (
        <Section labelledBy="videos-titulo">
          <SectionHeader
            id="videos-titulo"
            title="Vídeos"
            description="Cada artigo vira uma aula em vídeo. Os primeiros episódios estão em produção."
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {videos.map((video) => (
              <li key={video.slug}>
                <VideoCard video={video} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {canLink("/ferramentas/66-dias") ? (
        <Section labelledBy="ferramenta-titulo">
          <SectionHeader
            id="ferramenta-titulo"
            title="Calculadora de 66 dias"
            description="Escolha um hábito e o dia 1: veja quando ele tende a ficar automático e leve um calendário para marcar."
            action={
              <Button href="/ferramentas/66-dias" variant="secondary">
                Calcular meu dia 66
              </Button>
            }
          />
        </Section>
      ) : null}

      <Section labelledBy="app-titulo" tone="deep">
        <AppShowcase titleId="app-titulo" features={appFeatures} availability={appAvailability} />
      </Section>

      <Section labelledBy="newsletter-titulo">
        <NewsletterSignup
          titleId="newsletter-titulo"
          action={subscribeAction}
          enabled={newsletterEnabled}
          source="home"
        />
      </Section>

      <Community />
      <FinalCta />
    </main>
  );
}
