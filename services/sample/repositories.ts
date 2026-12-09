import type { VideoRepository } from "@/features/videos/domain/video";
import { sampleVideos } from "@/content/sample/data";

/**
 * Adaptadores de exemplo (S1): implementam as portas dos domínios com dados em memória.
 * O blog (S2), os livros (S4) e o app (S5) estão no Payload (services/payload). Vídeos seguem aqui.
 */
export const sampleVideoRepository: VideoRepository = {
  async listRecent(limit) {
    return sampleVideos.slice(0, limit);
  },
};
