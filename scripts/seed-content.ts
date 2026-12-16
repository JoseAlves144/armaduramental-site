/**
 * Conteúdo inicial do CMS (S-23): categorias, tags, autor provisório e os artigos da pauta. Livros (S4): seedBookContent.
 * Usado por `npm run seed` (computador/CI) e pela migração 20261206_conteudo_inicial (produção, roda uma vez
 * no deploy, sem ninguém precisar manusear a URL do banco).
 *
 * Idempotente: atualiza pelo slug, então pode rodar de novo sem duplicar. O autor só é criado, nunca
 * sobrescrito, para não desfazer a troca do nome real feita no painel.
 */
import type { Payload, PayloadRequest } from "payload";
import { seedAppFaq, seedAppFeatures } from "@/content/app";
import { seedArticles, type SeedArticle } from "@/content/articles";
import { seedBooks } from "@/content/books";
import { exampleEdition } from "@/content/editions";
import { type Letter, letterEdition } from "@/content/letters";
import { seedCategories, seedTags } from "@/content/taxonomy";

interface SeedOptions {
  publish: boolean;
  /** Dentro de uma migração: mesma transação do banco. */
  req?: Partial<PayloadRequest>;
  log?: (message: string) => void;
}

export async function seedContent(payload: Payload, { publish, req, log = console.log }: SeedOptions) {
  async function upsert<T extends Record<string, unknown>>(
    collection: "categories" | "tags" | "authors",
    data: T & { slug: string },
    { overwrite = true } = {},
  ) {
    const found = await payload.find({ collection, where: { slug: { equals: data.slug } }, limit: 1, req });
    const existing = found.docs[0];
    if (existing && !overwrite) return existing;
    return existing
      ? payload.update({ collection, id: existing.id, data: data as never, req })
      : payload.create({ collection, data: data as never, req });
  }

  const categories = new Map<string, number>();
  for (const [order, category] of seedCategories.entries()) {
    const doc = await upsert("categories", { ...category, order });
    categories.set(category.slug, doc.id as number);
  }

  const tags = new Map<string, number>();
  for (const tag of seedTags) tags.set(tag.slug, (await upsert("tags", tag)).id as number);

  // Autor provisório: troque pelo seu nome real no painel (decisão D7). O slug fica.
  const author = await upsert(
    "authors",
    { slug: "armadura-mental", name: "Armadura Mental", role: "Autor provisório — trocar pelo nome real no painel" },
    { overwrite: false },
  );

  for (const article of seedArticles) {
    const data = {
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      body: article.body,
      faq: article.faq,
      references: article.references,
      seo: { ...article.seo, noindex: false },
      category: categories.get(article.category),
      tags: article.tags.map((slug) => tags.get(slug)).filter((id): id is number => id !== undefined),
      author: author.id,
      publishedAt: article.publishedAt,
      coverMotif: article.coverMotif,
      _status: publish ? ("published" as const) : ("draft" as const),
    };
    const found = await payload.find({
      collection: "articles",
      where: { slug: { equals: article.slug } },
      limit: 1,
      draft: true,
      req,
    });
    const existing = found.docs[0];
    if (existing) {
      await payload.update({ collection: "articles", id: existing.id, data: data as never, draft: !publish, req });
    } else {
      await payload.create({ collection: "articles", data: data as never, draft: !publish, req });
    }
    log(`${publish ? "Publicado" : "Rascunho"}: ${article.title}`);
  }

  log(`Pronto: ${seedCategories.length} categorias, ${seedTags.length} tags, ${seedArticles.length} artigos.`);
}

/**
 * Artigos novos (rodadas de conteúdo) na produção: só cria os que faltam, como RASCUNHO, para o autor revisar e
 * publicar. Nunca toca artigos que já existem (podem ter sido editados no painel) nem categorias. Tags que faltam
 * são criadas. Usa o autor existente.
 */
export async function seedNewArticles(
  payload: Payload,
  articles: SeedArticle[],
  { req, log = console.log }: Omit<SeedOptions, "publish">,
) {
  const author = (await payload.find({ collection: "authors", limit: 1, sort: "createdAt", req })).docs[0];
  for (const article of articles) {
    const existing = await payload.find({
      collection: "articles",
      where: { slug: { equals: article.slug } },
      limit: 1,
      draft: true,
      req,
    });
    if (existing.docs[0]) {
      log(`Artigo já existe (mantido): ${article.title}`);
      continue;
    }
    const category = (
      await payload.find({ collection: "categories", where: { slug: { equals: article.category } }, limit: 1, req })
    ).docs[0];
    const tagIds: number[] = [];
    for (const slug of article.tags) {
      const found = (await payload.find({ collection: "tags", where: { slug: { equals: slug } }, limit: 1, req }))
        .docs[0];
      const seed = seedTags.find((tag) => tag.slug === slug);
      const tag = found ?? (seed ? await payload.create({ collection: "tags", data: seed, req }) : undefined);
      if (tag) tagIds.push(tag.id as number);
    }
    await payload.create({
      collection: "articles",
      draft: true,
      req,
      data: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        body: article.body,
        faq: article.faq,
        references: article.references,
        seo: { ...article.seo, noindex: false },
        category: category?.id,
        tags: tagIds,
        author: author?.id,
        publishedAt: article.publishedAt,
        coverMotif: article.coverMotif,
        _status: "draft",
      } as never,
    });
    log(`Artigo em rascunho: ${article.title}`);
  }
}

/**
 * Livros iniciais (S4). Separado de seedContent porque a migração antiga (20261206) roda antes de a tabela de
 * livros existir. Como RASCUNHO (produção, migração 20261207_livros_iniciais): só cria o que falta; depois de
 * criado, o livro é do autor e nunca é sobrescrito. PUBLICADO (seed:publicado, computador e CI): grava por cima,
 * para o site de teste sempre ter a estante. A nota pessoal nunca é preenchida aqui.
 */
export async function seedBookContent(payload: Payload, { publish, req, log = console.log }: SeedOptions) {
  for (const book of seedBooks) {
    const found = await payload.find({
      collection: "books",
      where: { slug: { equals: book.slug } },
      limit: 1,
      draft: true,
      req,
    });
    const existing = found.docs[0];
    if (existing && !publish) {
      log(`Livro já existe (mantido): ${book.title}`);
      continue;
    }
    const data = {
      ...book,
      keyLessons: book.keyLessons.map((text) => ({ text })),
      featured: true,
      _status: publish ? ("published" as const) : ("draft" as const),
    };
    if (existing) await payload.update({ collection: "books", id: existing.id, data, req });
    else await payload.create({ collection: "books", data, draft: !publish, req });
    log(`${publish ? "Livro publicado" : "Livro em rascunho"}: ${book.title}`);
  }
}

/**
 * Página do app (S5): recursos (rascunho na produção; publicados no computador/CI) e perguntas frequentes.
 * Como nos livros: na produção só cria o que não existe e só preenche o FAQ vazio, nunca desfaz o painel.
 */
export async function seedAppContent(payload: Payload, { publish, req, log = console.log }: SeedOptions) {
  for (const feature of seedAppFeatures) {
    const found = await payload.find({
      collection: "app-features",
      where: { slug: { equals: feature.slug } },
      limit: 1,
      draft: true,
      req,
    });
    const existing = found.docs[0];
    if (existing && !publish) {
      log(`Recurso do app já existe (mantido): ${feature.name}`);
      continue;
    }
    const data = { ...feature, _status: publish ? ("published" as const) : ("draft" as const) };
    if (existing) await payload.update({ collection: "app-features", id: existing.id, data, req });
    else await payload.create({ collection: "app-features", data, draft: !publish, req });
    log(`${publish ? "Recurso publicado" : "Recurso em rascunho"}: ${feature.name}`);
  }

  const page = await payload.findGlobal({ slug: "app-page", req });
  if (publish || !page.faq?.length) {
    await payload.updateGlobal({ slug: "app-page", data: { faq: seedAppFaq }, req });
    log(`Perguntas frequentes do app gravadas (${seedAppFaq.length}).`);
  }
}

/** Carta de exemplo do arquivo (S6), publicada. Só para banco local/CI: quem chama decide (scripts/seed.ts). */
export async function seedExampleEdition(payload: Payload, { req, log = console.log }: Omit<SeedOptions, "publish">) {
  const found = await payload.find({
    collection: "newsletter-editions",
    where: { slug: { equals: exampleEdition.slug } },
    limit: 1,
    draft: true,
    req,
  });
  const data = { ...exampleEdition, _status: "published" as const };
  if (found.docs[0]) await payload.update({ collection: "newsletter-editions", id: found.docs[0].id, data, req });
  else await payload.create({ collection: "newsletter-editions", data, req });
  log(`Carta de exemplo publicada: ${exampleEdition.title}`);
}

/**
 * Cartas de domingo (content/letters.ts) no arquivo do site, como RASCUNHO: o autor publica cada edição depois
 * do envio pela Brevo. Só cria: edição com o mesmo número ou slug já existente nunca é alterada (no computador
 * e no CI, a carta de exemplo ocupa o nº 1).
 */
export async function seedLetterEditions(
  payload: Payload,
  items: Letter[],
  { req, log = console.log }: Omit<SeedOptions, "publish">,
) {
  for (const letter of items) {
    const existing = await payload.find({
      collection: "newsletter-editions",
      where: { or: [{ number: { equals: letter.number } }, { slug: { equals: letter.slug } }] },
      limit: 1,
      draft: true,
      req,
    });
    if (existing.docs[0]) {
      log(`Carta nº ${letter.number} já existe, mantida como está.`);
      continue;
    }
    await payload.create({
      collection: "newsletter-editions",
      draft: true,
      data: { ...letterEdition(letter), _status: "draft" } as never,
      req,
    });
    log(`Carta em rascunho: nº ${letter.number} · ${letter.title}`);
  }
}
