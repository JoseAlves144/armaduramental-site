import { ImageResponse } from "next/og";
import { loadShareImageFonts, SHARE_IMAGE_SIZE, ShareImage } from "@/lib/seo/share-image";

// Imagem de compartilhamento padrão (WhatsApp, LinkedIn, X…). Gerada no build, servida como PNG estático.
export const alt = "Armadura Mental — A motivação acaba. A disciplina permanece.";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

// Fontes lidas no carregamento do módulo (não a cada requisição): mantém a imagem estática.
const fonts = await loadShareImageFonts();

export default function OpenGraphImage() {
  return new ImageResponse(
    <ShareImage kicker="Armadura Mental" title="A motivação acaba. A disciplina" highlight="permanece." />,
    { ...size, fonts },
  );
}
