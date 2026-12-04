import type { CollectionConfig } from "payload";
import { isTeam } from "../access";
import { revalidate } from "../hooks/revalidate";

/**
 * Redirecionamentos 301/302 para endereços antigos do blog (ex.: o slug de um artigo mudou). Valem na hora:
 * quando um endereço de /blog ou /tags não existe, o site consulta esta lista antes de mostrar a 404.
 */
export const Redirects: CollectionConfig = {
  slug: "redirects",
  labels: { singular: "Redirecionamento", plural: "Redirecionamentos" },
  admin: {
    useAsTitle: "from",
    group: "Configurações",
    defaultColumns: ["from", "to", "permanent"],
    description: "Use quando mudar o endereço de um artigo ou categoria, para links antigos continuarem funcionando.",
  },
  access: { read: isTeam, create: isTeam, update: isTeam, delete: isTeam },
  hooks: revalidate("redirects"),
  fields: [
    {
      name: "from",
      label: "De (caminho antigo)",
      type: "text",
      required: true,
      unique: true,
      validate: (value: unknown) =>
        typeof value === "string" && /^\/(blog|tags)\/[a-z0-9\-/]+$/.test(value)
          ? true
          : "Use um caminho do blog, como /blog/habitos/endereco-antigo",
    },
    {
      name: "to",
      label: "Para",
      type: "text",
      required: true,
      validate: (value: unknown) =>
        typeof value === "string" && /^\/[a-z0-9\-/#]*$/.test(value) ? true : "Use um caminho interno começando com /",
    },
    { name: "permanent", label: "Permanente (301)", type: "checkbox", defaultValue: true },
  ],
};
