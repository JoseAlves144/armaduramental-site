import {
  sampleAppRepository,
  sampleArticleRepository,
  sampleBookRepository,
  sampleVideoRepository,
} from "./sample/repositories";

/**
 * Raiz de composição: o único lugar que decide QUAL implementação atende cada porta.
 * Só `app/` importa daqui (regra no eslint.config.mjs). Na S2: `articles` passa a ser o adaptador do Payload.
 */
export const repositories = {
  articles: sampleArticleRepository,
  books: sampleBookRepository,
  videos: sampleVideoRepository,
  app: sampleAppRepository,
};
