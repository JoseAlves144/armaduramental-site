import type { AppRepository } from "@/features/app-showcase/domain/app-feature";
import type { ArticleRepository } from "@/features/blog/domain/repository";
import type { BookRepository } from "@/features/books/domain/book";
import type { VideoRepository } from "@/features/videos/domain/video";
import { sampleAppFeatures, sampleArticles, sampleBooks, sampleCategories, sampleVideos } from "@/content/sample/data";

/**
 * Adaptadores de exemplo (S1): implementam as portas dos domínios com dados em memória.
 * Na S2 nasce `services/payload/` com as mesmas interfaces; a troca é feita em `services/index.ts`.
 */
export const sampleArticleRepository: ArticleRepository = {
  async listArticles() {
    return sampleArticles;
  },
  async listCategories() {
    return sampleCategories.map((category) => ({
      ...category,
      articleCount: sampleArticles.filter((article) => article.category.slug === category.slug).length,
    }));
  },
};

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
