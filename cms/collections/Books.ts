import type { CollectionConfig } from "payload";
import { ATTRIBUTES } from "@/types/attribute";
import { isTeam, publishedOrTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

/**
 * Livro da Biblioteca (doc 05 §2, S-31). Rascunho + histórico como nos artigos; o site mostra só o publicado.
 * Sem link de compra por enquanto (decisão de 07/12/2026). A nota pessoal é opinião do autor: o seed nunca a
 * preenche.
 */
export const Books: CollectionConfig = {
  slug: "books",
  labels: { singular: "Livro", plural: "Livros" },
  admin: {
    useAsTitle: "title",
    group: "Conteúdo",
    defaultColumns: ["title", "author", "attribute", "personalRating", "_status"],
    preview: (doc) => (doc?.id ? `/previa/livros/${doc.id}` : null),
  },
  access: { read: publishedOrTeam, create: isTeam, update: isTeam, delete: isTeam },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 30 },
  defaultSort: "order",
  // Artigos mostram "Livros citados": mudar um livro também refaz as páginas do blog.
  hooks: revalidate("books", "articles"),
  fields: [
    { name: "title", label: "Título (edição brasileira)", type: "text", required: true, maxLength: 110 },
    { name: "author", label: "Autor do livro", type: "text", required: true, maxLength: 80 },
    {
      type: "row",
      fields: [
        {
          name: "year",
          label: "Ano da obra original",
          type: "number",
          required: true,
          min: 1,
          max: 2100,
          admin: { description: "Obras antigas: ano aproximado (ex.: 180)." },
        },
        { name: "brPublisher", label: "Editora no Brasil", type: "text", maxLength: 60 },
      ],
    },
    {
      name: "theme",
      label: "Tema em poucas palavras",
      type: "text",
      required: true,
      maxLength: 40,
      admin: { description: 'Aparece na estante. Ex.: "identidade e ambiente".' },
    },
    {
      name: "audience",
      label: "Para quem é",
      type: "text",
      required: true,
      maxLength: 160,
      admin: { description: 'Uma frase. Ex.: "Quem recomeça toda segunda-feira."' },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Conteúdo",
          fields: [
            {
              name: "summary",
              label: "Resumo",
              type: "textarea",
              required: true,
              admin: { rows: 10, description: "2 a 3 parágrafos, separados por uma linha em branco." },
            },
            {
              name: "keyLessons",
              label: "Principais ensinamentos",
              type: "array",
              minRows: 3,
              maxRows: 7,
              required: true,
              labels: { singular: "Ensinamento", plural: "Ensinamentos" },
              fields: [{ name: "text", label: "Ensinamento", type: "textarea", required: true, maxLength: 320 }],
            },
            {
              name: "caveats",
              label: "Cuidados e críticas",
              type: "textarea",
              required: true,
              admin: {
                rows: 6,
                description:
                  "Onde o livro exagera ou o que a pesquisa revisou. Parágrafos separados por linha em branco.",
              },
            },
          ],
        },
        {
          label: "Sua opinião",
          fields: [
            {
              name: "personalRating",
              label: "Sua nota (1 a 5 estrelas)",
              type: "number",
              min: 1,
              max: 5,
              admin: { step: 1, description: "Vazio = a página não mostra estrelas." },
              validate: (value: unknown) =>
                value === null ||
                value === undefined ||
                (Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 5)
                  ? true
                  : "Use um número inteiro de 1 a 5.",
            },
            {
              name: "personalNote",
              label: "Seu comentário",
              type: "textarea",
              maxLength: 700,
              admin: { rows: 5, description: "1 parágrafo, na primeira pessoa. Aparece junto das estrelas." },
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
              ],
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: "attribute",
      label: "Atributo que fortalece",
      type: "select",
      required: true,
      options: Object.entries(ATTRIBUTES).map(([value, a]) => ({ value, label: `${a.label} (${a.code})` })),
      admin: { position: "sidebar", description: "Agrupa o livro na Biblioteca e liga ao app." },
    },
    {
      name: "featured",
      label: "Destaque na Home",
      type: "checkbox",
      defaultValue: true,
      admin: { position: "sidebar" },
    },
    {
      name: "order",
      label: "Ordem",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Menor aparece primeiro." },
    },
    {
      name: "cover",
      label: "Capa (opcional)",
      type: "upload",
      relationTo: "media",
      admin: {
        position: "sidebar",
        description:
          "Use a capa oficial da editora (divulgação) e preencha o crédito. Vazio = capa tipográfica da marca.",
      },
    },
  ],
};
