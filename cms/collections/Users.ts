import type { CollectionConfig } from "payload";
import { isTeam } from "../access";

/** Contas do painel (equipe). Membros do Premium serão outra coleção (S7). */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Pessoa da equipe", plural: "Equipe" },
  admin: { useAsTitle: "email", group: "Configurações" },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: { sameSite: "Strict", secure: process.env.NODE_ENV === "production" },
  },
  access: { read: isTeam, create: isTeam, update: isTeam, delete: isTeam },
  fields: [{ name: "name", label: "Nome", type: "text" }],
};
