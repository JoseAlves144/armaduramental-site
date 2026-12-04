import type { Block } from "payload";
import { VERIFIED_REFERENCES } from "@/lib/references/verified";

/**
 * Blocos do editor de artigos (wireframe do artigo, doc 03). Cada um vira um componente do site
 * (features/blog/ui/ArticleBody.tsx). Os nomes ficam em português no painel.
 */
export const referenceOptions = VERIFIED_REFERENCES.map((reference) => ({
  value: reference.id,
  label: `${reference.id} · ${reference.authors} (${reference.year})`,
}));

export const ShortAnswerBlock: Block = {
  slug: "shortAnswer",
  labels: { singular: "Resposta curta", plural: "Respostas curtas" },
  fields: [
    {
      name: "answer",
      label: "Resposta em 2–3 frases",
      type: "textarea",
      required: true,
      maxLength: 420,
      admin: {
        description: "Responde a pergunta do título logo no início (candidata a trecho em destaque do Google).",
      },
    },
  ],
};

export const ReferenceBlock: Block = {
  slug: "reference",
  labels: { singular: "Referência científica", plural: "Referências científicas" },
  fields: [
    {
      name: "reference",
      label: "Fonte (só da lista verificada)",
      type: "select",
      required: true,
      options: referenceOptions,
    },
    {
      name: "finding",
      label: "O que a fonte mostra",
      type: "textarea",
      required: true,
      maxLength: 400,
      admin: { description: "Em linguagem simples. Números exatos só se a referência estiver conferida." },
    },
  ],
};

export const DailyMissionBlock: Block = {
  slug: "dailyMission",
  labels: { singular: "Missão de hoje", plural: "Missões de hoje" },
  fields: [
    { name: "title", label: "Título", type: "text", defaultValue: "Na prática: missão de hoje", required: true },
    {
      name: "steps",
      label: "Passos",
      type: "array",
      minRows: 1,
      maxRows: 5,
      required: true,
      fields: [{ name: "text", label: "Passo", type: "text", required: true }],
    },
  ],
};

export const AppCtaBlock: Block = {
  slug: "appCta",
  labels: { singular: "Chamada para o app", plural: "Chamadas para o app" },
  fields: [
    { name: "title", label: "Título", type: "text", required: true, defaultValue: "Registre isso no app" },
    { name: "text", label: "Texto", type: "textarea", required: true, maxLength: 240 },
  ],
};

export const EmbedBlock: Block = {
  slug: "embed",
  labels: { singular: "Post ou vídeo", plural: "Posts e vídeos" },
  fields: [
    {
      name: "url",
      label: "Link do Instagram ou do YouTube",
      type: "text",
      required: true,
      validate: (value: unknown) =>
        typeof value === "string" && /^https:\/\/(www\.)?(instagram\.com|youtube\.com|youtu\.be)\//.test(value)
          ? true
          : "Use um link https do Instagram ou do YouTube",
    },
    { name: "caption", label: "Legenda", type: "text", required: true },
  ],
};

export const ARTICLE_BLOCKS = [ShortAnswerBlock, ReferenceBlock, DailyMissionBlock, AppCtaBlock, EmbedBlock];
