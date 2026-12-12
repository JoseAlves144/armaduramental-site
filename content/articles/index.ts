import { article66Dias } from "./66-dias";
import { articleForcaDeVontade } from "./forca-de-vontade";
import { articleProtocolo30Dias } from "./protocolo-30-dias";
import { articleQuandoEntao } from "./quando-entao";
import { articleRegistrarProgresso } from "./registrar-progresso";
import { articleResolucoes } from "./resolucoes";
import { articleWoop } from "./woop";

/** Artigos da pauta de dezembro (S-23), na ordem de publicação. Já publicados na produção (migração 20261206). */
export const decemberArticles = [article66Dias, articleForcaDeVontade, articleResolucoes];

/** Rodada de conteúdo de janeiro (2026-12-12): entram na produção como RASCUNHO (migração 20261212_artigos_janeiro). */
export const januaryArticles = [articleProtocolo30Dias, articleQuandoEntao, articleRegistrarProgresso, articleWoop];

/** Todos os artigos do seed (computador e CI). */
export const seedArticles = [...decemberArticles, ...januaryArticles];
export type { SeedArticle } from "./types";
