import type { CollectionConfig } from "payload";
import { isTeam } from "../access";

const nobody = () => false;

/**
 * Inscritos da newsletter (dados pessoais, LGPD). Só o site grava aqui (pelos casos de uso de
 * features/newsletter, com `overrideAccess`); a equipe só consulta. Exclusão só pelo /lgpd, que anonimiza e
 * mantém o registro de consentimento (apagar a linha quebraria a prova exigida pela lei).
 */
export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  labels: { singular: "Inscrito", plural: "Inscritos" },
  admin: {
    useAsTitle: "email",
    group: "Newsletter",
    defaultColumns: ["email", "status", "source", "createdAt"],
    description:
      "Lista da newsletter, somente leitura. Inscrições entram pelo site (com confirmação por e-mail); pedidos de exclusão, pela página /lgpd.",
  },
  access: { read: isTeam, create: nobody, update: nobody, delete: nobody },
  fields: [
    { name: "email", label: "E-mail", type: "email", required: true, unique: true, index: true },
    {
      name: "status",
      label: "Situação",
      type: "select",
      required: true,
      defaultValue: "pendente",
      index: true,
      options: [
        { label: "Pendente (não confirmou)", value: "pendente" },
        { label: "Confirmado", value: "confirmado" },
        { label: "Saiu da lista", value: "descadastrado" },
        { label: "Anonimizado", value: "anonimizado" },
      ],
    },
    {
      name: "source",
      label: "Origem",
      type: "text",
      required: true,
      admin: { description: "Onde a pessoa se inscreveu." },
    },
    { name: "confirmedAt", label: "Confirmado em", type: "date", admin: { readOnly: true } },
    { name: "unsubscribedAt", label: "Saiu em", type: "date", admin: { readOnly: true } },
    { name: "lastEmailAt", label: "Último e-mail enviado", type: "date", admin: { readOnly: true } },
    // Só o hash: quem lê o banco não consegue montar o link de confirmação.
    { name: "confirmTokenHash", type: "text", index: true, admin: { hidden: true } },
    { name: "confirmTokenExpiresAt", type: "date", admin: { hidden: true } },
  ],
};
