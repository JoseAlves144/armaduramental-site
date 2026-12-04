import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardMedia, CardMeta, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/ui/cn";
import { attributeTag } from "@/types/attribute";
import { articleHref, formatPublishedAt, readingTimeLabel, type ArticleSummary } from "../domain/article";
import { ArticleCover } from "./ArticleCover";

export function ArticleCard({ article, featured = false }: { article: ArticleSummary; featured?: boolean }) {
  return (
    <Card className="h-full">
      <CardMedia className={featured ? "aspect-video" : "aspect-[21/9]"}>
        {article.cover.image ? (
          <Image
            src={article.cover.image.url}
            alt={article.cover.image.alt}
            fill
            sizes={featured ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 480px, 100vw"}
            className="object-cover"
          />
        ) : (
          <ArticleCover motif={article.cover.motif} className="size-full" />
        )}
      </CardMedia>
      <CardBody>
        <Badge>
          {article.category.name} · {attributeTag(article.category.attribute)}
        </Badge>
        <CardTitle href={articleHref(article)} className={cn(featured && "text-[clamp(1.375rem,2.2vw,1.75rem)]")}>
          {article.title}
        </CardTitle>
        {featured ? <p className="text-ink-muted">{article.excerpt}</p> : null}
        <CardMeta>
          <time dateTime={article.publishedAt}>{formatPublishedAt(article.publishedAt)}</time> ·{" "}
          {readingTimeLabel(article.readingMinutes)}
        </CardMeta>
      </CardBody>
    </Card>
  );
}
