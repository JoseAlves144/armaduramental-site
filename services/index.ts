import { site } from "@/lib/site/config";
import type { VideoRepository } from "@/features/videos/domain/video";
import { payloadArticleRepository, payloadDraftReader } from "./payload/blog";
import { payloadBookRepository, payloadDraftBookReader } from "./payload/books";
import { sampleAppRepository, sampleVideoRepository } from "./sample/repositories";

/** O canal ainda não tem vídeos: no site público a seção some; nas prévias, os exemplos mostram o desenho. */
const noVideos: VideoRepository = { listRecent: async () => [] };

/**
 * Raiz de composição: o único lugar que decide QUAL implementação atende cada porta.
 * Só `app/` importa daqui (regra no eslint.config.mjs).
 * S2: blog no Payload. S4: livros no Payload. Vídeos (até o canal ter vídeos) e app seguem com exemplos.
 */
export const repositories = {
  articles: payloadArticleRepository,
  books: payloadBookRepository,
  videos: site.indexable ? noVideos : sampleVideoRepository,
  app: sampleAppRepository,
};

export const draftArticles = payloadDraftReader;
export const draftBooks = payloadDraftBookReader;
export { isTeamMember } from "./payload/auth";
export { findRedirect } from "./payload/redirects";
export { newsletterServices } from "./newsletter";
