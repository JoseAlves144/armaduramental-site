import { ImageResponse } from "next/og";
import { loadShareImageFonts, SHARE_IMAGE_SIZE, ShareImage } from "@/lib/seo/share-image";
import { repositories } from "@/services";

// Arte de compartilhamento de cada artigo, no padrão do Instagram: categoria em cima, título grande.
export const alt = "Artigo da Armadura Mental";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

const fonts = await loadShareImageFonts();

export default async function ArticleShareImage({ params }: { params: Promise<{ categoria: string; slug: string }> }) {
  const { categoria, slug } = await params;
  const article = await repositories.articles.getArticle(categoria, slug);
  return new ImageResponse(
    <ShareImage
      kicker={article ? article.category.name : "Armadura Mental"}
      title={article?.title ?? "Armadura Mental"}
    />,
    { ...size, fonts },
  );
}
