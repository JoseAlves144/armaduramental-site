/** Domínio de Vídeos (doc 05 §2). Na S1, vídeos planejados da pauta; na S4, sincronizados do YouTube. */
export type VideoStatus = "planned" | "published";

export interface VideoSummary {
  slug: string;
  title: string;
  durationSeconds: number;
  status: VideoStatus;
  /** Só existe para vídeos publicados. */
  youtubeId?: string;
}

export interface VideoRepository {
  listRecent(limit: number): Promise<VideoSummary[]>;
}

export function videoHref(video: Pick<VideoSummary, "slug">): string {
  return `/videos/${video.slug}`;
}

/** 495 → "8 min"; 59 → "1 min"; 3725 → "1 h 2 min". Rótulo curto para cartões. */
export function formatDuration(totalSeconds: number): string {
  const minutes = Math.max(1, Math.round(totalSeconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Duração ISO 8601 para o JSON-LD VideoObject (S4): 495 → "PT8M15S". */
export function isoDuration(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = Math.floor(totalSeconds % 60);
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s || (!h && !m) ? `${s}S` : ""}`;
}

export async function getRecentVideos(repository: VideoRepository, limit = 3): Promise<VideoSummary[]> {
  return repository.listRecent(limit);
}
