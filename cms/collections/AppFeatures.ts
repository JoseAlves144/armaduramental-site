import type { CollectionConfig } from "payload";
import { ATTRIBUTES } from "@/types/attribute";
import { isTeam, publishedOrTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

/**
 * Recurso do app (doc 05 §2 AppFeature, S-36). Alimenta a Home (destaques lançados), a página /aplicativo
 * (grade de recursos) e o roadmap (pelo status). Rascunho + publicação, como livros e artigos.
 */
export const AppFeatures: CollectionConfig = {
  slug: "app-features",
  labels: { singular: "Recurso do app", plural: "Recursos do app" },
  admin: {
    useAsTitle: "name",
    group: "Aplicativo",
    defaultColumns: ["name", "stage", "homeHighlight", "order", "_status"],
    description:
      "Lançado = aparece nos recursos e no roadmap; Em construção e Próximo = só no roadmap. Destaques da Home: até 3 lançados.",
  },
  access: { read: publishedOrTeam, create: isTeam, update: isTeam, delete: isTeam },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 20 },
  defaultSort: "order",
  hooks: revalidate("app"),
  fields: [
    { name: "name", label: "Nome", type: "text", required: true, maxLength: 40 },
    {
      name: "description",
      label: "Descrição",
      type: "textarea",
      required: true,
      maxLength: 180,
      admin: { description: "Uma ou duas frases, do ponto de vista de quem usa." },
    },
    {
      // "stage" e não "status": o rascunho do Payload já usa _status (e o mesmo tipo no banco).
      name: "stage",
      label: "Situação",
      type: "select",
      required: true,
      defaultValue: "launched",
      options: [
        { label: "Lançado (já está no app)", value: "launched" },
        { label: "Em construção", value: "building" },
        { label: "Próximo (planejado)", value: "planned" },
      ],
    },
    slugField("name"),
    {
      name: "attribute",
      label: "Atributo",
      type: "select",
      options: Object.entries(ATTRIBUTES).map(([value, { label }]) => ({ label, value })),
      admin: { position: "sidebar", description: "Opcional. Mostra a etiqueta (ex.: FOC +)." },
    },
    {
      name: "homeHighlight",
      label: "Destaque na Home",
      type: "checkbox",
      defaultValue: false,
      admin: { position: "sidebar", description: "Só vale para recursos lançados (no máximo 3 aparecem)." },
    },
    {
      name: "order",
      label: "Ordem",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Menor aparece primeiro." },
    },
  ],
};
