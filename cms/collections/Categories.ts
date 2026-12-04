import type { CollectionConfig } from "payload";
import { ATTRIBUTES } from "@/types/attribute";
import { anyone, isTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

export const Categories: CollectionConfig = {
  slug: "categories",
  labels: { singular: "Categoria", plural: "Categorias" },
  admin: { useAsTitle: "name", group: "Conteúdo", defaultColumns: ["name", "attribute", "order"] },
  access: { read: anyone, create: isTeam, update: isTeam, delete: isTeam },
  defaultSort: "order",
  hooks: revalidate("articles"),
  fields: [
    { name: "name", label: "Nome", type: "text", required: true },
    slugField("name"),
    { name: "description", label: "Descrição", type: "textarea", maxLength: 220 },
    {
      name: "attribute",
      label: "Atributo que fortalece",
      type: "select",
      required: true,
      options: Object.entries(ATTRIBUTES).map(([value, a]) => ({ value, label: `${a.label} (${a.code})` })),
    },
    { name: "order", label: "Ordem", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
