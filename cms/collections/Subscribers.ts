import type { CollectionConfig } from "payload";
import { isTeam } from "../access";

const nobody = () => false;

const LIST_OPTIONS = [
  { label: "Carta semanal", value: "newsletter" },
  { label: "App", value: "app" },
];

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
    defaultColumns: ["email", "status", "lists", "betaTester", "source", "createdAt"],
    description:
      "Inscritos da carta semanal e da lista do app, somente leitura. Para convidar beta testers, filtre por Listas = App e Beta = sim. Inscrições entram pelo site (com confirmação por e-mail); pedidos de exclusão, pela página /lgpd.",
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
    {
      name: "lists",
      label: "Listas",
      type: "select",
      hasMany: true,
      options: LIST_OPTIONS,
      admin: { description: "Listas confirmadas (clique no e-mail de confirmação)." },
    },
    {
      name: "betaTester",
      label: "Beta",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Pediu convite para o beta do app (o convite vai para este e-mail)." },
    },
    // Listas pedidas que esperam o clique de confirmação.
    { name: "pendingLists", type: "select", hasMany: true, options: LIST_OPTIONS, admin: { hidden: true } },
    { name: "confirmedAt", label: "Confirmado em", type: "date", admin: { readOnly: true } },
    { name: "unsubscribedAt", label: "Saiu em", type: "date", admin: { readOnly: true } },
    { name: "lastEmailAt", label: "Último e-mail enviado", type: "date", admin: { readOnly: true } },
    // Só o hash: quem lê o banco não consegue montar o link de confirmação.
    { name: "confirmTokenHash", type: "text", index: true, admin: { hidden: true } },
    { name: "confirmTokenExpiresAt", type: "date", admin: { hidden: true } },
  ],
};
