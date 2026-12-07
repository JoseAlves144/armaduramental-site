import type { AppRepository } from "@/features/app-showcase/domain/app-feature";
import type { VideoRepository } from "@/features/videos/domain/video";
import { sampleAppFeatures, sampleVideos } from "@/content/sample/data";

/**
 * Adaptadores de exemplo (S1): implementam as portas dos domínios com dados em memória.
 * O blog (S2) e os livros (S4) estão no Payload (services/payload). Vídeos e app seguem aqui.
 */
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
