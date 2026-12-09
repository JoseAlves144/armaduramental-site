/**
 * DADOS DE EXEMPLO de vídeos até a coleção entrar no CMS (S4 parte 2).
 *
 * Nada aqui é inventado como fato:
 * - Vídeos: títulos reais da pauta (ArmaduraMental-Marca/03_Youtube/PAUTA.md), ainda não gravados.
 * - Artigos: saíram daqui na S2 (agora no Payload; texto inicial em content/articles).
 * - Livros: saíram daqui na S4 (agora no Payload; texto inicial em content/books.ts).
 * - Recursos do app: saíram daqui na S5 (agora no Payload; texto inicial em content/app.ts).
 * Este conteúdo só aparece em ambiente local e nas prévias: a produção mostra "em construção" até a S3.
 */
import type { VideoSummary } from "@/features/videos/domain/video";

export const sampleVideos: VideoSummary[] = [
  {
    slug: "formar-um-habito-leva-21-dias",
    title: "Formar um hábito leva 21 dias? O que a ciência mediu",
    durationSeconds: 8 * 60,
    status: "planned",
  },
  {
    slug: "forca-de-vontade-nao-e-uma-bateria",
    title: "Força de vontade não é uma bateria",
    durationSeconds: 10 * 60,
    status: "planned",
  },
  {
    slug: "por-que-suas-metas-de-ano-novo-vao-falhar",
    title: "Por que suas metas de ano-novo vão falhar (e o sistema que funciona)",
    durationSeconds: 12 * 60,
    status: "planned",
  },
];
