import { Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardMedia, CardMeta, CardTitle } from "@/components/ui/Card";
import { formatDuration, videoHref, type VideoSummary } from "../domain/video";

/**
 * Cartão de vídeo. O player do YouTube nunca carrega na listagem (só na página do vídeo, e só no clique: S4),
 * para não pesar o Lighthouse. Vídeos planejados aparecem como "Em produção" e não viram link.
 */
export function VideoCard({ video }: { video: VideoSummary }) {
  const published = video.status === "published";
  return (
    <Card className="h-full">
      <CardMedia className="grid aspect-video place-items-center">
        <span className="grid size-14 place-items-center rounded-full border border-line text-ink-muted">
          <Play aria-hidden className="ml-0.5 size-5" strokeWidth={1.75} />
        </span>
      </CardMedia>
      <CardBody>
        {published ? null : <Badge variant="status">Em produção</Badge>}
        <CardTitle href={published ? videoHref(video) : undefined} className="text-lg">
          {video.title}
        </CardTitle>
        <CardMeta>{formatDuration(video.durationSeconds)}</CardMeta>
      </CardBody>
    </Card>
  );
}
