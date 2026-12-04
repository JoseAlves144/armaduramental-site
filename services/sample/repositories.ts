import type { AppRepository } from "@/features/app-showcase/domain/app-feature";
import type { BookRepository } from "@/features/books/domain/book";
import type { VideoRepository } from "@/features/videos/domain/video";
import { sampleAppFeatures, sampleBooks, sampleVideos } from "@/content/sample/data";

/**
 * Adaptadores de exemplo (S1): implementam as portas dos domínios com dados em memória.
 * O blog passou para o Payload na S2 (services/payload). Livros, vídeos e app migram na S4/S5.
 */
export const sampleBookRepository: BookRepository = {
  async listFeatured(limit) {
    return sampleBooks.slice(0, limit);
  },
};

export const sampleVideoRepository: VideoRepository = {
  async listRecent(limit) {
    return sampleVideos.slice(0, limit);
  },
};

export const sampleAppRepository: AppRepository = {
  async listFeatures() {
    return sampleAppFeatures;
  },
  async availability() {
    return {}; // ainda não publicado na Play Store
  },
};
