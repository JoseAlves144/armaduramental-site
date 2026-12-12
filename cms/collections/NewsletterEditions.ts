import type { CollectionConfig } from "payload";
import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import { isTeam, publishedOrTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

/**
 * Arquivo público da carta de domingo (S-45). Cole aqui a carta DEPOIS de enviada pelo Brevo: cada edição
 * publicada vira uma página em /newsletter/edicoes. Editor simples (sem blocos): o texto da carta como foi enviado.
 */
export const NewsletterEditions: CollectionConfig = {
  slug: "newsletter-editions",
  labels: { singular: "Edição da carta", plural: "Edições da carta" },
  admin: {
    useAsTitle: "title",
    group: "Newsletter",
    defaultColumns: ["number", "title", "sentAt", "_status"],
    description:
      "Cartas já enviadas, publicadas no site. Cole o texto da carta (sem o link de descadastro nem dados pessoais) e publique.",
  },
  access: { read: publishedOrTeam, create: isTeam, update: isTeam, delete: isTeam },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 20 },
  defaultSort: "-number",
  hooks: revalidate("editions"),
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "number",
          label: "Número da edição",
          type: "number",
          required: true,
          unique: true,
          min: 1,
          admin: { description: "1 para a primeira carta, 2 para a segunda…" },
        },
        {
          name: "sentAt",
          label: "Enviada em",
          type: "date",
          required: true,
          admin: { date: { pickerAppearance: "dayOnly", displayFormat: "dd/MM/yyyy" } },
        },
      ],
    },
    { name: "title", label: "Título (assunto da carta)", type: "text", required: true, maxLength: 110 },
    {
      name: "excerpt",
      label: "Resumo",
      type: "textarea",
      required: true,
      maxLength: 240,
      admin: { description: "Uma ou duas frases. Aparece na lista de cartas e como descrição no Google." },
    },
    {
      name: "body",
      label: "Texto da carta",
      type: "richText",
      required: true,
      editor: lexicalEditor({
        features: [
          ParagraphFeature(),
          HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }),
          BoldFeature(),
          ItalicFeature(),
          LinkFeature({ enabledCollections: [] }),
          UnorderedListFeature(),
          OrderedListFeature(),
          BlockquoteFeature(),
          HorizontalRuleFeature(),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    slugField(),
  ],
};
