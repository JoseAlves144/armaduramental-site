import type { CollectionConfig } from "payload";
import { anyone, isTeam } from "../access";

/**
 * Imagens. No computador ficam em `.data/media`; na Vercel vão para o Vercel Blob (plugin ligado quando o
 * token existir). Texto alternativo obrigatório: acessibilidade não é opcional.
 */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Imagem", plural: "Imagens" },
  admin: { group: "Conteúdo" },
  access: { read: anyone, create: isTeam, update: isTeam, delete: isTeam },
  upload: {
    staticDir: ".data/media",
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif"],
    imageSizes: [
      { name: "card", width: 640, height: 360, position: "centre" },
      { name: "cover", width: 1280, height: 720, position: "centre" },
      { name: "og", width: 1200, height: 630, position: "centre" },
    ],
    formatOptions: { format: "webp", options: { quality: 82 } },
    adminThumbnail: "card",
  },
  fields: [
    {
      name: "alt",
      label: "Texto alternativo",
      type: "text",
      required: true,
      admin: {
        description:
          "Descreva o que a imagem mostra, para quem usa leitor de tela. Ex.: “Calendário com 30 dias marcados”.",
      },
    },
    { name: "credit", label: "Crédito/fonte", type: "text" },
  ],
};
