import type { CollectionConfig } from "payload";
import { anyone, isTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

export const Tags: CollectionConfig = {
  slug: "tags",
  labels: { singular: "Tag", plural: "Tags" },
  admin: { useAsTitle: "name", group: "Conteúdo" },
  access: { read: anyone, create: isTeam, update: isTeam, delete: isTeam },
  hooks: revalidate("articles"),
  fields: [{ name: "name", label: "Nome", type: "text", required: true }, slugField("name")],
};
