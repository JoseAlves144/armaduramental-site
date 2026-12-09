import type { CollectionConfig } from "payload";
import { isTeam } from "../access";

const nobody = () => false;

/**
 * Prova de consentimento (LGPD): o texto exato aceito, a versão, quando e de onde (IP com hash, nunca o IP).
 * Imutável, como o ledger do app: ninguém altera nem apaga, nem a equipe. Sobrevive à exclusão do inscrito
 * (que é anonimizado), porque a lei pede prova de que o envio foi autorizado.
 */
export const ConsentRecords: CollectionConfig = {
  slug: "consent-records",
  labels: { singular: "Registro de consentimento", plural: "Registros de consentimento" },
  admin: {
    useAsTitle: "purpose",
    group: "Newsletter",
    defaultColumns: ["subscriber", "purpose", "consentVersion", "createdAt"],
    description: "Prova de cada consentimento. Somente leitura: não é possível alterar nem apagar.",
  },
  access: { read: isTeam, create: nobody, update: nobody, delete: nobody },
  fields: [
    {
      name: "subscriber",
      label: "Inscrito",
      type: "relationship",
      relationTo: "subscribers",
      required: true,
      index: true,
    },
    {
      name: "purpose",
      label: "Finalidade",
      type: "select",
      required: true,
      options: [
        { label: "Newsletter e materiais", value: "newsletter" },
        { label: "Lista do app", value: "app" },
      ],
    },
    { name: "consentVersion", label: "Versão do texto", type: "text", required: true },
    { name: "consentText", label: "Texto aceito", type: "textarea", required: true },
    { name: "ipHash", label: "Origem (hash do IP)", type: "text", required: true, index: true },
    { name: "userAgent", label: "Navegador (resumo)", type: "text" },
  ],
};
