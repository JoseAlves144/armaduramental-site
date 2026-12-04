import { articleHref } from "@/features/blog";
import { buildRss } from "@/lib/seo/rss";
import { site } from "@/lib/site/config";
import { repositories } from "@/services";

/** /rss.xml — os 20 artigos mais recentes. Estático; refeito quando o blog muda (etiqueta "articles"). */
export async function GET() {
  const articles = site.showFullSite ? (await repositories.articles.listArticles()).slice(0, 20) : [];
  const xml = buildRss({
    title: `${site.name} — Blog`,
    siteUrl: site.url,
    description: site.description,
    items: articles.map((article) => ({
      title: article.title,
      url: new URL(articleHref(article), site.url).toString(),
      description: article.excerpt,
      publishedAt: article.publishedAt,
      category: article.category.name,
    })),
  });
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
