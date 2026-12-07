import type { CollectionConfig } from "payload";
import {
  BlocksFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  BlockquoteFeature,
  UnorderedListFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import { countBlocks, readingMinutes, type RichTextDocument } from "@/features/blog/domain/rich-text";
import { isTeam, publishedOrTeam } from "../access";
import { ARTICLE_BLOCKS, referenceOptions } from "../blocks";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

const COVER_MOTIFS = [
  { value: "curve", label: "Curva (progresso)" },
  { value: "battery", label: "Bateria (energia)" },
  { value: "year", label: "Ano (recomeço)" },
  { value: "shield", label: "Escudo (protocolo)" },
  { value: "trigger", label: "Gatilho (quando… então…)" },
];

/**
 * Artigo (doc 05 §2). Rascunho com salvamento automático e histórico de versões; o site mostra só o publicado.
 * Regras editoriais que o painel garante: no máximo 1 chamada para o app, referências só da lista verificada.
 */
export const Articles: CollectionConfig = {
  slug: "articles",
  labels: { singular: "Artigo", plural: "Artigos" },
  admin: {
    useAsTitle: "title",
    group: "Conteúdo",
    defaultColumns: ["title", "category", "publishedAt", "_status"],
    preview: (doc) => (doc?.id ? `/previa/artigos/${doc.id}` : null),
  },
  access: { read: publishedOrTeam, create: isTeam, update: isTeam, delete: isTeam },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 30 },
  defaultSort: "-publishedAt",
  hooks: {
    ...revalidate("articles", "books"),
    beforeChange: [
      ({ data }) => {
        const faqText = ((data.faq as { question?: string; answer?: string }[] | undefined) ?? [])
          .map((item) => `${item.question ?? ""} ${item.answer ?? ""}`)
          .join(" ");
        data.readingMinutes = readingMinutes(data.body as RichTextDocument | undefined, faqText);
        return data;
      },
    ],
  },
  fields: [
    { name: "title", label: "Título", type: "text", required: true, maxLength: 110 },
    {
      name: "excerpt",
      label: "Resumo",
      type: "textarea",
      required: true,
      maxLength: 240,
      admin: { description: "Aparece no cartão do artigo e, se o SEO ficar vazio, como descrição no Google." },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Texto",
          fields: [
            {
              name: "body",
              label: "Texto",
              type: "richText",
              required: true,
              editor: lexicalEditor({
                features: [
                  ParagraphFeature(),
                  HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }),
                  BoldFeature(),
                  ItalicFeature(),
                  LinkFeature({ enabledCollections: ["articles"] }),
                  UnorderedListFeature(),
                  OrderedListFeature(),
                  BlockquoteFeature(),
                  HorizontalRuleFeature(),
                  BlocksFeature({ blocks: ARTICLE_BLOCKS }),
                  FixedToolbarFeature(),
                  InlineToolbarFeature(),
                ],
              }),
              validate: (value: unknown) =>
                countBlocks(value as RichTextDocument, "appCta") > 1
                  ? "Use no máximo 1 chamada para o app por artigo."
                  : true,
            },
            {
              name: "faq",
              label: "Perguntas frequentes",
              type: "array",
              maxRows: 6,
              admin: { description: "3 a 5 perguntas reais. Viram o acordeão no fim do artigo e o FAQ no Google." },
              fields: [
                { name: "question", label: "Pergunta", type: "text", required: true },
                { name: "answer", label: "Resposta", type: "textarea", required: true },
              ],
            },
          ],
        },
        {
          label: "Fontes e ligações",
          fields: [
            {
              name: "references",
              label: "Referências citadas",
              type: "select",
              hasMany: true,
              options: referenceOptions,
              admin: { description: "Só fontes da lista verificada. Aparecem na seção “Fontes” do artigo." },
            },
            {
              name: "relatedArticles",
              label: "Artigos relacionados (manual)",
              type: "relationship",
              relationTo: "articles",
              hasMany: true,
              maxRows: 3,
              filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
              admin: { description: "Vazio = escolhidos automaticamente pela categoria e pelas tags." },
            },
            {
              name: "relatedBooks",
              label: "Livros citados",
              type: "relationship",
              relationTo: "books",
              hasMany: true,
              maxRows: 4,
              admin: { description: "Aparecem no fim do artigo; a página do livro mostra este artigo." },
            },
            {
              name: "sourceInstagramUrl",
              label: "Post de origem no Instagram",
              type: "text",
              validate: (value: unknown) =>
                !value || (typeof value === "string" && value.startsWith("https://www.instagram.com/"))
                  ? true
                  : "Use o link completo do post (https://www.instagram.com/…)",
            },
          ],
        },
        {
          label: "SEO",
          fields: [
            {
              name: "seo",
              type: "group",
              label: false,
              fields: [
                { name: "title", label: "Título no Google", type: "text", maxLength: 60 },
                { name: "description", label: "Descrição no Google", type: "textarea", maxLength: 160 },
                { name: "noindex", label: "Esconder do Google", type: "checkbox", defaultValue: false },
              ],
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: "category",
      label: "Categoria",
      type: "relationship",
      relationTo: "categories",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "tags",
      label: "Tags",
      type: "relationship",
      relationTo: "tags",
      hasMany: true,
      admin: { position: "sidebar" },
    },
    {
      name: "author",
      label: "Autor",
      type: "relationship",
      relationTo: "authors",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      label: "Data de publicação",
      type: "date",
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "dd/MM/yyyy" } },
    },
    {
      name: "contentUpdatedAt",
      label: "Atualizado em",
      type: "date",
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly", displayFormat: "dd/MM/yyyy" },
        description: "Só para atualizações de conteúdo (não correção de digitação).",
      },
    },
    {
      name: "coverMotif",
      label: "Arte da capa",
      type: "select",
      required: true,
      defaultValue: "curve",
      options: COVER_MOTIFS,
      admin: { position: "sidebar", description: "Capa gerada no estilo do Instagram. Uma imagem abaixo a substitui." },
    },
    {
      name: "cover",
      label: "Imagem de capa (opcional)",
      type: "upload",
      relationTo: "media",
      admin: { position: "sidebar" },
    },
    {
      name: "readingMinutes",
      label: "Tempo de leitura (min)",
      type: "number",
      admin: { position: "sidebar", readOnly: true, description: "Calculado ao salvar." },
    },
  ],
};
