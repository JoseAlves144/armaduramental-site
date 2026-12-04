import type { CollectionConfig } from "payload";
import { anyone, isTeam } from "../access";
import { revalidate } from "../hooks/revalidate";
import { slugField } from "../fields/slug";

/** Autores (E-E-A-T): nome real, papel e bio curta aparecem no artigo e na página do autor. */
export const Authors: CollectionConfig = {
  slug: "authors",
  labels: { singular: "Autor", plural: "Autores" },
  admin: { useAsTitle: "name", group: "Conteúdo", defaultColumns: ["name", "role"] },
  access: { read: anyone, create: isTeam, update: isTeam, delete: isTeam },
  hooks: revalidate("articles"),
  fields: [
    { name: "name", label: "Nome", type: "text", required: true },
    slugField("name"),
    { name: "role", label: "Papel", type: "text", admin: { description: "Ex.: Fundador da Armadura Mental" } },
    { name: "bio", label: "Bio curta", type: "textarea", maxLength: 400 },
    { name: "avatar", label: "Foto", type: "upload", relationTo: "media" },
    {
      name: "socials",
      label: "Redes",
      type: "array",
      fields: [
        { name: "label", label: "Rede", type: "text", required: true },
        { name: "url", label: "Endereço", type: "text", required: true },
      ],
    },
  ],
};
