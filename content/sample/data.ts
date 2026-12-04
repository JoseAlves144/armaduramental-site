/**
 * DADOS DE EXEMPLO para a S1 (Home navegável antes do CMS). Na S2 o Payload passa a ser a fonte.
 *
 * Nada aqui é inventado como fato:
 * - Artigos e vídeos: títulos reais da pauta (ArmaduraMental-Marca/02_Blog/PAUTA.md e 03_Youtube/PAUTA.md),
 *   ainda não publicados; datas = datas planejadas; resumos seguem a lista de referências verificadas.
 * - Livros: lista "Livros" de ArmaduraMental-Marca/08_Documentacao/REFERENCIAS-VERIFICADAS.md.
 * - Recursos do app: funcionalidades que já existem no app Android v1.0.
 * Este conteúdo só aparece em ambiente local e nas prévias: a produção mostra "em construção" até a S3.
 */
import type { AppFeature } from "@/features/app-showcase/domain/app-feature";
import type { ArticleSummary, Category } from "@/features/blog/domain/article";
import type { BookSummary } from "@/features/books/domain/book";
import type { VideoSummary } from "@/features/videos/domain/video";

export const sampleCategories: Category[] = [
  { slug: "disciplina", name: "Disciplina", attribute: "disciplina" },
  { slug: "habitos", name: "Hábitos", attribute: "disciplina" },
  { slug: "produtividade", name: "Produtividade", attribute: "foco" },
  { slug: "saude", name: "Saúde", attribute: "forca" },
  { slug: "carreira", name: "Carreira", attribute: "carisma" },
  { slug: "tecnologia", name: "Tecnologia", attribute: "inteligencia" },
  { slug: "ia", name: "IA", attribute: "inteligencia" },
  { slug: "psicologia", name: "Psicologia", attribute: "inteligencia" },
  { slug: "leitura", name: "Leitura", attribute: "inteligencia" },
  { slug: "financas", name: "Finanças", attribute: "carisma" },
  { slug: "gamificacao", name: "Gamificação", attribute: "espirito" },
  { slug: "estudos", name: "Estudos", attribute: "foco" },
];

const category = (slug: string): Category => {
  const found = sampleCategories.find((c) => c.slug === slug);
  if (!found) throw new Error(`Categoria de exemplo inexistente: ${slug}`);
  return found;
};

export const sampleArticles: ArticleSummary[] = [
  {
    slug: "quanto-tempo-leva-para-formar-um-habito",
    title: "Quanto tempo leva para formar um hábito? O que o estudo dos 66 dias realmente mostra",
    excerpt:
      "O famoso “21 dias” é mito. Um estudo da University College London encontrou média de 66 dias, com enorme variação entre as pessoas. E perder um dia isolado não zerou nada.",
    category: category("habitos"),
    publishedAt: "2026-12-07",
    readingMinutes: 9,
    cover: { motif: "curve" },
  },
  {
    slug: "forca-de-vontade-acaba",
    title: "Força de vontade acaba? O que a ciência revisou sobre autocontrole",
    excerpt:
      "A ideia de que o autocontrole funciona como uma bateria não se replicou bem em testes com vários laboratórios. O que isso muda na forma de construir hábitos.",
    category: category("psicologia"),
    publishedAt: "2026-12-14",
    readingMinutes: 8,
    cover: { motif: "battery" },
  },
  {
    slug: "por-que-as-resolucoes-de-ano-novo-falham",
    title: "Por que as resoluções de ano-novo falham, e o que fazer no lugar",
    excerpt:
      "Pesquisadores da Wharton chamam de efeito recomeço a força das datas marcantes. Ela explica o pico de janeiro; a falta de sistema explica a queda de fevereiro.",
    category: category("disciplina"),
    publishedAt: "2026-12-21",
    readingMinutes: 7,
    cover: { motif: "year" },
  },
  {
    slug: "protocolo-de-30-dias-como-criar-3-habitos",
    title: "Protocolo de 30 dias: como criar 3 hábitos em janeiro (guia completo)",
    excerpt:
      "Três hábitos, um dia mínimo para cada um e registro diário. O guia completo do Protocolo 2027, com o que fazer quando você falhar.",
    category: category("habitos"),
    publishedAt: "2026-12-28",
    readingMinutes: 12,
    cover: { motif: "shield" },
  },
  {
    slug: "intencoes-de-implementacao-quando-entao",
    title: "Intenções de implementação: o método “quando… então…”",
    excerpt:
      "Planos do tipo “quando X, então Y” têm efeito consistente em dezenas de estudos. Como escrever os seus e prender cada hábito a um gatilho.",
    category: category("produtividade"),
    publishedAt: "2027-01-04",
    readingMinutes: 6,
    cover: { motif: "trigger" },
  },
];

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
