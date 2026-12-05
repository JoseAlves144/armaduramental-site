import { payloadArticleRepository, payloadDraftReader } from "./payload/blog";
import { sampleAppRepository, sampleBookRepository, sampleVideoRepository } from "./sample/repositories";

/**
 * Raiz de composição: o único lugar que decide QUAL implementação atende cada porta.
 * Só `app/` importa daqui (regra no eslint.config.mjs).
 * S2: blog no Payload. Livros, vídeos e app seguem com dados de exemplo até a S4/S5.
 */
export const repositories = {
  articles: payloadArticleRepository,
  books: sampleBookRepository,
  videos: sampleVideoRepository,
  app: sampleAppRepository,
};

export const draftArticles = payloadDraftReader;
export { isTeamMember } from "./payload/auth";
export { findRedirect } from "./payload/redirects";
export { newsletterServices } from "./newsletter";
