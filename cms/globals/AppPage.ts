import type { GlobalAfterChangeHook, GlobalConfig } from "payload";
import { revalidateTag } from "next/cache";
import { isTeam } from "../access";

const PLAY_STORE = /^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/;

const refresh: GlobalAfterChangeHook = ({ doc }) => {
  try {
    revalidateTag("app", "max");
  } catch {
    // Fora de uma requisição do Next (migrações e seed): nada a invalidar.
  }
  return doc;
};

/**
 * Configuração única da página /aplicativo (S-36/S-37): link da Play Store, capturas de tela e perguntas
 * frequentes. Os recursos e o roadmap vêm da coleção "Recursos do app".
 */
export const AppPage: GlobalConfig = {
  slug: "app-page",
  label: "Página do app",
  admin: { group: "Aplicativo" },
  access: { read: () => true, update: isTeam },
  hooks: { afterChange: [refresh] },
  fields: [
    {
      name: "playStoreUrl",
      label: "Link da Google Play",
      type: "text",
      validate: (value: unknown) =>
        !value || (typeof value === "string" && PLAY_STORE.test(value))
          ? true
          : "Use o link da página do app na Google Play (https://play.google.com/store/apps/details?id=...).",
      admin: {
        description:
          "Vazio = botão “Google Play · em breve”. Preencha só quando o app estiver publicado (aberto ao público).",
      },
    },
    {
      name: "screens",
      label: "Capturas de tela",
      type: "array",
      maxRows: 8,
      admin: {
        description:
          "Opcional. Vazio = as capturas que vêm com o site (telas reais do app com dados de exemplo). Use imagens verticais de celular.",
      },
      fields: [
        { name: "image", label: "Imagem", type: "upload", relationTo: "media", required: true },
        { name: "caption", label: "Legenda", type: "text", required: true, maxLength: 60 },
      ],
    },
    {
      name: "faq",
      label: "Perguntas frequentes",
      type: "array",
      maxRows: 12,
      admin: { description: "Aparecem na página e no Google (dados estruturados de FAQ)." },
      fields: [
        { name: "question", label: "Pergunta", type: "text", required: true, maxLength: 120 },
        { name: "answer", label: "Resposta", type: "textarea", required: true, maxLength: 600 },
      ],
    },
  ],
};
