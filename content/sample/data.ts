/**
 * DADOS DE EXEMPLO de livros, vídeos e recursos do app até essas coleções entrarem no CMS (S4/S5).
 *
 * Nada aqui é inventado como fato:
 * - Vídeos: títulos reais da pauta (ArmaduraMental-Marca/03_Youtube/PAUTA.md), ainda não gravados.
 * - Artigos: saíram daqui na S2 (agora no Payload; texto inicial em content/articles).
 * - Livros: lista "Livros" de ArmaduraMental-Marca/08_Documentacao/REFERENCIAS-VERIFICADAS.md.
 * - Recursos do app: funcionalidades que já existem no app Android v1.0.
 * Este conteúdo só aparece em ambiente local e nas prévias: a produção mostra "em construção" até a S3.
 */
import type { AppFeature } from "@/features/app-showcase/domain/app-feature";
import type { BookSummary } from "@/features/books/domain/book";
import type { VideoSummary } from "@/features/videos/domain/video";

export const sampleBooks: BookSummary[] = [
  {
    slug: "habitos-atomicos",
    title: "Hábitos Atômicos",
    author: "James Clear",
    year: 2018,
    brPublisher: "Alta Books",
    theme: "identidade e ambiente",
    attribute: "disciplina",
  },
  {
    slug: "o-poder-do-habito",
    title: "O Poder do Hábito",
    author: "Charles Duhigg",
    year: 2012,
    brPublisher: "Objetiva",
    theme: "deixa, rotina, recompensa",
    attribute: "disciplina",
  },
  {
    slug: "trabalho-focado",
    title: "Trabalho Focado",
    author: "Cal Newport",
    year: 2016,
    brPublisher: "Alta Books",
    theme: "foco profundo",
    attribute: "foco",
  },
  {
    slug: "garra",
    title: "Garra",
    author: "Angela Duckworth",
    year: 2016,
    brPublisher: "Intrínseca",
    theme: "perseverança",
    attribute: "resistencia",
  },
  {
    slug: "meditacoes",
    title: "Meditações",
    author: "Marco Aurélio",
    year: 180,
    theme: "disciplina interior",
    attribute: "espirito",
  },
  {
    slug: "em-busca-de-sentido",
    title: "Em busca de sentido",
    author: "Viktor Frankl",
    year: 1946,
    brPublisher: "Vozes",
    theme: "propósito",
    attribute: "espirito",
  },
];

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

export const sampleAppFeatures: AppFeature[] = [
  {
    slug: "atributos",
    name: "8 atributos",
    description: "Cada hábito fortalece uma parte de você: Força, Foco, Inteligência e mais.",
    status: "launched",
  },
  {
    slug: "armadura",
    name: "Armadura que evolui",
    description: "O brasão ganha camadas conforme você mantém o ritmo.",
    attribute: "disciplina",
    status: "launched",
  },
  {
    slug: "falhar-nao-zera",
    name: "Falhar não zera",
    description: "Um dia perdido não apaga o progresso. O sistema prevê o recomeço.",
    status: "launched",
  },
  {
    slug: "jornada",
    name: "Jornada visível",
    description: "Gráficos e um calendário mostram cada dia cumprido.",
    status: "launched",
  },
  {
    slug: "arena",
    name: "Arena semanal",
    description: "Um chefe por semana, derrotado com a constância dos seus hábitos.",
    status: "launched",
  },
  {
    slug: "privacidade",
    name: "Privado por padrão",
    description: "Seus dados ficam criptografados no próprio aparelho.",
    status: "launched",
  },
];
