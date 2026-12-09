import type { CollectionConfig } from "payload";
import { CONTACT_SUBJECTS } from "@/features/contact/domain/contact";
import { isTeam } from "../access";

const nobody = () => false;

/**
 * Mensagens do formulário /contato (doc 05 §4 ContactMessage, S-39). Dados pessoais (LGPD): só o site grava
 * (pelo caso de uso, com `overrideAccess`); a equipe lê, marca como respondida e pode apagar. A tarefa diária
 * de retenção apaga as mensagens com mais de 12 meses.
 */
export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  labels: { singular: "Mensagem de contato", plural: "Mensagens de contato" },
  admin: {
    useAsTitle: "name",
    group: "Contato",
    defaultColumns: ["name", "subject", "handled", "createdAt"],
    description:
      "Mensagens do formulário /contato. Responda pelo seu e-mail (o aviso que chega já responde para a pessoa) e marque como respondida.",
  },
  access: { read: isTeam, create: nobody, update: isTeam, delete: isTeam },
  defaultSort: "-createdAt",
  fields: [
    { name: "name", label: "Nome", type: "text", required: true, admin: { readOnly: true } },
    { name: "email", label: "E-mail", type: "email", required: true, index: true, admin: { readOnly: true } },
    {
      name: "subject",
      label: "Assunto",
      type: "select",
      required: true,
      options: Object.entries(CONTACT_SUBJECTS).map(([value, label]) => ({ label, value })),
      admin: { readOnly: true },
    },
    { name: "message", label: "Mensagem", type: "textarea", required: true, admin: { readOnly: true } },
    {
      name: "handled",
      label: "Respondida",
      type: "checkbox",
      defaultValue: false,
      index: true,
      admin: { position: "sidebar" },
    },
    // Só o hash do IP, para o limite de envios por hora.
    { name: "ipHash", type: "text", index: true, admin: { hidden: true } },
  ],
};
